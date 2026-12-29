import {Button, Switch} from '@deepseek-ai/dsh-client-ui-primitives';
import React, {useEffect, useSyncExternalStore} from 'react';
import {defaults, MAX_BLUR, normalize, type Preferences} from './preferences';
import {guideCss} from './guide';

const key = 'cyrene-background-v1';
const types = ['image/png', 'image/jpeg', 'image/webp', 'image/avif', 'image/gif'];
type ImageKey = 'background' | 'guide';

// Preserve the existing conversation record. The guide owns a separate record in the same store.
async function imageStorage(id: ImageKey, write?: File | null): Promise<Blob | undefined> {
  const db = await new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(key, 1);
    request.onupgradeneeded = () => request.result.createObjectStore('images');
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction('images', write === undefined ? 'readonly' : 'readwrite');
      const store = tx.objectStore('images');
      const request = write === undefined ? store.get(id) : write ? store.put(write, id) : store.delete(id);
      tx.oncomplete = () => resolve(request.result instanceof Blob ? request.result : undefined);
      tx.onabort = () => reject(tx.error);
      tx.onerror = () => reject(tx.error);
    });
  } finally { db.close(); }
}

function createWallpaper(id: ImageKey, defaultUrl: string, defaultName: string) {
  const guide = id === 'guide';
  const storageKey = guide ? 'cyrene-guide-v1' : key;
  let saved: unknown;
  try { saved = JSON.parse(localStorage.getItem(storageKey) ?? 'null'); } catch { /* use defaults */ }
  let state = {...normalize(saved), url: defaultUrl, name: defaultName, preferenceError: '', error: '', busy: false};
  let generation = 0;
  const listeners = new Set<() => void>();
  const subscribe = (fn: () => void) => { listeners.add(fn); return () => { listeners.delete(fn); }; };
  const snapshot = () => state;
  function update(patch: Partial<typeof state>) {
    state = {...state, ...patch};
    listeners.forEach(fn => fn());
  }
  function set(patch: Partial<Preferences>) {
    const values = normalize({...state, ...patch});
    try {
      const settings = guide ? {enabled: values.enabled, blur: values.blur}
        : {...(saved && typeof saved === 'object' ? saved : {}), ...values};
      localStorage.setItem(storageKey, JSON.stringify(settings));
      update({...values, preferenceError: ''});
    } catch { update({...values, preferenceError: '无法保存设置，当前修改仅在本页有效。'}); }
  }
  function swap(blob?: Blob) {
    const previous = state.url;
    update({url: blob ? URL.createObjectURL(blob) : defaultUrl,
      name: blob ? (blob instanceof File ? blob.name : '本地图片') : defaultName});
    if (previous.startsWith('blob:')) URL.revokeObjectURL(previous);
  }
  function useImage() {
    const s = useSyncExternalStore(subscribe, snapshot);
    useEffect(() => {
      const version = generation;
      let active = true;
      void imageStorage(id).then(blob => {
        if (active && version === generation && blob) swap(blob);
      }).catch(() => {
        if (active && version === generation) update({error: '无法读取本地图片存储，暂用内置背景。'});
      });
      return () => {
        active = false;
        if (state.url.startsWith('blob:')) {
          URL.revokeObjectURL(state.url);
          state = {...state, url: defaultUrl, name: defaultName};
        }
      };
    }, []);
    return s;
  }
  async function choose(file: File | null) {
    if (state.busy) return;
    ++generation;
    update({busy: true, error: ''});
    try {
      if (file) {
        if (!types.includes(file.type)) throw Error('请选择 PNG、JPEG、WebP、AVIF 或 GIF 图片。');
        if (file.size > 20 * 1024 * 1024) throw Error('图片不能超过 20 MB。');
        const bitmap = await createImageBitmap(file);
        bitmap.close();
      }
      await imageStorage(id, file);
      swap(file ?? undefined);
    } catch (error) {
      update({error: error instanceof Error ? error.message : '图片保存失败，请重试。'});
    } finally { update({busy: false}); }
  }
  function Controls() {
    const s = useSyncExternalStore(subscribe, snapshot);
    const picker = React.useRef<HTMLInputElement>(null);
    const label = guide ? '显示右侧边栏背景' : '显示会话背景';
    const slider = (name: string, field: 'contrast' | 'brightness' | 'blur', max: number, unit: string) =>
      <label>{name}　{s[field]}{unit}<input type="range" min={0} max={max} step={1} value={s[field]}
        aria-label={name} onChange={event => set({[field]: Number(event.target.value)})}/></label>;
    return <section className="cyr-wallpaper" data-wallpaper={id} aria-label={guide ? '右侧边栏' : '会话'}>
      <div className="cyr-toggle">{label}<Switch label={label} checked={s.enabled} onChange={enabled => set({enabled})}/></div>
      <div className="cyr-theme-preview">
        <img src={s.url} alt={guide ? '右侧边栏预览' : '背景预览'} style={{filter: guide ? `blur(${s.blur}px)` : chatFilter(s)}}/>
        {!guide && <span>会话文字预览</span>}
      </div>
      <div className="cyr-picker">
        <Button variant="outline" disabled={s.busy} onClick={() => picker.current?.click()}>{guide ? '选择右侧边栏图片' : '选择背景图片'}</Button>
        <input ref={picker} hidden type="file" accept={types.join(',')} disabled={s.busy} onChange={event => {
          const file = event.target.files?.[0];
          event.target.value = '';
          if (file) void choose(file);
        }}/>
        <Button variant="outline" disabled={s.busy} onClick={() => void choose(null)}>{guide ? '恢复内置立绘' : '恢复内置背景'}</Button>
        <small>{s.name}</small>
      </div>
      {!guide && slider('对比度', 'contrast', 200, '%')}
      {!guide && slider('明度', 'brightness', 200, '%')}
      {slider(guide ? '右侧边栏模糊' : '高斯模糊', 'blur', MAX_BLUR, ' px')}
      <Button variant="outline" onClick={() => set(defaults)}>{guide ? '重置右侧边栏调节' : '重置调节'}</Button>
      {s.preferenceError && <p role="alert">{s.preferenceError}</p>}
      {s.error && <p role="alert">{s.error}</p>}
    </section>;
  }
  return {useImage, Controls};
}

