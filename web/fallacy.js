;(()=>{
const {catalog,automatic,analyze}=req('./fallacy')
const examples=['','Nếu trời mưa thì đường ướt. Đường ướt. Vậy trời mưa.\n\nHàng triệu người ủng hộ đề xuất này, vì vậy đề xuất này chắc chắn đúng.\n\nÔng ấy là kẻ ngu dốt, nên lập luận của ông ấy sai.',
  'Nếu tôi ở Sài Gòn thì tôi ở Việt Nam. Tôi không ở Sài Gòn. Vậy tôi không ở Việt Nam.',
  'Mọi con mèo đều là động vật. Mọi con chó đều là động vật. Vậy mọi con chó đều là con mèo.',
  'Nếu trời mưa thì đường ướt. Trời mưa. Vậy đường ướt.']
const field=$('argument'),view=$('findings'),source=$('annotated')
$('coverage').textContent='Có '+automatic.length+' dạng được dò bằng mẫu câu hoặc cấu trúc logic. '+(50-automatic.length)+' dạng còn lại có hướng dẫn tự đối chiếu. Một mẫu chỉ bao phủ một số cách diễn đạt.'
function dictionary(){
  let group='',html=''
  const key=plain($('filterRule').value.trim())
  for(const r of catalog){
    if(key&&!(/^\d+$/.test(key)?Number(key)===r.id:plain(r.name+' '+r.why+' '+r.group).includes(key)))continue
    if(r.group!==group){group=r.group;html+='<h3>'+esc(group)+'</h3>'}
    html+='<p><strong>'+r.id+'. '+esc(r.name)+'</strong> · <small>'+(automatic.includes(r.id)?'Có mẫu dò':'Tự đối chiếu')+'</small><br>'+esc(r.why)+'</p>'
  }
  $('dictionary').innerHTML=html||'Không có mục phù hợp.'
}
dictionary();$('filterRule').oninput=dictionary
function invalidate(){
  view.replaceChildren();source.replaceChildren();$('jump').hidden=true
  $('length').textContent=field.value.length.toLocaleString('vi-VN')+' / 100.000 ký tự'
  $('summary').textContent=field.value.trim()?'Nhấn Phân tích lập luận để kiểm tra nội dung hiện tại.':'Nhập văn bản hoặc chọn ví dụ để bắt đầu.'
  $('report').hidden=true;$('report').onclick=null
}
function explain(f){
  const rule=catalog[f.id-1],formal=!!f.premises
  const label=f.valid?'Hợp lệ theo mô hình':formal?'Có phản mô hình':f.kind==='cue'?'Cần kiểm tra bước nối':'Cần xem ngữ cảnh'
  const title=rule?rule.name:'Suy luận hợp lệ'
  const pos='Câu '+f.first+(f.first===f.last?'':'–'+f.last)
  let body='<summary>'+esc(title)+'<small>'+pos+' · '+label+(rule?' · #'+rule.id:'')+'</small></summary><blockquote>'+esc(f.quote)+'</blockquote>'
  if(f.reported)body+='<p><b>Có thể là lời dẫn hoặc ví dụ.</b> Hãy xác định ai đang nêu quan điểm này.</p>'
  if(formal){
    const map=Object.entries(f.mapping).map(([k,v])=>k+' = '+v).join('\n')
    const sequent=f.premises.join(', ')+' ⊢ '+f.goal
    body+='<strong>Cú pháp suy luận</strong><pre>'+esc(map+'\n\n'+sequent.replaceAll('->','→').replaceAll('!','¬'))+'</pre>'
    if(f.kind==='category')body+='<p>SaM nghĩa là mọi S thuộc M. Phản mô hình gồm một cá thể thuộc S và M, một cá thể khác thuộc P và M. Không cá thể nào thuộc cả S và P.</p>'
    else if(f.counter){
      const values=Object.entries(f.counter).map(([k,v])=>k+' = '+(v?'đúng':'sai')).join(', ')
      body+='<p><b>Phản ví dụ.</b> Với '+esc(values)+', các tiền đề đều đúng nhưng kết luận sai. Kết luận có thể đúng vì lý do khác.</p>'
    }else body+='<p>Không có phép gán làm các tiền đề đúng và kết luận sai. Vẫn cần xác minh các tiền đề.</p>'
  }else{
    body+='<p><b>Dấu hiệu</b> · '+esc(f.signal)+'</p>'
    if(f.reason)body+='<pre>'+esc('R = '+f.reason+'\nK = '+f.claim+'\n\nR ⇏ K ?')+'</pre><p>Để suy ra K, cần giải thích vì sao '+esc(f.basis||'lý do này')+' đủ làm căn cứ cho kết luận.</p>'
  }
  if(rule)body+='<p><b>Điểm cần xem lại.</b> '+esc(rule.why)+'</p>'
  return body
}
function scan(){
  invalidate()
  const text=field.value
  if(!text.trim())return field.focus()
  let result
  try{result=analyze(text)}catch(e){$('summary').textContent=e.message;return}
  const a=result.findings,bad=a.filter(f=>f.premises&&!f.valid).length,good=a.filter(f=>f.valid).length
  $('summary').textContent=result.sentences+' câu hoặc vế · '+(a.length?bad+' phản mô hình · '+(a.length-bad-good)+' dấu hiệu cần xem · '+good+' suy luận hợp lệ.':'Chưa nhận ra mẫu phù hợp. Điều này không bảo đảm đoạn văn hợp logic. Hãy thử viết rõ tiền đề và kết luận thành các câu riêng.')
  $('jump').hidden=false;$('jump').textContent=a.length?'Xem kết quả ('+a.length+') ↓':'Xem nhận xét ↓'
  if(!a.length)return
  const cards=[],marks=[],lines=[]
  let end=0
  a.forEach((f,i)=>{
    const card=document.createElement('details')
    card.innerHTML=explain(f);card.open=i===0
    if(f.valid)card.className='good'
    lines.push([...card.children].map(e=>e.innerText||e.textContent).join('\n'))
    if(f.premises){
      const btn=document.createElement('button')
      btn.textContent='Kiểm tra trong mô phỏng ↗'
      btn.onclick=()=>{
        if(f.kind==='category')setup(2,[...f.premises,f.goal].join(' '))
        else setup(1,[f.goal,...f.premises].join('\n'))
        location.hash='lab';$('lab').scrollIntoView()
      }
      card.append(btn)
    }
    const locate=document.createElement('button');locate.textContent='Xem vị trí';locate.className='link'
    locate.onclick=()=>{marks[i].scrollIntoView({block:'center'});marks[i].focus({preventScroll:true})}
    card.append(document.createTextNode(' '),locate)
    cards.push(card);view.append(card)
    if(f.start>=end){
      source.append(document.createTextNode(text.slice(end,f.start)))
      const mark=document.createElement('mark')
      mark.textContent=f.quote;mark.tabIndex=0;mark.setAttribute('role','button')
      if(f.valid)mark.className='good'
      mark.onclick=()=>{
        const hits=cards.filter((c,n)=>marks[n]===mark)
        hits.forEach(c=>c.open=true)
        hits[0].scrollIntoView({block:'center'});hits[0].querySelector('summary').focus({preventScroll:true})
      }
      mark.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();mark.click()}}
      source.append(mark);marks.push(mark);end=f.end
    }else{
      const last=marks.at(-1)
      if(f.end>end){last.textContent+=text.slice(end,f.end);end=f.end}
      marks.push(last)
    }
    card.ontoggle=()=>{if(card.open){for(const m of source.querySelectorAll('.chosen'))m.classList.remove('chosen');marks[i].classList.add('chosen')}}
  })
  source.append(document.createTextNode(text.slice(end)))
  $('report').hidden=false
  $('report').onclick=()=>{
    const link=document.createElement('a')
    const url=URL.createObjectURL(new Blob(['\uFEFFSynlog · Phân tích lập luận\n\n',text,'\n\n',$('summary').textContent,'\n\n',lines.join('\n\n'),' \n\nCần đối chiếu ngữ cảnh và cách ký hiệu hóa.'],{type:'text/plain;charset=utf-8'}))
    link.href=url;link.download='Synlog-phan-tich.txt';link.click();setTimeout(()=>URL.revokeObjectURL(url),2000)
  }
}
field.oninput=()=>{$('sample').value='';invalidate()}
field.onkeydown=e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();scan()}}
$('jump').onclick=()=>$('summary').parentElement.scrollIntoView({block:'start'})
$('scan').onclick=scan
$('sample').onchange=()=>{if($('sample').value){field.value=examples[$('sample').value];scan()}}
$('erase').onclick=()=>{field.value='';field.oninput();field.focus()}
invalidate()
})()
