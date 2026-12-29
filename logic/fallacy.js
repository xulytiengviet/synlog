'use strict'
const {resolve,syllogism}=require('./kernel')
const groups=['Thay đổi chủ đề','Cảm tính và đám đông','Lạc hướng vấn đề','Quy nạp sai','Nguyên nhân giả','Nhập nhằng','Sai phạm trù','Phi logic và tam đoạn luận','Các nhầm lẫn khác']
const catalog=[
['Công kích cá nhân','Đặc điểm của người nói có bác bỏ được nội dung họ nói không? Hãy chỉ ra sai sót trong dữ kiện hoặc phép suy.'],
['Viện uy tín','Chức danh chưa bảo đảm kết luận. Kiểm tra chuyên môn đúng lĩnh vực và cơ sở của nhận định.'],
['Uy tín nặc danh','Nguồn không xác định khiến người đọc khó kiểm chứng. Hãy yêu cầu tên nghiên cứu và phương pháp.'],
['Viện tác phong','Vẻ tự tin hay lúng túng không quyết định chân trị của lời nói.'],
['Đánh lạc hướng','Câu chuyện mới có trả lời trực tiếp vấn đề ban đầu không?'],
['Đảo gánh nặng chứng minh','Người đưa ra khẳng định cần nêu căn cứ, trừ khi đã thống nhất một quy tắc chứng minh khác.'],
['Viện đe dọa','Sợ hậu quả có thể khiến người nghe đồng ý nhưng không làm luận điểm đúng.'],
['Viện lòng thương','Sự cảm thông có liên quan đến quyết định nhân đạo, nhưng có chứng minh sự kiện được nêu không?'],
['Khẳng định hậu kiện','Từ P → Q và Q chưa suy ra P. Tìm một nguyên nhân khác của Q hoặc chứng minh Q → P.'],
['Gán nhãn cảm tính','Bỏ các từ khen chê và xem còn căn cứ độc lập nào cho kết luận.'],
['Viện số đông','Số người tán thành phản ánh mức độ phổ biến. Cần bằng chứng độc lập về tính đúng của phát biểu.'],
['Lưỡng phân giả','Hai lựa chọn có bao quát mọi khả năng không? Thử thêm một lựa chọn thứ ba.'],
['Viện sự thiếu bằng chứng','Chưa chứng minh được một mệnh đề không tự động chứng minh phủ định của nó. Kiểm tra khả năng phát hiện nếu nó có thật.'],
['Dốc trượt','Kiểm tra từng mắt xích của chuỗi hậu quả và khả năng can thiệp.'],
['Mệnh đề rời rạc','Tìm tiền đề nối các ý đang được đặt cạnh nhau.'],
['Cụ thể hóa quá mức','Một khái niệm trừu tượng có đang bị coi như một vật cụ thể không?'],
['Khái quát vội vàng','Một vài quan sát chưa đại diện cho cả nhóm. Xác định cách chọn mẫu và thu hẹp kết luận.'],
['Áp quy tắc sai chỗ','Kiểm tra điều kiện áp dụng quy tắc cho cá nhân này.'],
['Kéo dài tương đồng','Hai trường hợp có giống nhau ở đặc điểm quyết định kết quả không?'],
['Lập luận vòng tròn','Thử chứng minh tiền đề mà không giả định chính kết luận.'],
['Đảo điều kiện','P đủ cho Q chưa có nghĩa P cần cho Q. Hãy chứng minh riêng chiều đảo.'],
['Bỏ qua ngoại lệ','Xét liệu tình huống đặc biệt có nằm ngoài phạm vi của luật chung.'],
['Suy rộng từ ngoại lệ','Một miễn trừ cụ thể chưa tạo thành quy tắc phổ quát.'],
['Kết luận lạc đề','So sánh câu hỏi cần giải quyết với điều đã được chứng minh.'],
['Người rơm','Đối chiếu nguyên văn quan điểm của đối phương với phiên bản bị bác bỏ.'],
['Sau đó nên do đó','Thứ tự thời gian chưa đủ xác lập nhân quả. Cần kiểm tra xu hướng trước đó và nhóm so sánh.'],
['Liên hệ do nguyên nhân chung','X và Y có thể cùng thay đổi vì một yếu tố Z. Hãy kiểm soát yếu tố này.'],
['Phóng đại tác động','Đo kích thước ảnh hưởng thực tế trước khi đánh giá tầm quan trọng.'],
['Đảo chiều nhân quả','Có thể Y tác động ngược lên X không? Kiểm tra thứ tự và cơ chế.'],
['Quy về một nguyên nhân','Muốn kết luận nguyên nhân duy nhất, phải loại trừ các nguyên nhân cạnh tranh.'],
['Gán nguyên nhân thiếu căn cứ','Xác định cơ chế tác động và dữ kiện loại trừ giải thích khác.'],
['Đánh tráo nghĩa','Thay từ đa nghĩa bằng định nghĩa chính xác ở từng lần xuất hiện.'],
['Cấu trúc câu đa nghĩa','Thử hai cách ngắt câu và xác định chủ thể của mỗi hành động.'],
['Thay đổi trọng âm','Xem lại câu đầy đủ và vị trí nhấn giọng trong bản gốc.'],
['Từ bộ phận suy ra toàn thể','Thuộc tính từng bộ phận có được bảo toàn khi kết hợp không?'],
['Giải thích tùy tiện','Lời giải thích bổ sung có dự đoán điều gì có thể kiểm tra độc lập không?'],
['Kết luận không theo tiền đề','Tìm tình huống tiền đề đúng nhưng kết luận sai.'],
['Phủ định tiền kiện','Từ P → Q và ¬P chưa suy ra ¬Q. Có thể Q vẫn đúng nhờ điều kiện khác.'],
['Câu hỏi chứa giả định','Tách giả định chưa được xác nhận khỏi câu hỏi trước khi trả lời.'],
['Bốn thuật ngữ','Kiểm tra hai tiền đề có dùng chung một trung từ, cùng một nghĩa không.'],
['Trung từ không chu diên','Hai lớp cùng nằm trong lớp thứ ba vẫn có thể tách rời nhau.'],
['Dẫn chứng giai thoại','Kinh nghiệm cá nhân có thể gợi giả thuyết. Cần thêm dữ liệu có hệ thống.'],
['Viện truyền thống','Tuổi đời của tập quán không tự xác nhận nó đúng.'],
['Viện cái mới','Mới hơn chưa bảo đảm tốt hơn. So sánh bằng cùng một tiêu chí.'],
['Viện sự giàu có','Tài sản của người nói liên quan thế nào tới nhận định?'],
['Viện sự nghèo khó','Hoàn cảnh thiếu thốn không bảo đảm phát biểu luôn đúng.'],
['Lặp lại để thuyết phục','Nhắc lại một phát biểu không tạo thêm bằng chứng độc lập.'],
['Viện tự nhiên','Nguồn gốc tự nhiên không tự quyết định tính tốt, đúng hay an toàn.'],
['Anh cũng vậy','Người phê bình có thể mắc lỗi tương tự mà lời phê bình vẫn đúng.'],
['Lạm dụng thống kê','Kiểm tra mẫu số, cách lấy mẫu và chênh lệch tuyệt đối trước khi suy rộng tỷ lệ.']
].map(([name,why],i)=>({id:i+1,name,why,group:groups[[6,11,16,25,31,34,36,41,50].findIndex(n=>n>i)]}))
const cues=[
[1,/ngu dốt|ngu ngốc|dốt nát|kẻ ngu|thất học|vô học|đồ ngu|đạo đức giả|óc chó|đần độn|chưa học hết|học hành gì|không có bằng cấp|chỉ là (?:một )?(?:thằng|đứa|sinh viên|kẻ)/,'khuyết điểm của người phát biểu'],
[3,/người ta đồn|nghe đồn|chuyên gia giấu tên|nhiều chuyên gia (?:nói|cho rằng|khẳng định)|nguồn tin ẩn danh/,'lời kể chưa rõ nguồn'],
[2,/giáo sư|tiến sĩ|người nổi tiếng|chuyên gia hàng đầu|nhà bác học/,'uy tín của nguồn'],
[4,/nói (?:ấp úng|rất tự tin|lắp bắp)|trông (?:rất )?đáng tin/,'phong thái'],
[8,/đáng thương|tội nghiệp|hoàn cảnh đáng thương/,'lòng thương'],
[13,/(?:không ai|chưa ai|không thể|chưa thể|chưa|không) (?:có thể |đã )?(?:chứng minh|bác bỏ|tìm thấy bằng chứng|đưa ra bằng chứng|có bằng chứng)/,'thiếu chứng cứ cho chiều ngược lại'],
[11,/đa số|số đông|ai (?:cũng|chẳng)|mọi người (?:đều|cùng)|hàng triệu người|rất nhiều người|cả làng|cả thế giới|phần lớn (?:mọi )?người|\d+\s*%.{0,36}(?:đồng ý|ủng hộ)/,'sự đồng thuận'],
[17,/một vài|một (?:vụ|lần|trường hợp|người)|vài người|(?:hai|ba|\d+) (?:người|lần|trường hợp)|một tay |tôi (?:gặp|thấy|biết|quen)/,'mẫu quan sát hẹp',/tất cả|^các |mọi |ai cũng|đều |luôn luôn|cả (?:nhóm|lớp|nước)|toàn bộ/],
[42,/bạn tôi|ông tôi|bà tôi|người quen|hàng xóm tôi|chính tôi từng/,'trải nghiệm cá nhân'],
[26,/sau khi|kể từ khi|ngay sau|từ khi|vừa .{1,60} thì/,'trật tự trước và sau',/do |làm |gây |khiến|nhờ |nguyên nhân|tại |đem lại|để khỏi/],
[27,/tương quan|cùng tăng|cùng giảm|đi đôi với/,'sự đồng biến',/gây |khiến|nguyên nhân|dẫn đến/],
[43,/từ xưa|bao đời nay|truyền thống lâu đời|xưa nay/,'tuổi đời của tập quán'],
[44,/mới nhất|mới hơn|vừa ra mắt/,'tính mới'],
[45,/giàu có|tỷ phú|tỉ phú|giàu nhất/,'tài sản'],
[46,/nghèo khó|nghèo khổ|rất nghèo/,'hoàn cảnh kinh tế'],
[48,/thiên nhiên|tự nhiên|thảo mộc/,'nguồn gốc tự nhiên',/an toàn|vô hại|tốt|đúng/],
[49,/(?:anh|chị|bạn|ông|mày|họ) cũng (?:từng |đã )?(?:làm|sai|vi phạm|như vậy|thế)/,'lỗi tương tự của người khác'],
[50,/\d+ (?:người )?(?:trong|trên) (?:số )?\d+|khảo sát.{0,30}\d+ người/,'mẫu thống kê',/cộng đồng|cả nước|dân số|toàn bộ|tất cả/]
]
const patterns=[
[10,/(?:chỉ (?:có )?(?:kẻ|người)|ai mà).{0,45}(?:vô đạo đức|vô lương tâm|phản quốc|vô nhân tính).{0,32}(?:mới|lại) (?:ủng hộ|phản đối|đồng ý|tin)/],
[23,/(?:ngoại lệ|trường hợp đặc biệt).{0,75}(?:do đó|nên|vậy).{0,40}(?:ai cũng|tất cả|mọi người đều)/],
[25,/(?:anh|chị|bạn|ông) (?:chỉ )?(?:đề xuất|muốn|nói).{1,80}(?:tức là|nghĩa là|hóa ra).{0,35}(?:muốn |đòi )?(?:xóa bỏ|cấm hết|loại bỏ tất cả|phá hủy|hủy bỏ toàn bộ)/],
[35,/(?:từng|mỗi|mọi) (?:bộ phận|thành viên|linh kiện|cầu thủ).{1,70}(?:nên|vậy|do đó).{0,16}(?:cả|toàn bộ|chiếc|đội)/],
[47,/(?:nhắc đi nhắc lại|nói đi nói lại|lặp đi lặp lại).{0,70}(?:ắt|phải|chắc chắn|nên|vậy).{0,25}(?:đúng|thật)/],
[5,/nhưng còn .{2,90} thì sao/],[6,/(?:anh|bạn|chị|ông|ai) (?:phải|hãy|thử|có thể) chứng minh.{0,100}(?:tôi sai|nó sai|điều đó sai|không tồn tại)/],
[7,/(?:không (?:chịu )?(?:đồng ý|chấp nhận|tin|ủng hộ)|phản đối).{0,70}(?:đuổi việc|sa thải|ăn đòn|trừng phạt|bị phạt)/],
[12,/chỉ có (?:hai|2) (?:lựa chọn|khả năng|con đường)|hoặc (?:là )?.{1,90}(?:hoặc|hay) (?:là )?.{0,70}(?:kẻ thù|chống|phản bội|không còn|chỉ có)|không (?:ủng hộ|đứng về).{0,65}thì.{0,40}(?:chống|kẻ thù|phản bội)/],
[14,/nếu .{1,90}(?:sẽ|ắt).{1,90}(?:rồi|kéo theo).{1,70}(?:sẽ|sụp đổ|thảm họa)/],
[30,/nguyên nhân duy nhất|chỉ có một nguyên nhân|hoàn toàn (?:là )?do/],
[39,/(?:đã |còn )?(?:ngừng|thôi|chấm dứt|ngưng) (?:việc )?(?:nói dối|gian lận|ăn cắp|đánh |lừa |tham nhũng).{0,65}chưa/],
[49,/(?:anh|chị|bạn|ông|mày) cũng .{1,55}(?:lừa dối vậy|thì có quyền gì|sao lại trách|mà còn|vậy mà)/]
]
const norm=s=>s.normalize('NFC').toLowerCase().replace(/[“”"‘’]/g,'').replace(/\s+/g,' ').trim().replace(/[,.;!?…:]+$/,'').trim()
const join=/^(?:(?:vì thế|do đó|vì vậy|thế nên|thế thì|vậy nên|bởi vậy|cho nên|suy ra|vậy|nên|kết luận|thành ra|chứng tỏ|do vậy|tức là)(?: rằng| là)?)[,: ]+/u
const split=/[,\s]+(?=(?:do đó|vì thế|vì vậy|thế nên|vậy nên|cho nên|bởi vậy|vậy|nên|suy ra|chứng tỏ|do vậy|thành ra)[,:\s])/u
function simple(s){return norm(s).replace(/^(?:nhưng |mà |thực tế |ta có |ta thấy )/,'').replace(/(?<!\p{L})(?:chắc chắn|ắt hẳn|ắt phải|hiện đang|hiện nay|hiện|đang|đã|sẽ|cũng|đều) /gu,'').trim()}
function neg(s){return simple(s).replace(/^(?:không phải(?: là| rằng)?|phủ định) /,'').replace(/(^| )không (?:phải )?/,'$1').replace(/^[!¬]\s*/,'').trim()}
function literal(s,p,q){
  const v=simple(s)
  if(v===p)return 'p'
  if(v===q)return 'q'
  if(neg(v)!==v&&neg(v)===p)return '!p'
  if(neg(v)!==v&&neg(v)===q)return '!q'
}
function conditional(text){
  const normalized=norm(text.replace(/\n/g,';')).replace(/^.*?(?:ví dụ|chẳng hạn(?: như)?|trong câu|phát biểu)\s*:?\s*(?=nếu )/,'')
    .replace(/^(nếu [^,;.]+? thì [^,;.]+), (không phải .+?) thì (không phải .+)$/, '$1. $2. vậy $3')
    .replace(/^(nếu [^,;.]+? thì [^,;.]+), (?!do đó|vậy|nên |cho nên|suy ra)([^,;.]+), /,'$1. $2. ')
  const parts=normalized.split(/[.;\n]+|,\s*(?=(?:vậy|suy ra|do đó|cho nên|vì vậy)[, ])/).map(s=>s.trim()).filter(Boolean)
  if(parts.length===2&&parts[1].search(split)>0&&!join.test(parts[1])){
    const cut=parts[1].search(split),s=parts.pop()
    parts.push(s.slice(0,cut),s.slice(cut).replace(/^[, ]+/,''))
  }
  const m=parts[0]?.match(/^nếu (.+?)[, ]+thì (.+)$/)||parts[0]?.match(/^(.+?)\s*(?:→|->|⊃)\s*(.+)$/)
  if(!m)return
  const [p,q]=m.slice(1).map(simple)
  if(!p||!q||p===q||neg(p)===q||neg(q)===p)return
  let id,premises=['p -> q'],goal
  if(parts.length===2){
    const rev=parts[1].replace(join,'').match(/^nếu (.+?)[, ]+thì (.+)$/)
    if(!rev||simple(rev[1])!==q||simple(rev[2])!==p)return
    id=21;goal='q -> p'
  }else if(parts.length===3){
    const b=literal(parts[1].replace(/^(?:vì|do) /,''),p,q),c=literal(parts[2].replace(join,''),p,q)
    if(!b||!c)return
    premises.push(b);goal=c
    id=b==='q'&&c==='p'?9:b==='!p'&&c==='!q'?38:37
  }else return
  const r=resolve(premises,goal)
  if(r.inconsistent)return
  return {id:r.valid?0:id,kind:'formal',premises,goal,mapping:{p:m[1],q:m[2]},counter:r.counter,valid:r.valid}
}
function categorical(text){
  const xs=norm(text.replace(/\n/g,';')).replace(/^.*?(?:chẳng hạn như trong câu|ví dụ)\s*:?\s*(?=tất cả |mọi )/,'').replace(/, do đó, /g,'. ').split(/[.;\n]+|,\s*(?:và |do đó |vậy |nên )/).map(x=>x.trim()).filter(Boolean)
  if(xs.length!==3)return
  const t=xs.map(x=>x.replace(join,'').match(/^(?:tất cả|mọi) (.+?) (?:đều |cũng )?là (.+)$/))
  if(!t.every(Boolean))return
  const [[,s,m],[,p,m2],[,x,y]]=t
  if(m!==m2||s===p||!((x===s&&y===p)||(x===p&&y===s)))return
  const r=syllogism('SaM','PaM','SaP')
  return {id:41,kind:'category',premises:['SaM','PaM'],goal:'SaP',mapping:{S:x,P:y,M:m},counter:r.counter}
}
function analyze(text){
  if(typeof text!=='string'||text.length>100000)throw Error('Vui lòng chia văn bản thành các đoạn dưới 100.000 ký tự.')
  const sentences=[]
  for(const m of text.matchAll(/[^.!?;\n。！？]+[.!?;。！？]*/gu)){
    const value=m[0].trim()
    if(value)sentences.push({start:m.index+m[0].indexOf(value),end:m.index+m[0].trimEnd().length,value})
  }
  const findings=[],seen=new Set()
  function put(i,j,data){
    const start=sentences[i].start,end=sentences[j].end
    if(seen.has(data.id+'-'+end))return
    seen.add(data.id+'-'+end)
    const quote=text.slice(start,end)
    findings.push({...data,start,end,quote,first:i+1,last:j+1,reported:/[“”"«»]|ví dụ|ngụy biện|nguỵ biện|chẳng hạn|có người nói/iu.test(quote)})
  }
  for(let j=0;j<sentences.length;j++){
    const current=norm(sentences[j].value)
    if(!current)continue
    let matched=false
    for(let i=Math.max(0,j-2);i<=j;i++){
      const span=text.slice(sentences[i].start,sentences[j].end)
      if(span.length>1200||/\n\s*\n/.test(span))continue
      const f=conditional(span)||categorical(span)
      if(f){put(i,j,f);matched=true;break}
    }
    if(matched)continue
    const previous=j&& !/\n\s*\n/.test(text.slice(sentences[j-1].end,sentences[j].start))?norm(sentences[j-1].value):''
    let from=j,reason='',claim=''
    if(previous&&join.test(current)){
      from--;reason=previous;claim=current.replace(join,'')
    }else{
      const cut=current.search(split)
      const because=current.match(/^(.{2,300}?) (?:bởi vì|vì|bởi) (.+)$/)
      if(cut>0){reason=current.slice(0,cut);claim=current.slice(cut).trim().replace(/^,\s*/,'').replace(join,'')}
      else if(because){claim=because[1];reason=because[2]}
      else if(previous&&/^(?:điều đó|điều này) (?:chứng tỏ|chứng minh)/.test(current)){
        from--;reason=previous;claim=current.replace(/^điều (?:đó|này) (?:chứng tỏ|chứng minh)(?: rằng)? /,'')
      }
    }
    reason=reason.replace(/^(?:bởi vì|vì|do) /,'').replace(/,$/,'')
    if(reason&&claim&&!/chưa đủ|không (?:có nghĩa|thể (?:suy|kết luận|khẳng định)|chứng minh|nhất thiết)|cần (?:xem|kiểm|thêm)|chưa thể/.test(claim)){
      if(reason===claim)put(from,j,{id:20,kind:'cue',reason,claim,signal:reason})
      for(const [id,pattern,basis,required] of cues){
        const signal=reason.match(pattern)?.[0]
        if(!signal||(required&&!required.test(claim)))continue
        if([1,2,3,4,8,11,13,43,44,45,46,49].includes(id)&&!/đúng|sai|thật|giả|tốt|tin |phải |vô lý|có lý|tồn tại|chắc chắn|ắt |bác bỏ|không đáng|vô giá trị|không cần|không thể|không được|chính xác|hợp lý|vô tội|bỏ qua|an toàn/.test(claim))continue
        if(id===11&&/đa số|phổ biến|được yêu thích|nhiều người/.test(claim))continue
        put(from,j,{id,kind:'cue',reason,claim,signal,basis})
      }
    }
    for(const [id,pattern] of patterns){
      const signal=current.match(pattern)?.[0]
      if(signal)put(j,j,{id,kind:'context',signal})
    }
  }
  findings.sort((a,b)=>a.start-b.start||a.end-b.end)
  return {sentences:sentences.length,findings}
}
module.exports={analyze,catalog,automatic:[...new Set([...cues,...patterns].map(r=>r[0]).concat([9,20,21,37,38,41]))]}
