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
runInNewContext(await fs.readFile('lib/client.js', 'utf8'), {
  window: {__ModuleLoader__: {load(entry) { registration = entry; }}},
});
assert.equal(registration.id, manifest.name);
const requested = new Set();
const client = registration.factory(Object.assign(name => {
  if (name === '@deepseek-ai/dsh-client-ui-primitives') return {Button: 'button', Switch: 'button'};
  assert.equal(name, 'react');
  return React;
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
    register({name, id}, component) {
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
for (const name of ['conversation.input.overlay', 'conversation.input.right', 'conversation.hero.options']) {
  const slot = [...slots.values()].find(row => row.name === name && row !== slots.get('cyrene-work-particles'));
  assert.ok(slot && React.isValidElement(slot.component()), `No React decoration in ${name}`);
}
assert.ok(tokens['--dsw-alias-bg-base'].light && tokens['--dsw-alias-bg-base'].dark);
release();
assert.equal(tokens, undefined);
