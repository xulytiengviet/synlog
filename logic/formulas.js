'use strict'
const {truth,parse,evaluate,resolve}=require('./kernel')
const forms={
5:['p->(q->(r|q))','(p&q)->(!r&!q)','(p|s)|(q->!r)','!((!q&!s)|(p|r))','(((p->q)&(!p->!r))|(!q&!r))->s','((p->q)&(!p->r)&(q|r))->(s|r|q)'],
6:['(!p->!q)->(q->p)','(p->q)->(!(q&r)->!(r&p))','(p&((p&!q)->r)&((p&!q)->!r))->q','(p|(q&r))->((p|q)&(p|r))','(p&(q|r))->((p|q)&(p|r))','(p->q)->(!p&(!q|r))','(q&r)->((q|s)&(!r|s))','(p|(q&r))->!((p|q)&(p&!r))'],
7:['((p&q)->(r|s))->((!r&!s)->(!p|!q))','((p|q)->(r&s))->((!r|!s)->(!p&!q))','((p&q)->(r|s))->((!r|!s)->(!p&!q))','((p|q)->(r&s))->((!r&!s)->(!p|!q))','((p|q)->(r&s))->((!r|!s)->(!p&!q))','((p&q)->(r|s))->((!r&!s)->(!p|!q))'],
14:['((!p->!q)&p)->!p','((p->!q)|(!p->!q))->!q']}
const sequents={
13:[
[['g->(c|l)','g&!l'],'c','g giá tăng, c thiếu cung, l lạm phát'],
[['(p&q)->k','!k'],'!p|!q','p lập trình, q toán quy hoạch, k giải quyết được'],
[['g->w','g|d','d->!l','l'],'w','g giá cao, w lương cao, d điều tiết, l lạm phát'],
[['(t&n)->(v|h)','t&!n'],'!v&!h','t tốt nghiệp, n giỏi ngoại ngữ, v vào viện, h học tiếp. Lỗi phủ định tiền kiện.']],
24:[
[['p|q|s','!p|r','!q|r','!s|r'],'r'],
[['p|r','q|r','!p|r'],'r'],
[['p|!q|!r','s|q','!s|r','q|p'],'s'],
[['p&q','p|r|s','p->(q|r)','!q|!s'],'s','Bỏ dấu ngoặc đóng dư sau s trong đề.'],
[['(p|q|!r)->u','s|r|q','!p|u','q->u','!r->q','s->u','!u'],'u']],
25:[
[['(p|q|!r)->u','s|r','!p|u','q->u','s->u','!u'],'r->u'],
[['p|q|!r','s|r','!p->(r|s)','!q|s|u','p|!r'],'u&s'],
[['(p&q)->r','!r','s|r','!p|s','!q|s|u','p|!q'],'u|!q'],
[['(p|q|!r)->u','s|r','!p|u','q->u','s->u','r|!u'],'r->u'],
[['p->r','q->r','s|w','q|p','!r|w','q|s|r'],'!r&s']],
26:[
[['p|q|!s','!p|r','!q|r','!s|r','!p|s|r'],'r'],
[['p->r','!q|!s|r','!p->r'],'s|r'],
[['p|(!q->!r)','(s|q)&u','!s|r','q|p'],'p->s'],
[['p&q','p|(r&s)','p->(q|r)','!q|!s'],'s->(r->p)'],
[['(p|q|!r)&u','s|r|q','!p|u','q|u|!q','!r->q','s->u','!u'],'r->u','Tiền đề đầu kéo theo u, trái với ¬u. Theo logic cổ điển, mọi kết luận đều suy ra được.']]}
function compute(n){
  if(sequents[n])return sequents[n].map(([p,g,note])=>({...resolve(p,g),note}))
  if(n===5){
    const values={p:true,q:true,r:false,s:false,u:false}
    return forms[n].map(formula=>({formula,values,value:evaluate(parse(formula),values)}))
  }
  return forms[n].map(truth)
}
module.exports={compute,forms,sequents}
