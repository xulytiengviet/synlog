'use strict'
const {syllogism,restore}=require('./kernel')
const semantic=[
['Bình là hằng cá thể. Nhà báo là vị từ một ngôi.','Bao(binh)'],
['Mai là hằng, nhà báo là vị từ, không là phủ định.','¬Bao(mai)'],
['Mai là hằng, bà ngoại là hàm một ngôi, nhà giáo là vị từ.','Giao(baNgoai(mai))'],
['Một số là lượng từ tồn tại, người giới hạn miền, sầu riêng là hằng loại, rất thích là quan hệ.','∃x(Nguoi(x) ∧ RatThich(x,sauRieng))'],
['Có là lượng từ tồn tại, mình đồng tham chiếu với x. Phủ định tác động lên mong muốn.','∃x(Nguoi(x) ∧ ¬MuonNoiVe(x,x))'],
['Miền là các loài. Một số là lượng từ tồn tại, gặm nhấm và có ích là hai thuộc tính.','∃x(GamNham(x) ∧ Ich(x))'],
['Có và mọi là hai lượng từ khác phạm vi. Người được yêu là x cố định, người yêu là y.','∃x(Nguoi(x) ∧ ∀y(Nguoi(y) → Yeu(y,x)))'],
['Mai, Hằng là hằng. Cũng thế lặp vị từ sinh viên báo chí. Và là hội.','SVBC(mai) ∧ SVBC(hang)'],
['Mẹ là hàm, bác sĩ là vị từ, nhưng là hội, ở bệnh viện có lượng từ tồn tại ngầm.','BacSi(me(mai)) ∧ ¬∃y(BenhVien(y) ∧ LamTai(me(mai),y))'],
['Nếu…thì là kéo theo. Bắn là quan hệ tác nhân, đích, phương tiện. Quá khứ và tương lai được nhân hóa.','Ban(anh,quaKhu,sungLuc) → Ban(tuongLai,anh,daiBac)'],
['Người ta dùng phổ quát. Phải là tình thái nghĩa vụ, được gộp vào quan hệ ba ngôi để biểu diễn gần đúng trong logic vị từ.','∀x(Nguoi(x) → (PhaiDeChung(x,ngua,truoc) ∧ PhaiDeChung(x,cho,sau) ∧ PhaiDeChung(x,nguoi,tuPhia)))']]
function transform([type,s,p,unique]){
  const a='Mọi '+s+' đều là '+p,e='Không '+s+' nào là '+p,i='Một số '+s+' là '+p
  const ob={A:'Không '+s+' nào thuộc phần bù của nhóm '+p,E:'Mọi '+s+' đều thuộc phần bù của nhóm '+p,I:'Một số '+s+' không thuộc phần bù của nhóm '+p}
  const rev=unique?'Mọi '+p+' đều là '+s:type==='E'?'Không '+p+' nào là '+s:'Một số '+p+' là '+s
  return {type,standard:{A:a,E:e,I:i}[type],obversion:ob[type],conversion:rev,
    note:unique?'Coi hai tên gọi cùng chỉ một đối tượng duy nhất.':type==='A'?'Đảo hạn chế với giả thiết chủ từ có phần tử.':undefined}
}
const judgments=[
['A','nhà khoa học đoạt Nobel','nhà khoa học lớn'],
['I','nhà khoa học','người chơi nhạc rất giỏi'],
['E','người Việt Nam','người thích chiến tranh'],
['A','con cá','động vật sống dưới nước'],
['A','đối tượng đồng nhất với Sao Mộc','hành tinh lớn nhất hệ Mặt Trời',true],
['A','nhà khoa học đoạt Nobel','nhà khoa học lớn'],
['A','người','người có nghĩa vụ sống và làm việc theo pháp luật']]
const cases=[
['PaM','SeM','SeP','P thú, M nuôi con bằng sữa, S đà điểu. Loại trừ theo thuộc tính cần.'],
['PaM','SeM','SeP','P nước mưa, M mặn, S mẫu nước. Hợp lệ về hình thức dù đại tiền đề sai thực tế.'],
['MeP','MaS','SoP','M rắn, S động vật, P có chân. Cần có rắn để lấy nhân chứng.'],
[null,'Không có trung từ chung. “Sinh viên này” chỉ một cá nhân, chưa có dữ kiện người đó là Nam.'],
['MaP','SaM','SaP','M người, P biết làm thuốc, S Hải Thượng Lãn Ông. Đúng nếu từng người có thuộc tính P. Cách đọc tập thể về loài người không cho phép phân phối cho cá nhân.'],
['PaM','SaM','SaP','P đổi mới, M phát triển nhanh, S nước ta. Trung từ không chu diên, khẳng định hậu kiện.'],
['PiM','SeM','SeP','P chim, M biết bay, S đà điểu. Một số chim biết bay vẫn cho phép chim không bay. P bị mở rộng ở kết luận.']]
function check([a,b,c,note]){
  if(!a)return {categorical:false,note:b}
  return {premises:[a,b],goal:c,...syllogism(a,b,c),modern:syllogism(a,b,c,false).valid,note}
}
const tasks={
1:()=>semantic.map(x=>x[0]),2:()=>semantic.map(x=>x[1]),
3:()=>['Định nghĩa vòng quanh. Đường thẳng cần mặt phẳng, còn mặt phẳng lại cần đường thẳng. Hai đường thẳng chỉ cho một điểm khi cắt nhau, hai mặt phẳng chỉ cho một giao tuyến khi phân biệt và cắt nhau. Nên chọn các khái niệm nguyên thủy và nêu tiên đề quan hệ.'],
4:()=>judgments.map(transform),
8:()=>['A đúng kéo theo I đúng nếu có người. E và O sai. Ví dụ tồn tại người có quyền mưu cầu hạnh phúc.','O đúng làm A sai. Không thể khẳng định mọi sinh viên học logic. I và E chưa xác định vì vẫn có thể không ai học.','Không thể dùng cạnh bên để chọn đích danh một người. Cần thêm tiền đề Hồ Chí Minh là người Việt Nam, sau đó đặc biệt hóa và áp dụng modus ponens.'],
9:()=>cases.map(check),
10:()=>[check(['MeP','MiS','SeP','EIE hình III sai. S không chu diên trong MiS nhưng chu diên trong SeP.']),check(['MeP','SiM','SoP','EIO hình I hợp lệ. Nhân chứng thuộc S và M nằm ngoài P.']),'AAA hình III. MaP có M+, P−. MaS có M+, S−. SaP đòi S+ nên không hợp lệ. Có thể kết luận SiP nếu có M.'],
11:()=>['Không hợp lệ. Thống trị là quan hệ hai ngôi, chưa cho tính bắc cầu. Phản mô hình có đúng hai cặp (đàn bà, đàn ông) và (đàn ông, thế giới), thiếu cặp (đàn bà, thế giới).'],
12:()=>['MaP SoP','MiP SoP','PeM SeP','SiM SiP','MiP SaP','SoM SoP','SaM SeP','SiM SeP'].map(pair=>{
  const [given,goal]=pair.split(' ')
  return {given,goal,missing:restore(given,goal),modern:restore(given,goal,false)}
}),
27:()=>['Phương pháp dị biệt (khác biệt) của Mill. So sánh nhóm dùng thuốc với nhóm đối chứng dùng giả dược. Chênh lệch quan sát là 68 điểm phần trăm. Suy luận quy nạp phụ thuộc việc kiểm soát các khác biệt khác giữa hai nhóm.'],
28:()=>['Phép tương tự nhắc rằng chưa cảm nhận không đồng nghĩa không có nguy cơ. Tuy nhiên cảm giác lạnh và khả năng nhìn thấy đá có cơ chế khác nhau nên phép so sánh chưa đủ chứng minh phải mặc áo. Lời đe dọa cuối là viện đến sức mạnh nếu được dùng thay lý lẽ.']}
module.exports=tasks
