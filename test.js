const {test} = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const {spawnSync} = require('node:child_process')
const c = require('./CVNSS')
const tmp=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'synlog-'))
process.on('exit',()=>fs.rmSync(tmp,{recursive:true,force:true}))
function cli(...args){
  return spawnSync(process.execPath,['synlog.js',...args],{encoding:'utf8',cwd:__dirname})
}
function run(file){
  const r=cli('run',file)
  assert.equal(r.status,0,r.stderr)
  return r.stdout.trim().split('\n').map(s=>JSON.parse(s).answers)
}
function source(s){
  const f=path.join(tmp,'input.syn')
  fs.writeFileSync(f,s)
  return f
}
test('CommonJS and legacy codec',()=>{
  assert.equal(c.CVNSS,c)
  assert.equal(c.fromCqn('tiếng Việt').cvss,'tizb Vidf')
  assert.equal(c.fromCvss('tizb Vidf').cqn,'tiếng Việt')
})
test('all 1094 source rows, 815 retained keys and 63 conflicts',()=>{
  const d=JSON.parse(cli('audit').stdout)
  assert.deepEqual([d.rows,d.tableSize,d.details.length,d.bijective],[1094,815,63,false])
  for (const [r,k] of c.getTable().forward) assert.equal(c.getTable().reverse.get(k),r)
})
test('DCG, join and negative query',()=>{
  assert.deepEqual(run('examples/learn.syn'),[[{P:'hoc(lan,tieng_viet)'}],[{Ai:'lan'},{Ai:'minh'}],[{Ban:'minh'}],[]])
})
test('recursion',()=>assert.deepEqual(run('examples/transitive.syn')[0],[{Nơi:'huyện'},{Nơi:'tỉnh'}]))
test('rime ambiguity, provenance, trits and tone',()=>{
  const a=run('examples/codec.syn')
  assert.equal(a[0][0].Ma,'tizb')
  assert.deepEqual(a[1],[{W:'tiếng'}])
  assert.deepEqual(a[2],[{V:'iên'},{V:'yên'}])
  assert.deepEqual(a[3].map(x=>x.Nguon),['base','p54'])
  assert.equal(a[6][0].T,'sac')
})
test('all 27 balanced triples',()=>{
  const [a,b]=run(source('ask trit(I,A,B,C). ask symbol(S,A,B,C).'))
  assert.equal(a.length,27)
  assert.equal(new Set(b.map(x=>x.S)).size,27)
  a.forEach(({I,A,B,C},i)=>{assert.equal(I,i);assert.equal(I,9*A+3*B+C+13)})
})
test('analyzer distinguishes unknown and candidate',()=>{
  const a=JSON.parse(cli('analyze','ma má mà mả mã mạ yên xyz').stdout)
  assert.deepEqual(a.map(x=>x.code),['ma','maj','mal','maz','mas','mar',null,null])
  assert.deepEqual(a.slice(-2).map(x=>x.status),['candidate','unknown'])
})
test('Unicode NFC and onset filtering',()=>{
  const a=run(source('ask cvnss(nghề,C). ask cvnss(W,we). ask tone(mạ,X).'.normalize('NFD')))
  assert.deepEqual(a,[[{C:'wed'}],[{W:'nghe'}],[{X:'nang'}]])
})
test('multiple parses and complete consumption',()=>{
  const a=run(source("w(a) --> [đá]. w(b) --> [đá]. ask parse('Đá',w(X)). ask parse('Đá bóng',w(Y))."))
  assert.deepEqual(a,[[{X:'a'},{X:'b'}],[]])
})
for(const [label,s] of Object.entries({directive:':- halt(0).',syntax:'ask broken(.',depth:'loop(X) :- loop(X). ask loop(a).',limit:'ask raw(X,Y).',empty:'x(a).'})){
  test('reject '+label,()=>assert.notEqual(cli('run',source(s)).status,0))
}
test('integrated grammar to CVNSS and trits',()=>{
  const [[a]]=run('examples/speech.syn')
  assert.deepEqual([a.Tu,a.Ma,a.Thanh],['tiếng','tizb','sac'])
  assert.equal(a.Trit,'[t(1,-1,0),t(-1,1,1),t(1,1,0),t(-1,-1,0)]')
})
test('reject undeclared predicates and grammar',()=>{
  for(const s of ['ask missing(a).','x(a) --> missing(a). ask parse(x,x(A)).','ask halt(0).'])
    assert.notEqual(cli('run',source(s)).status,0)
})
test('Synlog workbook bridge',()=>{
  const data=run('examples/logic.syn')
  assert.deepEqual(JSON.parse(data[0][0].A).missing,[])
  assert.equal(JSON.parse(data[1][0].LichCan).rounds.length,3)
  assert.equal(JSON.parse(data[2][0].ChungMinh).valid,true)
  assert.match(data[3][0].TomTat,/Hình vuông/)
})
