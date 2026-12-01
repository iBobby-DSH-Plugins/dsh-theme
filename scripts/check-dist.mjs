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
