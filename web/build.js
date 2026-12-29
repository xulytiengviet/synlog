const fs=require('fs')
process.chdir(__dirname+'/..')
const read=p=>fs.readFileSync(p,'utf8').trimEnd()+'\n'
const book=read('LOIGIAI.md')
if(book.trim()!==require('../logic/render')().trim()) throw Error('LOIGIAI.md is out of sync')
const modules=['kernel','fallacy','formulas','analysis','puzzles','review','book','render'].map(n=>
  "registry['./"+n+"']=(module,require)=>{\n"+read('logic/'+n+'.js')+"\n}").join('\n')
const js=read('CVNSS.js')+'\n;(()=>{const registry={},cache={};\n'+modules+
  '\nfunction req(n){if(!cache[n]){const m={};registry[n](m,req);cache[n]=m.exports}return cache[n]}\nconst manual='+JSON.stringify(book)+';\n'+read('web/ui.js')+read('web/fallacy.js')+'\n})()'
fs.mkdirSync('dist',{recursive:true})
fs.writeFileSync('dist/index.html',read('web/page.html').replace('/*css*/',()=>read('web/style.css')).replace('/*js*/',()=>js.replaceAll('</script>', '< /script>')))
