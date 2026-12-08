import {watch, createReadStream, statSync} from 'node:fs'
import {createServer} from 'node:http'
import {extname,resolve,sep} from 'node:path'
import {build} from './build.mjs'

build()
for (const path of ['src','public','index.html']) watch(path,{recursive:true},build)
const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.mp3':'audio/mpeg','.json':'application/json','.woff2':'font/woff2','.glb':'model/gltf-binary'}
createServer(async (req,res)=>{
  const {pathname} = new URL(req.url,'http://localhost')
  const file=resolve('dist','.'+(pathname==='/'?'/index.html':pathname))
  if (!file.startsWith(resolve('dist')+sep) || !statSync(file,{throwIfNoEntry:false})?.isFile()) return res.writeHead(404).end()
  res.setHeader('Content-Type',mime[extname(file)] || 'application/octet-stream')
  res.setHeader('Cache-Control','no-store')
  createReadStream(file).pipe(res)
}).listen(5173,'127.0.0.1',()=>console.log('http://127.0.0.1:5173/'))
