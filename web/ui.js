const $=id=>document.getElementById(id),book=req('./book'),k=req('./kernel')
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const inline=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/[*]([^*]+)[*]/g,'<em>$1</em>').replace(/\x60([^\x60]+)\x60/g,'<code>$1</code>')
function md(s){
  return s.split(/\n\n+/).map(p=>{
    if(p.startsWith('~~~'))return '<pre>'+esc(p.split('\n').slice(1,-1).join('\n'))+'</pre>'
    if(p.startsWith('#'))return '<h3>'+inline(p.replace(/^#+ /,''))+'</h3>'
    return '<p>'+inline(p).replaceAll('\n','<br>')+'</p>'
  }).join('')
}
function button(parent,title,fn,cls=''){
  const b=document.createElement('button')
  b.textContent=title;b.onclick=fn;b.className=cls;$(parent).append(b);return b
}
function knot(){
  const ctx=$('art').getContext('2d')
  ctx.scale(2,2);ctx.translate(296,233)
  const tau=2*Math.PI,cos=Math.cos,sin=Math.sin
  const curve=t=>[69*(sin(t)+2*sin(2*t)),62*(cos(t)-2*cos(2*t)),76*sin(3*t)]
  function point(t,u){
    const [x,y,z]=curve(t),[a,b,c]=curve(t+.0001)
    const dx=a-x,dy=b-y,dz=c-z,L=Math.hypot(dx,dy),H=Math.hypot(L,dz),r=29
    return [x+r*(-dy*cos(u)-dx*dz/H*sin(u))/L,y+r*(dx*cos(u)-dy*dz/H*sin(u))/L,z+r*L/H*sin(u)]
  }
  ctx.strokeStyle='#909a9880';ctx.lineWidth=.7;ctx.setLineDash([4,5])
  ctx.beginPath();ctx.arc(0,0,175,0,tau);ctx.moveTo(-267,0);ctx.lineTo(270,0);ctx.moveTo(0,-199);ctx.lineTo(0,193);ctx.stroke();ctx.setLineDash([])
  const faces=[],N=170,M=32
  const mesh=Array.from({length:N},(_,i)=>Array.from({length:M},(_,j)=>point(i*tau/N,j*tau/M)))
  mesh.forEach((row,i)=>row.forEach((p,j)=>{
    const next=mesh[(i+1)%N],l=(j+1)%M
    const q=[p,next[j],next[l],row[l]]
    faces.push({q,z:q.reduce((s,v)=>s+v[2],0)})
  }))
  ctx.lineJoin='round'
  for(const {q} of faces.sort((a,b)=>a.z-b.z)){
    ctx.beginPath();q.forEach(([x,y])=>ctx.lineTo(x,y));ctx.closePath()
    ctx.fillStyle='#f8f7f2';ctx.fill();ctx.strokeStyle='#192f40';ctx.lineWidth=.83;ctx.stroke()
  }
  for(const [x,y,t] of [[-175,0,'p'],[175,0,'q'],[0,-182,'r']]){
    ctx.fillStyle='#c04122';ctx.beginPath();ctx.arc(x,y,6,0,tau);ctx.fill()
    ctx.font='italic 21px Georgia';ctx.fillText(t,x+(x<0?-39:27),y-23)
  }
}
knot()
$('menu').onclick=()=>{$('menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))}
$('nav').onclick=()=>{$('nav').classList.remove('open');$('menu').setAttribute('aria-expanded','false')}
const links=[...document.querySelectorAll('nav a')]
function highlight(){
  const current=links.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<140).pop()
  links.forEach(a=>a.classList.toggle('on',a===current))
}
addEventListener('scroll',highlight,{passive:true});highlight()
const modes=[
 ['Bảng chân lý','(p ∧ (p → q)) → q','Dùng tối đa 8 biến. Nhấn Ctrl + Enter để chạy.'],
 ['Hợp giải','r\np ∨ q\n¬p ∨ r\n¬q ∨ r','Dòng đầu là kết luận, mỗi dòng sau là một tiền đề.'],
 ['Tam đoạn luận','MeP SiM SoP','Nhập hai tiền đề và kết luận. a, e, i, o lần lượt là mọi, không, một số, một số không.'],
 ['Khôi phục tiền đề','PeM SeP','Nhập một tiền đề và kết luận, ngăn cách bằng dấu cách.']
]
let mode=0
modes.forEach(([t],i)=>button('tabs',t,()=>setup(i)))
function setup(i,example){
  mode=i;[...$('tabs').children].forEach((b,j)=>b.classList.toggle('active',i===j))
  $('expr').value=example||modes[i][1];$('tip').textContent=modes[i][2]
  $('label').textContent=['Biểu thức','Kết luận và tiền đề','Dạng suy luận','Dữ kiện'][i]
  $('expr').style.height=i===1?'180px':'90px'
  $('keys').replaceChildren()
  if(i<2)for(const key of ['¬','∧','∨','→','(',')'])button('keys',key,()=>{
    const e=$('expr');e.setRangeText(key,e.selectionStart,e.selectionEnd,'end');e.focus();e.dispatchEvent(new Event('input'))
  })
  else $('keys').innerHTML='<label><input id="modern" type="checkbox" style="width:auto"> Cho phép lớp rỗng</label>'
  run()
}
const expr=$('expr')
expr.onkeydown=e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey))run()}
expr.oninput=()=>{$('badge').textContent='';$('result').textContent='Chạy lại để xem kết quả mới.'}
$('keys').onchange=run
$('reset').onclick=()=>setup(mode)
$('run').onclick=run
function run(){
  const raw=expr.value.trim(),out=$('result'),tag=$('badge')
  tag.textContent=''
  try{
    const names=[...new Set(raw.match(/[a-zA-Z][a-zA-Z0-9_]*/g))].sort()
    if(!raw||raw.length>450||names.length>8)throw Error('Nhập từ 1 đến 450 ký tự và tối đa 8 biến.')
    if(!mode){
      const f=k.parse(raw),stats=k.truth(raw)
      tag.textContent=stats.result
      let html='<table><thead><tr>'+names.map(n=>'<th>'+n+'</th>').join('')+'<th>Kết quả</th></tr></thead><tbody>'
      for(let i=0;i<stats.total;i++){
        const v=Object.fromEntries(names.map((x,j)=>[x,!(i&(1<<(names.length-j-1)))]))
        html+='<tr>'+[...Object.values(v),k.evaluate(f,v)].map(x=>x?'<td>Đ</td>':'<td class="no">S</td>').join('')+'</tr>'
      }
      out.innerHTML=html+'</tbody></table><p>'+stats.yes+'/'+stats.total+' hàng đúng · Đ = đúng, S = sai</p>'
    }else if(mode===1){
      const [goal,...p]=raw.split(/\n+/).map(x=>x.trim())
      if(!p.length||names.length>5||raw.length>150)throw Error('Cần ít nhất một tiền đề. Tối đa 5 biến và 150 ký tự.')
      const r=k.resolve(p,goal)
      tag.textContent=r.valid?'Hợp lệ':'Không hợp lệ'
      const proof=r.proof.map(x=>x.id+'. '+(x.clause.join(' ∨ ')||'□')+' ← '+(Array.isArray(x.from)?x.from.join(', '):x.from)).join('\n')
      out.innerHTML=(r.inconsistent?'<p>Tiền đề mâu thuẫn.</p>':'')+(r.counter?'<p>Phản mô hình '+esc(JSON.stringify(r.counter))+'</p>':'')+'<pre>'+esc(proof)+'</pre>□ là mệnh đề rỗng. ¬G là phủ định kết luận.'
    }else{
      const a=raw.split(/\s+/),exist=!$('modern').checked
      if(a.length!==5-mode||a.some(x=>!(/^[SMP][aeio][SMP]$/).test(x)))throw Error('Kiểm tra số lượng và cú pháp, ví dụ '+modes[mode][1])
      if(mode===2){
        const r=k.syllogism(...a,exist)
        out.textContent=r.inconsistent?'Hai tiền đề mâu thuẫn.':r.valid?'Hợp lệ. Không tồn tại phản mô hình.':'Không hợp lệ. Phản mô hình gồm các cá thể thuộc các nhóm '+r.counter.join(', ')+'.'
      }else out.textContent='Tiền đề phù hợp — '+(k.restore(...a,exist).join(' hoặc ')||'không tìm thấy')
    }
  }catch(e){out.textContent=e.message}
}
setup(0)
const chapters=manual.split('### Bài ').slice(1).map(s=>s.split('## Câu hỏi lý thuyết')[0].trim())
const prompts=['Phân loại các thành phần ngữ nghĩa.','Viết công thức vị từ cho câu tương ứng.','Điểm, đường thẳng và mặt phẳng có thể được định nghĩa vòng qua nhau không?','Xác định dạng A/E/I/O, đổi chất rồi đảo.','Với p, q đúng và r, s, u sai, hãy tính chân trị.','Phân loại công thức và tìm một phép gán làm chứng.','Thử kiểm tra bằng bảng chân lý.','Xét các quan hệ trên hình vuông logic.','Kiểm tra tính hợp lệ và tìm lỗi nếu có.','Xét dạng tam đoạn luận và tính chu diên.','Nếu A thống trị B và B thống trị C, có thể suy A thống trị C không?','Tìm tiền đề ghép với dữ kiện để suy ra kết luận.','Kiểm tra suy luận với các tiền đề dưới đây.','Kết luận có tất yếu không?','Nam có giải. Mai nhì hoặc ba, Bình cao hơn Mai. Hạnh nhất hoặc ngoài giải. Xếp ba giải cho bốn bạn.','Xanh + đỏ nhẹ hơn tím + vàng. Xanh + tím nhẹ hơn đen + trắng. Chỉ một viên khác khối lượng.','Chọn viên khác biệt trong 13 viên rồi thử ba lần cân.','Ghép năm người với năm tỉnh, mỗi người nói đúng ít nhất một ý.','Mai và Hằng ăn 10 kẹo. Mỗi người nói đúng một ý. Mai nói mình ăn dưới 7 và trên 4. Hằng nói mình ăn dưới 7 và ít hơn Mai.','Tìm dãy bốn màu phù hợp.','Tìm dãy màu có thể lặp.','Dùng X cho đúng vị trí, Y cho đúng màu sai vị trí.','Các gợi ý có đồng thời thỏa mãn được không?','Hợp giải với phủ định kết luận.','Tìm phản mô hình hoặc dẫn ra mệnh đề rỗng.','Kiểm tra cả tính nhất quán của tiền đề.','So sánh nhóm dùng thuốc và nhóm giả dược là phương pháp gì?','Đánh giá phép so sánh giữa mặc áo và tránh đá, sau đó là lời đe dọa.']
const sentences=['Bình làm báo','Mai không làm báo','Bà ngoại Mai làm nghề dạy học','Có người rất thích sầu riêng','Có người không muốn kể về chính mình','Có loài gặm nhấm hữu ích','Có người được tất cả mọi người yêu mến','Mai và Hằng cùng học báo chí','Mẹ Mai là bác sĩ và không làm ở bệnh viện','Nếu anh bắn quá khứ bằng súng lục, tương lai sẽ bắn anh bằng đại bác','Cần đề phòng ngựa phía trước, chó phía sau và người mọi phía']
const topics='Nhận thức trừu tượng|Đối tượng nghiên cứu|Hình thức và quy luật|Ứng dụng|Quy luật cơ bản|Cấu trúc khái niệm|Quan hệ khái niệm|Các loại khái niệm|Định nghĩa|Phân chia|Phân loại|Phán đoán và câu|Phán đoán đơn|Chu diên|Hình vuông logic|Chân trị|Bảng chân lý|Hằng đúng, hằng sai|Đảo ngược|Đổi chất|Đối lập vị từ|Quan hệ chân trị|Tam đoạn luận|Tỉnh lược|Tam đoạn phức|Điều kiện|Tuyển lựa|Quy nạp|Vai trò quy nạp|Độ tin cậy|Phương pháp Mill|Tương tự|Vai trò tương tự|Đánh giá tương tự|Mô hình hóa|Chứng minh|Bác bỏ|Ngụy biện'.split('|')
const titles=chapters.map(c=>c.split('\n')[0].split(' · ')[1])
let theory=false,num=1
const plain=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replaceAll('đ','d')
function list(){
  $('list').replaceChildren()
  const query=plain($('search').value.trim())
  ;(theory?topics:titles).forEach((title,i)=>{
    const n=i+1
    if(query&&!(/^(\d+)$/.test(query)?n===+query:plain(title+' '+(theory?book.review[i]:chapters[i])).includes(query)))return
    button('list',String(n).padStart(2,'0')+'  '+title,()=>{
      num=n;list();detail();if(innerWidth<=760)$('detail').scrollIntoView()
    },num===n?'active':'')
  })
  if(!$('list').children.length)$('list').textContent='Không tìm thấy bài phù hợp.'
}
function choose(flag){
  theory=flag;num=1;$('search').value=''
  $('review').classList.toggle('active',flag);$('practice').classList.toggle('active',!flag)
  list();detail()
}
$('practice').onclick=()=>choose(false);$('review').onclick=()=>choose(true);$('search').oninput=list
function detail(index=0){
  const n=num,d=$('detail'),ex=theory?null:book.exercise(n),a=ex?.parts[index].answer
  const section=chapters[n-1].split(/\n\n\*\*[a-k]\)\*\* /)
  const solution=theory?book.review[n-1]:section.length>1?section[index+1]:section[0].split('\n\n').slice(2).join('\n\n')
  d.innerHTML='<small>'+(theory?'CÂU ÔN TẬP ': 'BÀI THỰC HÀNH ')+n+(ex?' · '+ex.method.toUpperCase():'')+'</small><h3>'+(theory?topics:titles)[n-1]+'</h3><div class="actions" id="parts"></div><p id="prompt"></p><div id="extra"></div><textarea id="notes" rows="2" aria-label="Ghi chú" placeholder="Thử viết câu trả lời trước khi xem lời giải…"></textarea><div id="buttons" class="actions"></div><div id="solution" hidden></div>'
  const notes=$('notes'),key='synlog-'+theory+'-'+n+'-'+index
  try{notes.value=sessionStorage.getItem(key)||''}catch{}
  notes.oninput=()=>{try{sessionStorage.setItem(key,notes.value)}catch{}}
  if(ex?.parts.length>1)ex.parts.forEach(({part},i)=>button('parts',part,()=>detail(i),index===i?'active':''))
  $('prompt').textContent=theory?'Hãy giải thích khái niệm và cho một ví dụ.':prompts[n-1]
  if(ex){
    const hint=n<=2?sentences[index]:a.formula||a.standard||(a.premises?a.premises.join(', ')+' ⊢ '+a.goal:a.given?a.given+' + ? ⊢ '+a.goal:'')
    if(hint)$('extra').innerHTML='<pre>'+esc(hint)+'</pre>'
    if(n===8)$('extra').textContent=['Từ A về quyền mưu cầu hạnh phúc suy ra gì?','Từ O về sinh viên không học logic suy ra gì?','Có thể suy về một cá nhân cụ thể từ cạnh bên không?'][index]
    if(n===18)$('extra').textContent='Anh nói Anh ở Bắc Ninh và Doan ở Nghệ An. Bình nói Bình ở Bắc Ninh và Cúc ở Tiền Giang. Cúc nói Cúc ở Bắc Ninh và Doan ở Hà Tây. Doan nói Doan ở Nghệ An và An ở Cần Thơ.'
    if(n===17){
      $('extra').innerHTML='<select id="ball" aria-label="Viên bi">'+Array.from({length:13},(_,i)=>'<option value="'+(i+1)+'">Viên '+(i+1)+'</option>').join('')+'</select> <select id="weight" aria-label="Khối lượng"><option value="1">Nặng hơn</option><option value="-1">Nhẹ hơn</option></select><p id="scale"></p>'
      function weigh(){
        const outcome=a.rounds.map(({left,right})=>(Number(left.includes(+$('ball').value))-Number(right.includes(+$('ball').value)))*+$('weight').value)
        $('scale').textContent=outcome.map((v,i)=>'Lần '+(i+1)+' '+['phải nặng','cân bằng','trái nặng'][v+1]).join(' · ')+' → viên '+a.decode[outcome.join(',')]
      }
      $('weight').onchange=$('ball').onchange=weigh;weigh()
    }
    if(a.clues){
      $('extra').innerHTML='<p>x xanh · d đỏ · t tím · v vàng · n nâu · c cam. X đúng màu và vị trí, Y đúng màu sai vị trí.</p><textarea rows="5" id="colors" aria-label="Gợi ý màu">'+a.clues.map(c=>c.join(':')).join('\n')+'</textarea><p id="match"></p>'
      button('buttons','Thử gợi ý',()=>{try{
        const r=req('./puzzles').master($('colors').value.trim().split(/\s+/).map(x=>x.split(':')))
        $('match').textContent='Ứng viên còn lại '+r.remaining.join(' → ')+'. '+r.solutions.slice(0,10).map(x=>x.join(' – ')).join(' / ')
      }catch{$('match').textContent='Dùng dạng xdtv:XY'}})
    }
  }
  const reveal=button('buttons',theory||typeof a==='string'?'Xem lời giải':'Chạy bài gốc',()=>{
    const s=$('solution');s.hidden=!s.hidden;s.innerHTML=md(solution)
    reveal.textContent=s.hidden?'Xem lời giải':'Ẩn lời giải'
  },'primary')
  if(a?.formula||a?.premises||a?.given)button('buttons','Sửa dữ kiện ↗',()=>{
    if(a.formula)setup(0,a.formula)
    else if(a.given)setup(3,a.given+' '+a.goal)
    else if(a.modern!==undefined)setup(2,[...a.premises,a.goal].join(' '))
    else setup(1,[a.goal,...a.premises].join('\n'))
    location.hash='lab';$('lab').scrollIntoView()
  })
}
choose(false)
$('read').onclick=()=>{$('full').innerHTML=md(manual);$('reader').showModal()}
$('close').onclick=()=>$('reader').close()
function convert(src){
  const target=src==='vi'?'cv':'vi',v=$(src).value
  const result=src==='vi'?CVNSS.encode(v):CVNSS.decode(v)
  $(target).value=result
  const back=src==='vi'?CVNSS.decode(result):CVNSS.encode(result)
  $('status').textContent=!v?'':back!==v?'Chú ý, chuyển ngược khác bản gốc. Hãy giữ văn bản nguồn.':v===result?'Văn bản giữ nguyên. Có thể có từ chưa được hỗ trợ.':'Đã chuyển đổi · '+[...v].length+' ký tự nguồn'
}
for(const id of ['vi','cv'])$(id).oninput=()=>convert(id)
convert('vi')
$('clear').onclick=()=>{$('vi').value='';convert('vi');$('vi').focus()}
for(const b of document.querySelectorAll('[data-copy]'))b.onclick=async()=>{
  const e=$(b.dataset.copy)
  try{await navigator.clipboard.writeText(e.value);$('status').textContent='Đã sao chép.'}
  catch{e.select();$('status').textContent='Đã chọn văn bản. Dùng lệnh Sao chép trên thiết bị.'}
}
document.querySelector('.credit').textContent=document.querySelector('footer .credit').textContent
