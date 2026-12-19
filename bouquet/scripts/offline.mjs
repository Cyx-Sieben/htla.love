// Keep the host app's service worker in sync with Vite's fingerprinted files.
import {readdir,writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const output=fileURLToPath(new URL('../../dist/bouquet/',import.meta.url));
async function walk(dir){
  const result=[];
  for(const entry of await readdir(dir,{withFileTypes:true})){
    const file=path.join(dir,entry.name);
    if(entry.isDirectory())result.push(...await walk(file));
    else result.push('bouquet/'+path.relative(output,file).split(path.sep).join('/'));
  }
  return result;
}
const files=['bouquet/',...await walk(output)];
await writeFile(path.join(output,'../bouquet-cache.js'),'self.bouquetFiles = '+JSON.stringify(files,null,2)+';\n');

