'use strict'
const {test}=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const {all,get,review}=require('./book')
const {truth,resolve,parse,evaluate,syllogism,restore}=require('./kernel')
const {score}=require('./puzzles')
const answers=n=>get(String(n)).parts.map(x=>x.answer)
test('complete index and generated manual',()=>{
  assert.deepEqual(all().map(x=>x.parts.length),[11,11,1,7,6,8,6,3,7,3,1,8,4,2,1,1,1,1,1,1,1,1,1,5,5,5,1,1])
  assert.equal(review.length,38)
  assert.equal(fs.readFileSync(__dirname+'/../LOIGIAI.md','utf8'),require('./render')())
  assert.equal(get('12k').parts[0].answer.given,'SiM')
  for(const s of ['0','29','12h','2z'])assert.throws(()=>get(s))
})
test('truth syntax, precedence and malformed inputs',()=>{
  assert.equal(truth('¬p ∨ p').result,'hằng đúng')
  assert.equal(truth('p & ~p').result,'hằng sai')
  assert.equal(truth('a -> b -> a').yes,4)
  assert.equal(truth('p ∨ q ∧ r').yes,5)
  for(const s of ['p q','p ->','(','p&&q','p)'])assert.throws(()=>truth(s))
})
test('B5–7 and B14',()=>{
  assert.deepEqual(answers(5).map(x=>+x.value),[1,0,1,0,0,1])
  for(const [n,key] of [[6,'11111000'],[7,'110111'],[14,'00']]){
    const rows=answers(n)
    assert.equal(rows.map(x=>Number(!x.counter)).join(''),key)
    for(const r of rows)if(r.counter)assert.equal(evaluate(parse(r.formula),r.counter),false)
  }
})
test('traditional vs modern, missing premises',()=>{
  assert.equal(syllogism('MeP','MaS','SoP').valid,true)
  assert.equal(syllogism('MeP','MaS','SoP',false).valid,false)
  assert.deepEqual(restore('SaM','SeP'),['PeM','MeP'])
  assert.deepEqual(answers(12).map(x=>x.missing),[[],[],['SaM'],['MaP'],[],['PaM'],['PeM','MeP'],[]])
  assert.deepEqual(answers(9).map(x=>x.valid),[true,true,true,undefined,true,false,false])
})
for(const [n,key] of [[13,'1110'],[24,'11000'],[25,'00100'],[26,'01011']]){
  test('B'+n+' replay proofs and countermodels',()=>{
    const rows=answers(n)
    assert.equal(rows.map(x=>Number(x.valid)).join(''),key)
    for(const r of rows){
      const clauses=new Map()
      for(const {id,from,clause} of r.proof){
        if(Array.isArray(from)){
          const [i,j,l]=from,m=l.startsWith('!')?l.slice(1):'!'+l
          const a=clauses.get(i),b=clauses.get(j)
          assert.ok(a.includes(l)&&b.includes(m))
          assert.deepEqual(clause,[...new Set([...a.filter(x=>x!==l),...b.filter(x=>x!==m)])].sort())
        }
        clauses.set(id,clause)
      }
      if(r.valid)assert.deepEqual(r.proof.at(-1).clause,[])
      else{
        for(const p of r.premises)assert.ok(evaluate(parse(p),r.counter))
        assert.equal(evaluate(parse(r.goal),r.counter),false)
      }
    }
  })
}
test('inconsistent premises and tautological goals',()=>{
  assert.ok(answers(26)[4].inconsistent)
  assert.equal(resolve(['p|!p'],'q|!q').valid,true)
  assert.equal(resolve(['p|!p'],'q').valid,false)
})
test('B15–19 enumerate all cases and simulate 26 scale outcomes',()=>{
  assert.equal(answers(15)[0].solutions.length,3)
  assert.deepEqual(answers(16)[0].solutions,[{color:'xanh',direction:'nhẹ'}])
  const {rounds,decode}=answers(17)[0]
  assert.equal(rounds.length,3)
  for(let i=1;i<=13;i++)for(const diff of [-1,1]){
    const sum=a=>a.reduce((s,k)=>s+10+(k===i?diff:0),0)
    const code=rounds.map(r=>Math.sign(sum(r.left)-sum(r.right))).join(',')
    assert.equal(decode[code],i)
  }
  assert.equal(answers(18)[0].solutions.length,1)
  assert.deepEqual(answers(19)[0].solutions,[{Mai:4,Hằng:6}])
})
test('B20–23 repeated colors and impossible constraints',()=>{
  assert.equal(score('xdtt','xxnv'),'X')
  assert.equal(score('xdtt','tctx'),'XYY')
  assert.deepEqual([20,21,22,23].map(n=>answers(n)[0].solutions),[
    [['cam','nâu','đỏ','xanh']],[['nâu','nâu','cam','tím']],[['vàng','cam','vàng','xanh']],[]])
})
