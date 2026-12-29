import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';
const assets = JSON.parse(await fs.readFile('assets.json', 'utf8'));
assert.deepEqual(
  (await fs.readdir('assets')).sort(),
  Object.values(assets).sort(),
  'The assets directory must match assets.json',
);
const temp=await fs.mkdtemp(path.join(os.tmpdir(),'cyrene-dist-'));
try{const result=spawnSync(process.execPath,['scripts/build.mjs',temp],{stdio:'inherit'});assert.equal(result.status,0);const files=(await fs.readdir('lib')).sort();assert.deepEqual(files,(await fs.readdir(temp)).sort());for(const file of files)assert.deepEqual(await fs.readFile(path.join('lib',file)),await fs.readFile(path.join(temp,file)),file);console.log('Dist matches source.');}finally{await fs.rm(temp,{recursive:true,force:true});}

// Exercise the shipped client with the same React generation that owns its slots.
const {runInNewContext} = await import('node:vm');
const React = (await import('react')).default;
const manifest = JSON.parse(await fs.readFile('package.json', 'utf8'));
assert.match(React.version, /^19\./);
let registration;
let denied = true;
runInNewContext(await fs.readFile('lib/client.js', 'utf8'), {
  localStorage: {getItem: () => null, setItem() { if (denied) throw Error('blocked'); }},
  window: {__ModuleLoader__: {load(entry) { registration = entry; }}},
});
assert.equal(registration.id, manifest.name);
const requested = new Set();
const client = registration.factory(Object.assign(name => {
  if (name === '@deepseek-ai/dsh-client-ui-primitives') return {Button: 'button', Switch: 'button'};
  assert.equal(name, 'react');
  return {...React, useSyncExternalStore: (_subscribe, snapshot) => snapshot(), useEffect() {},
    useRef: current => ({current})};
}, {asset(url) {
  const prefix = `plugins/${manifest.name}/assets/`;
  assert.ok(url.startsWith(prefix));
  requested.add(url.slice(prefix.length));
  return url;
}}));
const slots = new Map();
let release;
let tokens;
client.apply({
  slots: {
    inject(_name, mount) { mount(); },
    register({name, key, id = key}, component) {
      assert.notEqual(name, 'settings.section');
      assert.ok(!slots.has(id));
      slots.set(id, {name, component});
    },
  },
  effect(setup) { release = setup(); },
  theme: {overrideTokens(_source, layer) {
    tokens = layer;
    return () => { tokens = undefined; };
  }},
});
assert.deepEqual([...requested].sort(), Object.values(assets).sort());
const guide = slots.get('cyrene-guide-art');
assert.equal(guide.name, 'shell.overlay');
const guideCss = guide.component().props.children;
const portrait = guideCss.match(/\[data-sidebar-right-tab\]:has\(\[data-sidebar-right-guide\]\)::before\s*\{([^}]+)\}/)?.[1];
assert.ok(guideCss.includes(assets.guidePortrait));
assert.match(portrait, /background: var\(--dsh-glass-cover-image\)/);
assert.match(portrait, /center \/ cover no-repeat/);
assert.match(portrait, /inset: 0;/);
assert.match(portrait, /pointer-events: none;/);
assert.match(guideCss, /--dsh-glass-cover-blur: 3px/);
assert.match(portrait, /filter: blur\(var\(--dsh-glass-cover-blur\)\)/);
assert.equal(slots.get(manifest.name).name, 'plugins.bundle.config');
const settings = slots.get(manifest.name).component();
assert.equal(settings.props.children.length, 2);
const [chatControls, guideControls] = settings.props.children;
const slider = element => element.type().props.children.find(child =>
  child?.type === 'label' && child.props.children.at(-1).props['aria-label'].includes('模糊')).props.children.at(-1);
for (const controls of [chatControls, guideControls]) {
  const {min, max, value} = slider(controls).props;
  assert.deepEqual([min, max, value], [0, 10, 3]);
}
slider(guideControls).props.onChange({target: {value: '12'}});
assert.match(guide.component().props.children, /--dsh-glass-cover-blur: 10px/);
assert.equal(slider(chatControls).props.value, 3);
const alert = () => guideControls.type().props.children.find(child => child?.props?.role === 'alert');
assert.ok(alert());
denied = false;
slider(guideControls).props.onChange({target: {value: '10'}});
assert.equal(alert(), undefined);
slider(chatControls).props.onChange({target: {value: '8'}});
assert.equal(slider(guideControls).props.value, 10);
guideControls.type().props.children.find(child => child?.props?.children === '重置右侧边栏调节').props.onClick();
assert.equal(slider(guideControls).props.value, 3);
assert.equal(slider(chatControls).props.value, 8);
slider(chatControls).props.onChange({target: {value: '0'}});
assert.equal(slider(chatControls).props.value, 0);
chatControls.type().props.children.find(child => child?.props?.children === '重置调节').props.onClick();
assert.equal(slider(chatControls).props.value, 3);
for (const name of ['conversation.input.overlay', 'conversation.input.right', 'conversation.hero.options']) {
  const slot = [...slots.values()].find(row => row.name === name && row !== slots.get('cyrene-work-particles'));
  assert.ok(slot && React.isValidElement(slot.component()), `No React decoration in ${name}`);
  if (name === 'conversation.input.overlay') {
    const css = slot.component().props.children.find(child => child.type === 'style').props.children;
    const seat = '[data-composer-seat]:has([data-composer-card])';
    const mask = css.split(`${seat}::before {`)[1]?.split('}')[0];
    assert.ok(css.split(`${seat} {`)[1]?.split('}')[0].includes('background-size: 0 0;'));
    assert.ok(mask?.includes('background-image: inherit;') && mask.includes('pointer-events: none;'));
    assert.ok(mask.includes('min(var(--dsh-composer-card-max-width), 100% - 2 * var(--cyr-mask-inset))'));
    assert.ok(mask.includes('width: calc(var(--cyr-card-width) + 2 * var(--cyr-fade));'));
    assert.ok(mask.includes('transparent, black var(--cyr-fade), black calc(100% - var(--cyr-fade)), transparent'));
    assert.ok(css.includes('--cyr-mask-inset: calc(2 * var(--dsh-composer-side-clearance))'));
  }
}
assert.ok(tokens['--dsw-alias-bg-base'].light && tokens['--dsw-alias-bg-base'].dark);
const menuStyles = slots.get('cyrene-settings-colors').component().props.children;
assert.match(menuStyles, /\[data-trigger-menu\]\[data-menu-material\]\[data-overflow-below\]::after\s*\{\s*content: none;/,
  'The theme must suppress the command overflow fade independently of glass');
release();
assert.equal(tokens, undefined);
