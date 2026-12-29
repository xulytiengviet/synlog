'use strict'
const {test}=require('node:test')
const assert=require('node:assert/strict')
const {analyze,catalog,automatic}=require('./fallacy')
const scan=text=>analyze(text).findings
const ids=text=>scan(text).map(x=>x.id)
test('taxonomy and boundaries',()=>{
  assert.equal(catalog.length,50)
  assert.equal(new Set(catalog.map(c=>c.group)).size,9)
  assert.ok(automatic.every(i=>catalog[i-1].id===i))
  assert.deepEqual(ids(''),[])
  assert.throws(()=>scan('a'.repeat(100001)))
})
test('affirming the consequent, denying the antecedent and converse',()=>{
  const a=scan('Nếu trời mưa thì đường ướt. Đường ướt. Vậy trời mưa.')[0]
  assert.equal(a.id,9)
  assert.deepEqual(a.counter,{p:false,q:true})
  assert.deepEqual(ids('Nếu tôi ở Sài Gòn thì tôi đang ở Việt Nam. Tôi hiện không ở Sài Gòn, do đó, tôi không ở Việt Nam.'),[38])
  assert.deepEqual(ids('Nếu p thì q, vậy nếu q thì p.'),[21])
  assert.deepEqual(ids('Nếu A thì B, B, vậy A.'),[9])
})
test('valid inference, incomplete context and unrelated text',()=>{
  assert.deepEqual(ids('Nếu A thì B. A. Vậy B.'),[0])
  assert.deepEqual(ids('Nếu A thì B. Không phải B. Vậy không phải A.'),[0])
  assert.deepEqual(ids('Nếu A thì B. B.'),[])
  assert.deepEqual(ids('Nếu A thì B.\n\nB. Vậy A.'),[])
  assert.deepEqual(ids('Đa số người tham gia ủng hộ ý kiến. Điều này chưa đủ để kết luận.'),[])
  assert.deepEqual(ids('Nhiều người cho rằng đây là công kích cá nhân.'),[])
})
test('undistributed middle',()=>{
  const a=scan('Mọi mèo đều là thú. Mọi chó đều là thú. Vậy mọi chó đều là mèo.')[0]
  assert.equal(a.id,41)
  assert.deepEqual(a.counter,['SM','MP'])
})
test('original offsets survive Unicode, quotations and paragraphs',()=>{
  const t='Xin chào!\n“Ông ấy ngu dốt, nên lập luận này sai.”\n\nĐa số người dân ủng hộ, vậy nhận định đó đúng.'.normalize('NFD')
  assert.deepEqual(ids(t),[1,11])
  for(const f of scan(t))assert.equal(t.slice(f.start,f.end),f.quote)
  assert.ok(scan(t)[0].reported)
})
test('contextual signals do not manufacture countermodels',()=>{
  for(const [s,id] of [
    ['Chưa ai chứng minh điều này sai. Do đó nó đúng.',13],
    ['Tôi gặp hai người bất lịch sự nên tất cả người ở đó đều bất lịch sự.',17],
    ['Sau khi đổi logo doanh thu tăng, nên logo gây ra tăng trưởng.',26],
    ['Anh đã ngừng gian lận chưa?',39],
    ['Sản phẩm có nguồn gốc tự nhiên nên chắc chắn an toàn.',48],
    ['Đa số người dân ủng hộ, vậy lời ông ấy ắt phải đúng.',11]
  ]){
    const a=scan(s).find(x=>x.id===id)
    assert.ok(a,s)
    assert.equal(a.counter,undefined)
  }
})
test('patterns with contextual safeguards',()=>{
  assert.deepEqual(ids('Nếu P thì Q. Vì Q nên P.'),[9])
  assert.deepEqual(ids('Chỉ người vô lương tâm mới phản đối kế hoạch.'),[10])
  assert.deepEqual(ids('Mỗi linh kiện đều nhẹ nên cả máy nhẹ.'),[35])
  assert.deepEqual(ids('Đó là trường hợp đặc biệt nên ai cũng được làm.'),[23])
  assert.deepEqual(ids('Bạn đề xuất giảm kinh phí tức là muốn xóa bỏ dự án.'),[25])
  assert.deepEqual(ids('Nói đi nói lại như vậy nên chắc chắn là đúng.'),[47])
})
