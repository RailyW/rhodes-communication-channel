import {cpSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs'

export function build() {
  mkdirSync('dist', {recursive:true})
  cpSync('public', 'dist', {recursive:true})
  cpSync('index.html','dist/index.html')
  for (const file of ['style.css','channel.js']) cpSync('src/'+file,'dist/'+file)
  writeFileSync('dist/app.js',readFileSync('src/app.js'))
  for (const dir of ['data','media']) cpSync(dir,'dist/'+dir,{recursive:true})
}
if (import.meta.main) build()
