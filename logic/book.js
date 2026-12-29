'use strict'
const {compute}=require('./formulas')
const {puzzles,master}=require('./puzzles')
const analysis=require('./analysis')
const review=require('./review')
const k=require('./kernel')
const titles=['Phạm trù ngữ nghĩa','Dịch sang logic vị từ','Vòng định nghĩa','Đổi chất và đảo','Tính chân trị','Phân loại công thức','Phân loại công thức','Hình vuông logic','Kiểm tra suy luận','Hình và chu diên','Quan hệ bắc cầu','Khôi phục tiền đề','Diễn dịch','Kiểm tra công thức suy luận','Xếp giải','Viên khác khối lượng','13 viên và 3 lần cân','Ghép quê quán','Chia kẹo','Đoán màu','Đoán màu','Đoán màu','Tính nhất quán của gợi ý','Hợp giải','Hợp giải','Hợp giải','Quy nạp nhân quả','Phân tích lập luận']
function exercise(n){
  if(!Number.isInteger(n)||n<1||n>28)throw Error('Chọn bài 1–28')
  const rows=analysis[n]?analysis[n]():puzzles[n]?[puzzles[n]()]:compute(n)
  const method=[4,9,10,12,13].includes(n)?'mô hình và diễn giải':analysis[n]?'biên soạn':'tính toán'
  const labels=n===12?'abcdefgk':'abcdefghijk'
  return {n,title:titles[n-1],method,parts:rows.map((answer,i)=>({part:rows.length===1?'main':labels[i],answer}))}
}
const all=()=>titles.map((_,i)=>exercise(i+1))
function get(id){
  if(id==='all')return all()
  const m=/^(\d+)([a-k]?)$/.exec(id)
  if(!m)throw Error('Ví dụ: book 12k')
  const item=exercise(Number(m[1]))
  if(m[2])item.parts=item.parts.filter(r=>r.part===m[2])
  if(!item.parts.length)throw Error('Không có tiểu mục này')
  return item
}
function command(cmd,args){
  const [x,...rest]=args
  switch(cmd){
    case 'book':return get(x||'all')
    case 'review':
      if(!x||x==='all')return review.map((answer,i)=>({n:i+1,answer}))
      if(!/^\d+$/.test(x)||!review[Number(x)-1])throw Error('Chọn câu 1–38')
      return review[Number(x)-1]
    case 'truth':return k.truth(args.join(' '))
    case 'resolve':
      if(!rest.length)throw Error('resolve KẾT_LUẬN TIỀN_ĐỀ ...')
      return k.resolve(rest,x)
    case 'syllogism':return k.syllogism(x,rest[0],rest[1],!args.includes('--modern'))
    case 'restore':return k.restore(x,rest[0],!args.includes('--modern'))
    case 'colors':return master(args.map(s=>s.split(':')))
    default:throw Error('Lệnh không hỗ trợ')
  }
}
module.exports={exercise,all,get,review,command}
