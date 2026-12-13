import { Button, Switch } from '@deepseek-ai/dsh-client-ui-primitives'
import React, {useEffect, useSyncExternalStore} from 'react';
import {defaults, normalize, type Preferences} from './preferences';
const h=React.createElement;
const key='cyrene-background-v1';
// Browser-local image storage, separate from DSH attachments and Host uploads.
function database():Promise<IDBDatabase>{return new Promise((resolve,reject)=>{const r=indexedDB.open(key,1);r.onupgradeneeded=()=>r.result.createObjectStore('images');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});}
async function imageStorage(write=false, blob?:Blob):Promise<Blob|undefined>{
 const db=await database();try{return await new Promise((resolve,reject)=>{const tx=db.transaction('images',write?'readwrite':'readonly');const store=tx.objectStore('images');const request=write?(blob?store.put(blob,'background'):store.delete('background')):store.get('background');let result:Blob|undefined;request.onsuccess=()=>{result=request.result instanceof Blob?request.result:undefined;};tx.oncomplete=()=>resolve(result);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);});}finally{db.close();}
}
export function createBackgroundComponents(defaultUrl:string){
 let saved:unknown;try{saved=JSON.parse(localStorage.getItem(key)??'null');}catch{/* unavailable or malformed preferences use defaults */}
 const initial=normalize(saved);
 let state={...initial,url:defaultUrl,name:'昔涟 · 官方宣传图（去字版）',error:'',busy:false};
 let generation=0;
 const listeners=new Set<()=>void>();
 const emit=()=>listeners.forEach(fn=>fn());
 const subscribe=(fn:()=>void)=>{listeners.add(fn);return()=>{listeners.delete(fn);};};
 const snapshot=()=>state;
 function set(patch:Partial<Preferences>){state={...state,...normalize({...state,...patch})};try{localStorage.setItem(key,JSON.stringify({...(saved && typeof saved==='object'?saved:{}),...normalize(state)}));}catch{state={...state,error:'无法保存设置，当前修改仅在本页有效。'};}emit();}
 function swap(url:string,name:string){if(state.url.startsWith('blob:'))URL.revokeObjectURL(state.url);state={...state,url,name};emit();}
 function Background(){
  const s=useSyncExternalStore(subscribe,snapshot);
  useEffect(()=>{let active=true;const version=generation;void imageStorage().then(blob=>{if(active&&version===generation&&blob)swap(URL.createObjectURL(blob),blob instanceof File?blob.name:'本地图片');}).catch(()=>{if(active){state={...state,error:'无法读取本地图片存储，暂用内置背景。'};emit();}});return()=>{active=false;if(state.url.startsWith('blob:')){URL.revokeObjectURL(state.url);state={...state,url:defaultUrl};}};},[]);
  // Verified rc.1 public region attributes. Only the chat body gets a backdrop.
  const css=`[data-conversation-region="chat"]{isolation:isolate;overflow:clip}[data-conversation-region="chat"]::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background-image:url(${JSON.stringify(s.url)});background-size:cover;background-position:center;filter:contrast(${s.contrast}%) brightness(${s.brightness}%) blur(${s.blur}px);display:${s.enabled?'block':'none'}}[data-conversation-region="chat"]::after{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:color-mix(in srgb,var(--dsw-alias-bg-base) 78%,transparent);display:${s.enabled?'block':'none'}}.cyr-theme{color:var(--dsw-alias-label-primary);display:grid;grid-template-columns:minmax(0,1fr);gap:24px;max-width:720px;font-size:14px}.cyr-theme h2{font-size:16px;font-weight:500;line-height:24px;margin:0}.cyr-theme label{display:grid;gap:8px;font-size:14px}.cyr-theme input[type=range]{width:100%;margin:0;accent-color:var(--dsw-alias-brand-primary)}.cyr-theme small{overflow-wrap:anywhere;color:var(--dsw-alias-label-secondary)}.cyr-theme-preview{height:160px;overflow:hidden;border-radius:12px;background:var(--dsw-alias-bg-base);position:relative}.cyr-theme-preview img{width:100%;height:100%;object-fit:cover}.cyr-theme-preview span{position:absolute;inset:0;display:grid;place-items:center;background:color-mix(in srgb,var(--dsw-alias-bg-base) 78%,transparent);font-size:16px}`;
  return h('style',null,css);
 }
 function ThemeSettings(){
  const s=useSyncExternalStore(subscribe,snapshot);const busy=s.busy;
  const picker=React.useRef<HTMLInputElement>(null);
  const setBusy=(busy:boolean)=>{state={...state,busy};emit();};
  async function choose(file?:File){if(!file||state.busy)return;const id=++generation;setBusy(true);state={...state,error:''};emit();try{
   if(!['image/png','image/jpeg','image/webp','image/avif','image/gif'].includes(file.type))throw Error('请选择 PNG、JPEG、WebP、AVIF 或 GIF 图片。');
   if(file.size>20*1024*1024)throw Error('图片不能超过 20 MB。');
   const bitmap=await createImageBitmap(file);bitmap.close();await imageStorage(true,file);
   if(id===generation)swap(URL.createObjectURL(file),file.name);
  }catch(error){if(id===generation){state={...state,error:error instanceof Error?error.message:'图片保存失败，请重试。'};emit();}}finally{if(id===generation)setBusy(false);}}
  async function resetImage(){if(state.busy)return;const id=++generation;setBusy(true);state={...state,error:''};emit();try{await imageStorage(true);if(id===generation)swap(defaultUrl,'昔涟 · 官方宣传图（去字版）');}catch{state={...state,error:'恢复背景失败，请重试。'};emit();}finally{if(id===generation)setBusy(false);}}
  const slider=(name:string,field:'contrast'|'brightness'|'blur',min:number,max:number,unit:string)=>h('label',{key:field},`${name}　${s[field]}${unit}`,h('input',{type:'range',min,max,step:1,value:s[field],onChange:(e:React.ChangeEvent<HTMLInputElement>)=>set({[field]:Number(e.target.value)})}));
  return h('section',{className:'cyr-theme'},h('h2',null,'主题'),h('div',{style:{display:'flex',alignItems:'center',justifyContent:'space-between'}},'显示会话背景',h(Switch,{label:'显示会话背景',checked:s.enabled,onChange:enabled=>set({enabled})})),
   h('div',{className:'cyr-theme-preview'},h('img',{src:s.url,alt:'背景预览',style:{filter:`contrast(${s.contrast}%) brightness(${s.brightness}%) blur(${s.blur}px)`}}),h('span',null,'会话文字预览')),
   h('div',{style:{display:'flex',gap:12,alignItems:'center',flexWrap:'wrap'}},h(Button,{variant:'outline',disabled:busy,onClick:()=>picker.current?.click()},'选择背景图片'),h('input',{ref:picker,hidden:true,type:'file',accept:'image/png,image/jpeg,image/webp,image/avif,image/gif',disabled:busy,onChange:(e:React.ChangeEvent<HTMLInputElement>)=>{void choose(e.target.files?.[0]);e.target.value='';}}),h('small',null,s.name)),
   h(Button,{variant:'outline',disabled:busy,onClick:()=>void resetImage()},'恢复内置背景'),slider('对比度','contrast',0,200,'%'),slider('明度','brightness',0,200,'%'),slider('高斯模糊','blur',0,40,' px'),
   h(Button,{variant:'outline',onClick:()=>set(defaults)},'重置调节'),
   s.error?h('p',{role:'alert'},s.error):null);
 }
 return {Background,ThemeSettings};
}