const chatFilter = (s: Preferences) => `contrast(${s.contrast}%) brightness(${s.brightness}%) blur(${s.blur}px)`;

export function createBackgroundComponents(defaultUrl: string, portrait: string) {
  const chat = createWallpaper('background', defaultUrl, '昔涟 · 官方宣传图（去字版）');
  const guide = createWallpaper('guide', portrait, '昔涟 · 官方立绘');
  function GuideArt() {
    const s = guide.useImage();
    return <style>{s.enabled ? guideCss(s.url, s.blur) : ''}</style>;
  }
  function Background() {
    const s = chat.useImage();
    const css = `
[data-conversation-region="chat"]{isolation:isolate;overflow:clip}
[data-conversation-region="chat"]::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background-image:url(${JSON.stringify(s.url)});background-size:cover;background-position:center;filter:${chatFilter(s)};display:${s.enabled?'block':'none'}}
[data-conversation-region="chat"]::after{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:color-mix(in srgb,var(--dsw-alias-bg-base) 78%,transparent);display:${s.enabled?'block':'none'}}
.cyr-theme{color:var(--dsw-alias-label-primary);display:grid;grid-template-columns:minmax(0,1fr);gap:32px;font-size:13px;line-height:1.5}
.cyr-theme label{display:grid;gap:8px;font-size:13px}
.cyr-theme input[type=range]{width:100%;margin:0;accent-color:var(--dsw-alias-brand-primary)}
.cyr-theme small{overflow-wrap:anywhere;font-size:12px;color:var(--dsw-alias-label-secondary)}
.cyr-theme-preview{height:160px;overflow:hidden;border-radius:12px;background:var(--dsw-alias-bg-base);position:relative}
.cyr-theme-preview img{width:100%;height:100%;object-fit:cover}
.cyr-theme-preview span{position:absolute;inset:0;display:grid;place-items:center;background:color-mix(in srgb,var(--dsw-alias-bg-base) 78%,transparent);font-size:16px}
.cyr-wallpaper{display:grid;grid-template-columns:minmax(0,1fr);gap:16px}
.cyr-wallpaper + .cyr-wallpaper{border-top:0.5px solid var(--dsw-alias-border-l3);padding-top:32px}
.cyr-toggle,.cyr-picker{display:flex;align-items:center;gap:12px}
.cyr-toggle{justify-content:space-between;font-weight:600}
.cyr-picker{flex-wrap:wrap}
.cyr-wallpaper[data-wallpaper="guide"] img{opacity:.60;object-position:center 28%}
body[data-ds-dark-theme] .cyr-wallpaper[data-wallpaper="guide"] img{opacity:.42}
`;
    return <style>{css}</style>;
  }
  function ThemeSettings() {
    return <section className="cyr-theme" aria-label="背景设置"><chat.Controls/><guide.Controls/></section>;
  }
  return {Background, GuideArt, ThemeSettings};
}
