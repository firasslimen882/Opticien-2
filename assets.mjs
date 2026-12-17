import {mkdir,writeFile,access} from 'node:fs/promises'
import * as d from '../src/data.js'
const all=[d.logo,...d.slides,...d.photos,...d.team.map(t=>t[1]),...d.services.map(s=>s.i),...d.brands.map(b=>b.img),...d.logos,...d.posts.map(p=>p.img)]
const bad=[]
for(const p of all){const out='public/upload/'+p
 try{await access(out);continue}catch{}
 try{const r=await fetch('https://www.defneoptik.com.tr/upload/'+p,{signal:AbortSignal.timeout(20000)});if(!r.ok||!r.headers.get('content-type')?.startsWith('image'))throw 0
  await mkdir(out.slice(0,out.lastIndexOf('/')),{recursive:true});await writeFile(out,Buffer.from(await r.arrayBuffer()))}catch{bad.push(p)}}
console.log(`${all.length-bad.length}/${all.length} görsel hazır`,bad.length?'\nEksik:\n'+bad.join('\n'):'')
