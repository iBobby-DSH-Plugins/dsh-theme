import {build} from 'esbuild';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const pkg=JSON.parse(await fs.readFile(path.join(root,'package.json'),'utf8'));
const out=process.argv[2]?path.resolve(process.argv[2]):path.join(root,'lib');
await fs.mkdir(out,{recursive:true});
for(const name of ['index','client']){
const result=await build({absWorkingDir:root,entryPoints:['src/'+name+(name==='client'?'.tsx':'.ts')],bundle:true,write:false,outfile:'lib/'+name+'.js',format:name==='client'?'cjs':'esm',platform:name==='client'?'browser':'node',external:['@deepseek-ai/dsh-client-ui-primitives','react'],sourcemap:'external',sourcesContent:true,target:'es2022'});
let code=result.outputFiles.find(f=>f.path.endsWith('.js')).text;
if(name==='client')code='window.__ModuleLoader__.load({id:'+JSON.stringify(pkg.name)+',factory(require){const module={exports:{}};const exports=module.exports;\n'+code+'\nreturn module.exports;}});\n';
await fs.writeFile(path.join(out,name+'.js'),code+'\n//# sourceMappingURL='+name+'.js.map\n');
let map=JSON.parse(result.outputFiles.find(f=>f.path.endsWith('.map')).text);
if(name==='client')map.mappings=';'+map.mappings;
await fs.writeFile(path.join(out,name+'.js.map'),JSON.stringify(map));
}
