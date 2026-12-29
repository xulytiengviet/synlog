'use strict'
const book=require('./book')
const bit=x=>x?'Đ':'S'
const env=v=>Object.entries(v).map(([k,x])=>k+'='+bit(x)).join(', ')
const code=x=>'\x60'+x+'\x60'
function describe(a,n){
  if(typeof a==='string')return a
  if(a.formula){
    if(n===5)return code(a.formula)+' → **'+bit(a.value)+'**'
    return code(a.formula)+' — **'+(n===14?'suy luận không hợp lệ, ':'')+a.result+'** ('+a.yes+'/'+a.total+' hàng đúng).'+
      (a.counter?' Hàng sai '+env(a.counter)+'.':'')+(a.model?' Hàng đúng '+env(a.model)+'.':'')
  }
  if(a.type)return '**'+a.type+'**. '+a.standard+'. Đổi chất → '+a.obversion+'. Đảo → '+a.conversion+'. '+(a.note||'')
  if(a.given)return code(a.given+' + ? ⇒ '+a.goal)+' → '+(a.missing.join(' hoặc ')||'không có tiền đề hợp lệ trong 8 khả năng')+'.'
  if(a.rounds)return a.rounds.map((r,i)=>'Lần '+(i+1)+' cân '+r.left.join(', ')+' với '+r.right.join(', ')+'.').join(' ')+' '+a.note+' Mỗi mã dưới đây và mã đổi toàn bộ dấu đều chỉ cùng một viên.\n\n'+Object.entries(a.decode).filter(([k],i)=>i%2===0).map(([k,v])=>code(k)+' → '+v).join(' · ')
  if(a.solutions){
    const answers=a.solutions.map(s=>Array.isArray(s)?s.join(' → '):Object.entries(s).map(([k,v])=>k+' = '+v).join(', '))
    return 'Đã xét '+a.tested+' trường hợp. '+(a.remaining?'Số ứng viên sau từng gợi ý là '+a.remaining.join(' → ')+'. ':'')+
      (answers.length?'**'+answers.length+' nghiệm.**\n\n'+answers.map(s=>'- '+s).join('\n'):'**Vô nghiệm.**')
  }
  if(!a.premises)return a.note
  let s=code(a.premises.join(', ')+' ⊢ '+a.goal)+' — **'+(a.valid?'hợp lệ':'không hợp lệ')+'**. '+(a.note||'')
  if(a.inconsistent)s+=' Tập tiền đề mâu thuẫn.'
  if(a.counter)s+=' Phản mô hình '+(Array.isArray(a.counter)?a.counter.join(', '):env(a.counter))+'.'
  if(a.modern===false&&a.valid)s+=' Không còn hợp lệ nếu cho phép lớp rỗng.'
  if(a.proof){
    const line=r=>r.id+'. '+(r.clause.join(' ∨ ')||'□')+'  ←  '+(Array.isArray(r.from)?r.from.slice(0,2).join(' + ')+' trên '+r.from[2]:r.from)
    if(a.valid)s+='\n\n~~~text\n'+a.proof.map(line).join('\n')+'\n~~~'
    else s+=' Bão hòa '+a.closureSize+' mệnh đề phân biệt mà không sinh mệnh đề rỗng.'
  }
  return s
}
function render(){
  const out=['# Synlog · Lời giải tham khảo','Theo phần Câu hỏi và bài tập, trang in 171–179, Phạm Đình Nghiệm, *Logic học*, NXB ĐHQG TP.HCM. Hai bản lặp trong PDF được tính một lần. Nội dung do dự án diễn giải và tính toán, chưa được tác giả giáo trình thẩm định.',
    '## Cách đọc','Đ và S là đúng và sai. ! là phủ định, & là hội, | là tuyển bao hàm, -> là kéo theo. Trong phép hợp giải, P1, P2… chỉ tiền đề, ¬G là phủ định kết luận, □ là mệnh đề rỗng. Chỉ giữ các bước dẫn tới □ nên số dòng có thể nhảy.',
    'SaP nghĩa là mọi S là P, SeP là không S nào là P, SiP là một số S là P, SoP là một số S không là P. Dùng quy ước truyền thống các lớp có phần tử, trừ khi ghi khác. Mỗi cụm chữ trong phản mô hình là một cá thể thuộc đúng những lớp liệt kê. Ví dụ SM thuộc S và M, nằm ngoài P.',
    '## Bài tập thực hành']
  const hints={5:'Gán p, q đúng và r, s, u sai.',12:'Thử bốn dạng a, e, i, o theo cả hai chiều với M. Giữ các cặp tiền đề đồng thời thỏa được và không có phản mô hình. Ký hiệu k theo bản in.',15:'Xếp hạng 1–3 và một vị trí ngoài giải. Điều kiện không buộc Nam đứng thứ mấy.',16:'Mỗi lần chỉ đổi một khối lượng ±1 rồi so dấu hai hiệu tổng.',17:'Mỗi viên nhận một cột ba trit. Hai cột khác nhau không được trùng nhau kể cả khi đảo toàn bộ dấu. Mỗi hàng có tổng 0.',18:'Thử các hoán vị quê quán, giữ câu trả lời có ít nhất một vế đúng.',19:'Đặt H = 10 − M. Mỗi cặp điều kiện của cùng một người phải có đúng một vế đúng.',20:'Bài 20–23 cho phép lặp màu như ví dụ trang 128. X là khớp vị trí. Y bằng tổng số màu khớp tính theo số lần xuất hiện chung, trừ X.'}
  for(const {n,title,method,parts} of book.all()){
    out.push('### Bài '+n+' · '+title,'*'+method+'*')
    if(hints[n])out.push(hints[n])
    for(const r of parts)out.push((r.part==='main'?'':'**'+r.part+')** ')+describe(r.answer,n))
  }
  out.push('## Câu hỏi lý thuyết')
  book.review.forEach((s,i)=>out.push('**'+(i+1)+'.** '+s))
  return out.join('\n\n')+'\n'
}
if(require.main===module)process.stdout.write(render())
module.exports=render
