import {cpSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs'

export function build() {
  mkdirSync('dist', {recursive:true})
  cpSync('public', 'dist', {recursive:true})
  cpSync('index.html','dist/index.html')
  for (const file of ['style.css','channel.js']) cpSync('src/'+file,'dist/'+file)
  // 保留原包闭包及初始化顺序，不再压缩、摇树或改写 JSX 调用。
  const read = file => readFileSync('src/'+file,'utf8')
  const source = JSON.parse(read('order.json')).map(name=>read(name+'.js')).join('\n')
  const script = read('vendor/runtime.js').replace('/* CHANNEL_SOURCE */',()=>source)
  writeFileSync('dist/app.js',script)
  for (const dir of ['data','media']) cpSync(dir,'dist/'+dir,{recursive:true})
}
if (import.meta.main) build()

