'use strict'
// Grammar: implication associates right. All other binary operators associate left.
function parse(s) {
  const tokens=s.match(/->|[a-zA-Z][a-zA-Z0-9_]*|[^\s]/gu)||[]
  if(tokens.length>500) throw Error('Công thức quá dài')
  let i=0
  const prec={'⊃':1,'→':1,'->':1,'|':2,'∨':2,'&':3,'∧':3}
  function read(min){
    let t=tokens[i++], a
    if(t==='('){a=read(1); if(tokens[i++]!==')') throw Error('Thiếu dấu )')}
    else if(['!','¬','~'].includes(t)) a=['!',read(4)]
    else if(t && /^[a-zA-Z]/.test(t)) a=t
    else throw Error('Sai công thức tại token '+i)
    while(Object.hasOwn(prec,tokens[i]) && prec[tokens[i]]>=min){
      const k=prec[tokens[i++]]
      a=[['','imp','or','and'][k],a,read(k===1?1:k+1)]
    }
    return a
  }
  const tree=read(1)
  if(i!==tokens.length) throw Error('Dư token '+tokens[i])
  return tree
}
function evaluate(a,v){
  if(typeof a==='string'){
    if(!Object.hasOwn(v,a)||typeof v[a]!=='boolean') throw Error('Thiếu giá trị '+a)
    return v[a]
  }
  const [op,l,r]=a,x=evaluate(l,v)
  if(op==='!')return !x
  const y=evaluate(r,v)
  return op==='imp'? !x||y : op==='or'?x||y:x&&y
}
function truth(formula){
  const a=parse(formula), names=[...new Set(formula.match(/[a-zA-Z][a-zA-Z0-9_]*/g))].sort()
  if(names.length>14)throw Error('Tối đa 14 biến')
  let yes=0,model=null,counter=null
  for(let i=0;i<2**names.length;i++){
    const v=Object.fromEntries(names.map((x,j)=>[x,!!(i&(1<<j))]))
    if(evaluate(a,v)){yes++;model??=v}else counter??=v
  }
  return {formula,result:!counter?'hằng đúng':!model?'hằng sai':'phụ thuộc',yes,total:2**names.length,model,counter}
}
const flip=x=>x.startsWith('!')?x.slice(1):'!'+x
function cnf(a,neg=false){
  if(typeof a==='string')return [[neg?flip(a):a]]
  const [op,l,r]=a
  if(op==='!')return cnf(l,!neg)
  const left=cnf(l,op==='imp'?!neg:neg),right=cnf(r,neg)
  if((op==='and')!==neg)return left.concat(right)
  if(left.length*right.length>2048)throw Error('CNF quá lớn')
  return left.flatMap(x=>right.map(y=>x.concat(y)))
}
// Resolution closure with provenance. A falsifying assignment proves non-entailment.
function resolve(premises,goal){
  const implication='('+premises.map(p=>'('+p+')').join('&')+') -> ('+goal+')'
  const {counter}=truth(implication)
  const nodes=[],seen=new Set()
  function add(lits,from){
    const clause=[...new Set(lits)].sort(),key=clause.join('|')
    if(seen.has(key)||clause.some(x=>clause.includes(flip(x))))return
    if(nodes.length>=1500)throw Error('Vượt giới hạn hợp giải')
    seen.add(key);nodes.push({id:nodes.length+1,clause,from})
  }
  premises.forEach((p,i)=>cnf(parse(p)).forEach(c=>add(c,'P'+(i+1))))
  cnf(parse(goal),true).forEach(c=>add(c,'¬G'))
  const input=nodes.length
  outer:for(let i=0;i<nodes.length;i++)for(let j=0;j<i;j++){
    const a=nodes[i],b=nodes[j]
    for(const x of a.clause)if(b.clause.includes(flip(x))){
      add([...a.clause.filter(t=>t!==x),...b.clause.filter(t=>t!==flip(x))],[i+1,j+1,x])
      if(!nodes.at(-1).clause.length)break outer
    }
  }
  const valid=!nodes.at(-1)?.clause.length && nodes.length>0
  if(valid===!!counter)throw Error('Hợp giải khác bảng chân lý')
  const keep=new Set()
  function visit(id){
    if(keep.has(id))return
    keep.add(id);const f=nodes[id-1].from
    if(Array.isArray(f)){visit(f[0]);visit(f[1])}
  }
  if(valid)visit(nodes.length)
  return {premises,goal,valid,counter,inconsistent:!truth(premises.map(x=>'('+x+')').join('&')).model,
    closureSize:nodes.length,proof:nodes.filter(n=>n.id<=input||keep.has(n.id))}
}
// A model is a subset of the eight Boolean regions of S,M,P.
// Repeated individuals in one region do not change any categorical statement.
function holds(expr,world){
  if(!/^[SMP][aeio][SMP]$/.test(expr))throw Error('Dùng dạng SaP, MeS, ...')
  const [s,t,p]=expr,mask={S:1,M:2,P:4}
  const xs=world.filter(w=>w&mask[s])
  const yes=w=>!!(w&mask[p])
  return {a:xs.every(yes),e:!xs.some(yes),i:xs.some(yes),o:!xs.every(yes)}[t]
}
function syllogism(a,b,c,exist=true){
  const terms=[...new Set((a+b+c).match(/[SMP]/g))]
  let count=0
  for(let n=1;n<256;n++){
    const w=Array.from({length:8},(_,i)=>i).filter(i=>n&(1<<i))
    if(exist&&!terms.every(t=>holds(t+'i'+t,w)))continue
    if(holds(a,w)&&holds(b,w)){
      count++
      if(!holds(c,w))return {valid:false,counter:w.map(i=>[...'SMP'].filter((_,j)=>i&(1<<j)).join('')||'∅')}
    }
  }
  return {valid:true,inconsistent:count===0}
}
function restore(given,goal,exist=true){
  const term=given.includes('S')?'P':'S',answers=[]
  for(const t of 'aeio')for(const h of [term+t+'M','M'+t+term]){
    const r=syllogism(given,h,goal,exist)
    if(r.valid&&!r.inconsistent)answers.push(h)
  }
  return answers
}
module.exports={parse,evaluate,truth,resolve,syllogism,restore}
