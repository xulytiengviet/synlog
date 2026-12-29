'use strict'
function perm(a){
  return a.length?a.flatMap(x=>perm(a.filter(y=>y!==x)).map(p=>[x,...p])):[[]]
}
const zip=(names,values)=>Object.fromEntries(names.map((n,i)=>[n,values[i]]))
function ranks(){
  const solutions=perm([1,2,3,4]).filter(([n,b,m,h])=>n<4&&[2,3].includes(m)&&b<m&&[1,4].includes(h))
  return {tested:24,solutions:solutions.map(p=>zip(['Nam','Bình','Mai','Hạnh'],p.map(x=>x===4?'không giải':x)))}
}
function odd(){
  const colors=['xanh','đỏ','tím','vàng','đen','trắng'],solutions=[]
  for(let i=0;i<6;i++)for(const d of [-1,1]){
    const [x,r,t,v,b,w]=colors.map((_,k)=>i===k?d:0)
    if(x+r<t+v&&x+t<b+w)solutions.push({color:colors[i],direction:d<0?'nhẹ':'nặng'})
  }
  return {tested:12,solutions}
}
function weigh(){
  // Twelve distinct directions up to sign, plus the origin for the unweighed ball.
  const dirs=[]
  for(const a of [-1,0,1])for(const b of [-1,0,1])for(const c of [-1,0,1]){
    const d=[a,b,c]
    if(d.find(x=>x)!==1||d.every(x=>x===1))continue
    dirs.push(d)
  }
  for(let mask=0;mask<4096;mask++){
    const cols=dirs.map((d,i)=>d.map(x=>mask&(1<<i)?-x:x))
    cols.push([0,0,0])
    const rows=[0,1,2].map(j=>cols.map(d=>d[j]))
    if(rows.some(r=>r.reduce((s,x)=>s+x,0)))continue
    const ids=(r,n)=>r.flatMap((x,i)=>x===n?[i+1]:[])
    const rounds=rows.map(r=>({left:ids(r,1),right:ids(r,-1)}))
    const decode={}
    cols.forEach((d,i)=>{for(const s of [1,-1]){
      const k=d.map(x=>x*s).join(',')
      if(decode[k]&&decode[k]!==i+1)throw Error('Trùng mã cân')
      decode[k]=i+1
    }})
    return {rounds,decode,note:'+1 nếu trái nặng hơn, −1 nếu phải nặng hơn, 0 nếu cân bằng. Tra ba kết quả theo thứ tự. 0,0,0 xác định viên 13 nhưng không xác định nặng hay nhẹ.'}
  }
  throw Error('Không tìm thấy lịch cân')
}
function towns(){
  const places=['Bắc Ninh','Hà Tây','Cần Thơ','Nghệ An','Tiền Giang']
  const solutions=perm([0,1,2,3,4]).filter(([a,b,c,d,e])=>
    (a===0||d===3)&&(b===0||c===4)&&(c===0||d===1)&&(d===3||e===2))
  return {tested:120,solutions:solutions.map(p=>zip(['Anh','Bình','Cúc','Doan','An'],p.map(i=>places[i])))}
}
function candies(){
  const solutions=[]
  for(let m=0;m<=10;m++){
    const h=10-m
    if((m<7)!==(m>4)&&(h<7)!==(h<m))solutions.push({Mai:m,Hằng:h})
  }
  return {tested:11,solutions}
}
const colors={x:'xanh',d:'đỏ',t:'tím',v:'vàng',n:'nâu',c:'cam'}
function score(a,b){
  let exact=0,shared=0
  for(let i=0;i<a.length;i++)if(a[i]===b[i])exact++
  for(const x of Object.keys(colors))shared+=Math.min(a.split(x).length-1,b.split(x).length-1)
  return 'X'.repeat(exact)+'Y'.repeat(shared-exact)
}
function master(clues){
  for(const [guess,response] of clues)if(!/^[xdtvnc]{4}$/.test(guess)||!/^X*Y*$/.test(response)||response.length>4)throw Error('Sai dữ kiện màu')
  let choices=['']
  for(let i=0;i<4;i++)choices=choices.flatMap(s=>Object.keys(colors).map(x=>s+x))
  const remaining=[]
  for(const [g,r] of clues){
    choices=choices.filter(a=>score(a,g)===r)
    remaining.push(choices.length)
  }
  return {tested:1296,clues,remaining,solutions:choices.map(a=>[...a].map(x=>colors[x]))}
}
const puzzles={15:ranks,16:odd,17:weigh,18:towns,19:candies,
20:()=>master([['xdtv','YY'],['dxnc','YYYY'],['ncxd','YYYY']]),
21:()=>master([['xdtv','Y'],['dvcn','XY'],['ncdx','XY'],['vxnd','Y'],['dncd','XX']]),
22:()=>master([['dtxn','Y'],['xvdc','YYY'],['vnct','XY'],['cxvd','XYY'],['cdvn','XY']]),
23:()=>master([['xdtv','XY'],['vtdn','XX'],['ncdv','Y'],['dtnx','XX']])}
module.exports={puzzles,master,score}
