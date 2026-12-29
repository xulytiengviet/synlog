# Synlog · Lời giải tham khảo

Theo phần Câu hỏi và bài tập, trang in 171–179, Phạm Đình Nghiệm, *Logic học*, NXB ĐHQG TP.HCM. Hai bản lặp trong PDF được tính một lần. Nội dung do dự án diễn giải và tính toán, chưa được tác giả giáo trình thẩm định.

## Cách đọc

Đ và S là đúng và sai. ! là phủ định, & là hội, | là tuyển bao hàm, -> là kéo theo. Trong phép hợp giải, P1, P2… chỉ tiền đề, ¬G là phủ định kết luận, □ là mệnh đề rỗng. Chỉ giữ các bước dẫn tới □ nên số dòng có thể nhảy.

SaP nghĩa là mọi S là P, SeP là không S nào là P, SiP là một số S là P, SoP là một số S không là P. Dùng quy ước truyền thống các lớp có phần tử, trừ khi ghi khác. Mỗi cụm chữ trong phản mô hình là một cá thể thuộc đúng những lớp liệt kê. Ví dụ SM thuộc S và M, nằm ngoài P.

## Bài tập thực hành

### Bài 1 · Phạm trù ngữ nghĩa

*biên soạn*

**a)** Bình là hằng cá thể. Nhà báo là vị từ một ngôi.

**b)** Mai là hằng, nhà báo là vị từ, không là phủ định.

**c)** Mai là hằng, bà ngoại là hàm một ngôi, nhà giáo là vị từ.

**d)** Một số là lượng từ tồn tại, người giới hạn miền, sầu riêng là hằng loại, rất thích là quan hệ.

**e)** Có là lượng từ tồn tại, mình đồng tham chiếu với x. Phủ định tác động lên mong muốn.

**f)** Miền là các loài. Một số là lượng từ tồn tại, gặm nhấm và có ích là hai thuộc tính.

**g)** Có và mọi là hai lượng từ khác phạm vi. Người được yêu là x cố định, người yêu là y.

**h)** Mai, Hằng là hằng. Cũng thế lặp vị từ sinh viên báo chí. Và là hội.

**i)** Mẹ là hàm, bác sĩ là vị từ, nhưng là hội, ở bệnh viện có lượng từ tồn tại ngầm.

**j)** Nếu…thì là kéo theo. Bắn là quan hệ tác nhân, đích, phương tiện. Quá khứ và tương lai được nhân hóa.

**k)** Người ta dùng phổ quát. Phải là tình thái nghĩa vụ, được gộp vào quan hệ ba ngôi để biểu diễn gần đúng trong logic vị từ.

### Bài 2 · Dịch sang logic vị từ

*biên soạn*

**a)** Bao(binh)

**b)** ¬Bao(mai)

**c)** Giao(baNgoai(mai))

**d)** ∃x(Nguoi(x) ∧ RatThich(x,sauRieng))

**e)** ∃x(Nguoi(x) ∧ ¬MuonNoiVe(x,x))

**f)** ∃x(GamNham(x) ∧ Ich(x))

**g)** ∃x(Nguoi(x) ∧ ∀y(Nguoi(y) → Yeu(y,x)))

**h)** SVBC(mai) ∧ SVBC(hang)

**i)** BacSi(me(mai)) ∧ ¬∃y(BenhVien(y) ∧ LamTai(me(mai),y))

**j)** Ban(anh,quaKhu,sungLuc) → Ban(tuongLai,anh,daiBac)

**k)** ∀x(Nguoi(x) → (PhaiDeChung(x,ngua,truoc) ∧ PhaiDeChung(x,cho,sau) ∧ PhaiDeChung(x,nguoi,tuPhia)))

### Bài 3 · Vòng định nghĩa

*biên soạn*

Định nghĩa vòng quanh. Đường thẳng cần mặt phẳng, còn mặt phẳng lại cần đường thẳng. Hai đường thẳng chỉ cho một điểm khi cắt nhau, hai mặt phẳng chỉ cho một giao tuyến khi phân biệt và cắt nhau. Nên chọn các khái niệm nguyên thủy và nêu tiên đề quan hệ.

### Bài 4 · Đổi chất và đảo

*mô hình và diễn giải*

**a)** **A**. Mọi nhà khoa học đoạt Nobel đều là nhà khoa học lớn. Đổi chất → Không nhà khoa học đoạt Nobel nào thuộc phần bù của nhóm nhà khoa học lớn. Đảo → Một số nhà khoa học lớn là nhà khoa học đoạt Nobel. Đảo hạn chế với giả thiết chủ từ có phần tử.

**b)** **I**. Một số nhà khoa học là người chơi nhạc rất giỏi. Đổi chất → Một số nhà khoa học không thuộc phần bù của nhóm người chơi nhạc rất giỏi. Đảo → Một số người chơi nhạc rất giỏi là nhà khoa học. 

**c)** **E**. Không người Việt Nam nào là người thích chiến tranh. Đổi chất → Mọi người Việt Nam đều thuộc phần bù của nhóm người thích chiến tranh. Đảo → Không người thích chiến tranh nào là người Việt Nam. 

**d)** **A**. Mọi con cá đều là động vật sống dưới nước. Đổi chất → Không con cá nào thuộc phần bù của nhóm động vật sống dưới nước. Đảo → Một số động vật sống dưới nước là con cá. Đảo hạn chế với giả thiết chủ từ có phần tử.

**e)** **A**. Mọi đối tượng đồng nhất với Sao Mộc đều là hành tinh lớn nhất hệ Mặt Trời. Đổi chất → Không đối tượng đồng nhất với Sao Mộc nào thuộc phần bù của nhóm hành tinh lớn nhất hệ Mặt Trời. Đảo → Mọi hành tinh lớn nhất hệ Mặt Trời đều là đối tượng đồng nhất với Sao Mộc. Coi hai tên gọi cùng chỉ một đối tượng duy nhất.

**f)** **A**. Mọi nhà khoa học đoạt Nobel đều là nhà khoa học lớn. Đổi chất → Không nhà khoa học đoạt Nobel nào thuộc phần bù của nhóm nhà khoa học lớn. Đảo → Một số nhà khoa học lớn là nhà khoa học đoạt Nobel. Đảo hạn chế với giả thiết chủ từ có phần tử.

**g)** **A**. Mọi người đều là người có nghĩa vụ sống và làm việc theo pháp luật. Đổi chất → Không người nào thuộc phần bù của nhóm người có nghĩa vụ sống và làm việc theo pháp luật. Đảo → Một số người có nghĩa vụ sống và làm việc theo pháp luật là người. Đảo hạn chế với giả thiết chủ từ có phần tử.

### Bài 5 · Tính chân trị

*tính toán*

Gán p, q đúng và r, s, u sai.

**a)** `p->(q->(r|q))` → **Đ**

**b)** `(p&q)->(!r&!q)` → **S**

**c)** `(p|s)|(q->!r)` → **Đ**

**d)** `!((!q&!s)|(p|r))` → **S**

**e)** `(((p->q)&(!p->!r))|(!q&!r))->s` → **S**

**f)** `((p->q)&(!p->r)&(q|r))->(s|r|q)` → **Đ**

### Bài 6 · Phân loại công thức

*tính toán*

**a)** `(!p->!q)->(q->p)` — **hằng đúng** (4/4 hàng đúng). Hàng đúng p=S, q=S.

**b)** `(p->q)->(!(q&r)->!(r&p))` — **hằng đúng** (8/8 hàng đúng). Hàng đúng p=S, q=S, r=S.

**c)** `(p&((p&!q)->r)&((p&!q)->!r))->q` — **hằng đúng** (8/8 hàng đúng). Hàng đúng p=S, q=S, r=S.

**d)** `(p|(q&r))->((p|q)&(p|r))` — **hằng đúng** (8/8 hàng đúng). Hàng đúng p=S, q=S, r=S.

**e)** `(p&(q|r))->((p|q)&(p|r))` — **hằng đúng** (8/8 hàng đúng). Hàng đúng p=S, q=S, r=S.

**f)** `(p->q)->(!p&(!q|r))` — **phụ thuộc** (5/8 hàng đúng). Hàng sai p=S, q=Đ, r=S. Hàng đúng p=S, q=S, r=S.

**g)** `(q&r)->((q|s)&(!r|s))` — **phụ thuộc** (7/8 hàng đúng). Hàng sai q=Đ, r=Đ, s=S. Hàng đúng q=S, r=S, s=S.

**h)** `(p|(q&r))->!((p|q)&(p&!r))` — **phụ thuộc** (6/8 hàng đúng). Hàng sai p=Đ, q=S, r=S. Hàng đúng p=S, q=S, r=S.

### Bài 7 · Phân loại công thức

*tính toán*

**a)** `((p&q)->(r|s))->((!r&!s)->(!p|!q))` — **hằng đúng** (16/16 hàng đúng). Hàng đúng p=S, q=S, r=S, s=S.

**b)** `((p|q)->(r&s))->((!r|!s)->(!p&!q))` — **hằng đúng** (16/16 hàng đúng). Hàng đúng p=S, q=S, r=S, s=S.

**c)** `((p&q)->(r|s))->((!r|!s)->(!p&!q))` — **phụ thuộc** (8/16 hàng đúng). Hàng sai p=Đ, q=S, r=S, s=S. Hàng đúng p=S, q=S, r=S, s=S.

**d)** `((p|q)->(r&s))->((!r&!s)->(!p|!q))` — **hằng đúng** (16/16 hàng đúng). Hàng đúng p=S, q=S, r=S, s=S.

**e)** `((p|q)->(r&s))->((!r|!s)->(!p&!q))` — **hằng đúng** (16/16 hàng đúng). Hàng đúng p=S, q=S, r=S, s=S.

**f)** `((p&q)->(r|s))->((!r&!s)->(!p|!q))` — **hằng đúng** (16/16 hàng đúng). Hàng đúng p=S, q=S, r=S, s=S.

### Bài 8 · Hình vuông logic

*biên soạn*

**a)** A đúng kéo theo I đúng nếu có người. E và O sai. Ví dụ tồn tại người có quyền mưu cầu hạnh phúc.

**b)** O đúng làm A sai. Không thể khẳng định mọi sinh viên học logic. I và E chưa xác định vì vẫn có thể không ai học.

**c)** Không thể dùng cạnh bên để chọn đích danh một người. Cần thêm tiền đề Hồ Chí Minh là người Việt Nam, sau đó đặc biệt hóa và áp dụng modus ponens.

### Bài 9 · Kiểm tra suy luận

*mô hình và diễn giải*

**a)** `PaM, SeM ⊢ SeP` — **hợp lệ**. P thú, M nuôi con bằng sữa, S đà điểu. Loại trừ theo thuộc tính cần.

**b)** `PaM, SeM ⊢ SeP` — **hợp lệ**. P nước mưa, M mặn, S mẫu nước. Hợp lệ về hình thức dù đại tiền đề sai thực tế.

**c)** `MeP, MaS ⊢ SoP` — **hợp lệ**. M rắn, S động vật, P có chân. Cần có rắn để lấy nhân chứng. Không còn hợp lệ nếu cho phép lớp rỗng.

**d)** Không có trung từ chung. “Sinh viên này” chỉ một cá nhân, chưa có dữ kiện người đó là Nam.

**e)** `MaP, SaM ⊢ SaP` — **hợp lệ**. M người, P biết làm thuốc, S Hải Thượng Lãn Ông. Đúng nếu từng người có thuộc tính P. Cách đọc tập thể về loài người không cho phép phân phối cho cá nhân.

**f)** `PaM, SaM ⊢ SaP` — **không hợp lệ**. P đổi mới, M phát triển nhanh, S nước ta. Trung từ không chu diên, khẳng định hậu kiện. Phản mô hình SM, MP.

**g)** `PiM, SeM ⊢ SeP` — **không hợp lệ**. P chim, M biết bay, S đà điểu. Một số chim biết bay vẫn cho phép chim không bay. P bị mở rộng ở kết luận. Phản mô hình SP, MP.

### Bài 10 · Hình và chu diên

*mô hình và diễn giải*

**a)** `MeP, MiS ⊢ SeP` — **không hợp lệ**. EIE hình III sai. S không chu diên trong MiS nhưng chu diên trong SeP. Phản mô hình SM, SP.

**b)** `MeP, SiM ⊢ SoP` — **hợp lệ**. EIO hình I hợp lệ. Nhân chứng thuộc S và M nằm ngoài P.

**c)** AAA hình III. MaP có M+, P−. MaS có M+, S−. SaP đòi S+ nên không hợp lệ. Có thể kết luận SiP nếu có M.

### Bài 11 · Quan hệ bắc cầu

*biên soạn*

Không hợp lệ. Thống trị là quan hệ hai ngôi, chưa cho tính bắc cầu. Phản mô hình có đúng hai cặp (đàn bà, đàn ông) và (đàn ông, thế giới), thiếu cặp (đàn bà, thế giới).

### Bài 12 · Khôi phục tiền đề

*mô hình và diễn giải*

Thử bốn dạng a, e, i, o theo cả hai chiều với M. Giữ các cặp tiền đề đồng thời thỏa được và không có phản mô hình. Ký hiệu k theo bản in.

**a)** `MaP + ? ⇒ SoP` → không có tiền đề hợp lệ trong 8 khả năng.

**b)** `MiP + ? ⇒ SoP` → không có tiền đề hợp lệ trong 8 khả năng.

**c)** `PeM + ? ⇒ SeP` → SaM.

**d)** `SiM + ? ⇒ SiP` → MaP.

**e)** `MiP + ? ⇒ SaP` → không có tiền đề hợp lệ trong 8 khả năng.

**f)** `SoM + ? ⇒ SoP` → PaM.

**g)** `SaM + ? ⇒ SeP` → PeM hoặc MeP.

**k)** `SiM + ? ⇒ SeP` → không có tiền đề hợp lệ trong 8 khả năng.

### Bài 13 · Diễn dịch

*mô hình và diễn giải*

**a)** `g->(c|l), g&!l ⊢ c` — **hợp lệ**. g giá tăng, c thiếu cung, l lạm phát

~~~text
1. !g ∨ c ∨ l  ←  P1
2. g  ←  P2
3. !l  ←  P2
4. !c  ←  ¬G
5. c ∨ l  ←  2 + 1 trên g
8. c  ←  5 + 3 trên l
11. □  ←  8 + 4 trên c
~~~

**b)** `(p&q)->k, !k ⊢ !p|!q` — **hợp lệ**. p lập trình, q toán quy hoạch, k giải quyết được

~~~text
1. !p ∨ !q ∨ k  ←  P1
2. !k  ←  P2
3. p  ←  ¬G
4. q  ←  ¬G
5. !p ∨ !q  ←  2 + 1 trên !k
8. !q  ←  5 + 3 trên !p
11. □  ←  8 + 4 trên !q
~~~

**c)** `g->w, g|d, d->!l, l ⊢ w` — **hợp lệ**. g giá cao, w lương cao, d điều tiết, l lạm phát

~~~text
1. !g ∨ w  ←  P1
2. d ∨ g  ←  P2
3. !d ∨ !l  ←  P3
4. l  ←  P4
5. !w  ←  ¬G
6. d ∨ w  ←  2 + 1 trên g
8. !d  ←  4 + 3 trên l
11. d  ←  6 + 5 trên w
15. □  ←  11 + 8 trên d
~~~

**d)** `(t&n)->(v|h), t&!n ⊢ !v&!h` — **không hợp lệ**. t tốt nghiệp, n giỏi ngoại ngữ, v vào viện, h học tiếp. Lỗi phủ định tiền kiện. Phản mô hình h=Đ, n=S, t=Đ, v=S. Bão hòa 5 mệnh đề phân biệt mà không sinh mệnh đề rỗng.

### Bài 14 · Kiểm tra công thức suy luận

*tính toán*

**a)** `((!p->!q)&p)->!p` — **suy luận không hợp lệ, phụ thuộc** (2/4 hàng đúng). Hàng sai p=Đ, q=S. Hàng đúng p=S, q=S.

**b)** `((p->!q)|(!p->!q))->!q` — **suy luận không hợp lệ, phụ thuộc** (2/4 hàng đúng). Hàng sai p=S, q=Đ. Hàng đúng p=S, q=S.

### Bài 15 · Xếp giải

*tính toán*

Xếp hạng 1–3 và một vị trí ngoài giải. Điều kiện không buộc Nam đứng thứ mấy.

Đã xét 24 trường hợp. **3 nghiệm.**

- Nam = 1, Bình = 2, Mai = 3, Hạnh = không giải
- Nam = 2, Bình = 1, Mai = 3, Hạnh = không giải
- Nam = 3, Bình = 1, Mai = 2, Hạnh = không giải

### Bài 16 · Viên khác khối lượng

*tính toán*

Mỗi lần chỉ đổi một khối lượng ±1 rồi so dấu hai hiệu tổng.

Đã xét 12 trường hợp. **1 nghiệm.**

- color = xanh, direction = nhẹ

### Bài 17 · 13 viên và 3 lần cân

*tính toán*

Mỗi viên nhận một cột ba trit. Hai cột khác nhau không được trùng nhau kể cả khi đảo toàn bộ dấu. Mỗi hàng có tổng 0.

Lần 1 cân 6, 10, 11, 12 với 5, 7, 8, 9. Lần 2 cân 5, 7, 11, 12 với 2, 3, 4, 6. Lần 3 cân 2, 5, 8, 10 với 1, 4, 7, 11. +1 nếu trái nặng hơn, −1 nếu phải nặng hơn, 0 nếu cân bằng. Tra ba kết quả theo thứ tự. 0,0,0 xác định viên 13 nhưng không xác định nặng hay nhẹ. Mỗi mã dưới đây và mã đổi toàn bộ dấu đều chỉ cùng một viên.

`0,0,-1` → 1 · `0,-1,1` → 2 · `0,-1,0` → 3 · `0,-1,-1` → 4 · `-1,1,1` → 5 · `1,-1,0` → 6 · `-1,1,-1` → 7 · `-1,0,1` → 8 · `-1,0,0` → 9 · `1,0,1` → 10 · `1,1,-1` → 11 · `1,1,0` → 12 · `0,0,0` → 13

### Bài 18 · Ghép quê quán

*tính toán*

Thử các hoán vị quê quán, giữ câu trả lời có ít nhất một vế đúng.

Đã xét 120 trường hợp. **1 nghiệm.**

- Anh = Bắc Ninh, Bình = Nghệ An, Cúc = Tiền Giang, Doan = Hà Tây, An = Cần Thơ

### Bài 19 · Chia kẹo

*tính toán*

Đặt H = 10 − M. Mỗi cặp điều kiện của cùng một người phải có đúng một vế đúng.

Đã xét 11 trường hợp. **1 nghiệm.**

- Mai = 4, Hằng = 6

### Bài 20 · Đoán màu

*tính toán*

Bài 20–23 cho phép lặp màu như ví dụ trang 128. X là khớp vị trí. Y bằng tổng số màu khớp tính theo số lần xuất hiện chung, trừ X.

Đã xét 1296 trường hợp. Số ứng viên sau từng gợi ý là 312 → 4 → 1. **1 nghiệm.**

- cam → nâu → đỏ → xanh

### Bài 21 · Đoán màu

*tính toán*

Đã xét 1296 trường hợp. Số ứng viên sau từng gợi ý là 152 → 31 → 6 → 3 → 1. **1 nghiệm.**

- nâu → nâu → cam → tím

### Bài 22 · Đoán màu

*tính toán*

Đã xét 1296 trường hợp. Số ứng viên sau từng gợi ý là 152 → 16 → 4 → 2 → 1. **1 nghiệm.**

- vàng → cam → vàng → xanh

### Bài 23 · Tính nhất quán của gợi ý

*tính toán*

Đã xét 1296 trường hợp. Số ứng viên sau từng gợi ý là 252 → 14 → 3 → 0. **Vô nghiệm.**

### Bài 24 · Hợp giải

*tính toán*

**a)** `p|q|s, !p|r, !q|r, !s|r ⊢ r` — **hợp lệ**. 

~~~text
1. p ∨ q ∨ s  ←  P1
2. !p ∨ r  ←  P2
3. !q ∨ r  ←  P3
4. !s ∨ r  ←  P4
5. !r  ←  ¬G
6. q ∨ r ∨ s  ←  2 + 1 trên !p
12. r ∨ s  ←  6 + 3 trên q
18. r  ←  12 + 4 trên s
22. □  ←  18 + 5 trên r
~~~

**b)** `p|r, q|r, !p|r ⊢ r` — **hợp lệ**. 

~~~text
1. p ∨ r  ←  P1
2. q ∨ r  ←  P2
3. !p ∨ r  ←  P3
4. !r  ←  ¬G
5. r  ←  3 + 1 trên !p
9. □  ←  5 + 4 trên r
~~~

**c)** `p|!q|!r, s|q, !s|r, q|p ⊢ s` — **không hợp lệ**.  Phản mô hình p=S, q=Đ, r=S, s=S. Bão hòa 14 mệnh đề phân biệt mà không sinh mệnh đề rỗng.

**d)** `p&q, p|r|s, p->(q|r), !q|!s ⊢ s` — **không hợp lệ**. Bỏ dấu ngoặc đóng dư sau s trong đề. Phản mô hình p=Đ, q=Đ, r=S, s=S. Bão hòa 13 mệnh đề phân biệt mà không sinh mệnh đề rỗng.

**e)** `(p|q|!r)->u, s|r|q, !p|u, q->u, !r->q, s->u, !u ⊢ u` — **không hợp lệ**.  Phản mô hình p=S, q=S, r=Đ, s=S, u=S. Bão hòa 14 mệnh đề phân biệt mà không sinh mệnh đề rỗng.

### Bài 25 · Hợp giải

*tính toán*

**a)** `(p|q|!r)->u, s|r, !p|u, q->u, s->u, !u ⊢ r->u` — **không hợp lệ**.  Phản mô hình p=S, q=S, r=Đ, s=S, u=S. Bão hòa 10 mệnh đề phân biệt mà không sinh mệnh đề rỗng.

**b)** `p|q|!r, s|r, !p->(r|s), !q|s|u, p|!r ⊢ u&s` — **không hợp lệ**.  Phản mô hình p=Đ, q=S, r=Đ, s=S, u=S. Bão hòa 32 mệnh đề phân biệt mà không sinh mệnh đề rỗng.

**c)** `(p&q)->r, !r, s|r, !p|s, !q|s|u, p|!q ⊢ u|!q` — **hợp lệ**. 

~~~text
1. !p ∨ !q ∨ r  ←  P1
2. !r  ←  P2
3. r ∨ s  ←  P3
4. !p ∨ s  ←  P4
5. !q ∨ s ∨ u  ←  P5
6. !q ∨ p  ←  P6
7. !u  ←  ¬G
8. q  ←  ¬G
9. !p ∨ !q  ←  2 + 1 trên !r
16. !q  ←  9 + 6 trên !p
19. □  ←  16 + 8 trên !q
~~~

**d)** `(p|q|!r)->u, s|r, !p|u, q->u, s->u, r|!u ⊢ r->u` — **không hợp lệ**.  Phản mô hình p=S, q=S, r=Đ, s=S, u=S. Bão hòa 14 mệnh đề phân biệt mà không sinh mệnh đề rỗng.

**e)** `p->r, q->r, s|w, q|p, !r|w, q|s|r ⊢ !r&s` — **không hợp lệ**.  Phản mô hình p=Đ, q=S, r=Đ, s=S, w=Đ. Bão hòa 21 mệnh đề phân biệt mà không sinh mệnh đề rỗng.

### Bài 26 · Hợp giải

*tính toán*

**a)** `p|q|!s, !p|r, !q|r, !s|r, !p|s|r ⊢ r` — **không hợp lệ**.  Phản mô hình p=S, q=S, r=S, s=S. Bão hòa 16 mệnh đề phân biệt mà không sinh mệnh đề rỗng.

**b)** `p->r, !q|!s|r, !p->r ⊢ s|r` — **hợp lệ**. 

~~~text
1. !p ∨ r  ←  P1
2. !q ∨ !s ∨ r  ←  P2
3. p ∨ r  ←  P3
4. !s  ←  ¬G
5. !r  ←  ¬G
6. r  ←  3 + 1 trên p
10. □  ←  6 + 5 trên r
~~~

**c)** `p|(!q->!r), (s|q)&u, !s|r, q|p ⊢ p->s` — **không hợp lệ**.  Phản mô hình p=Đ, q=Đ, r=S, s=S, u=Đ. Bão hòa 10 mệnh đề phân biệt mà không sinh mệnh đề rỗng.

**d)** `p&q, p|(r&s), p->(q|r), !q|!s ⊢ s->(r->p)` — **hợp lệ**. 

~~~text
1. p  ←  P1
2. q  ←  P1
3. p ∨ r  ←  P2
4. p ∨ s  ←  P2
5. !p ∨ q ∨ r  ←  P3
6. !q ∨ !s  ←  P4
7. s  ←  ¬G
8. r  ←  ¬G
9. !p  ←  ¬G
16. □  ←  9 + 1 trên !p
~~~

**e)** `(p|q|!r)&u, s|r|q, !p|u, q|u|!q, !r->q, s->u, !u ⊢ r->u` — **hợp lệ**. Tiền đề đầu kéo theo u, trái với ¬u. Theo logic cổ điển, mọi kết luận đều suy ra được. Tập tiền đề mâu thuẫn.

~~~text
1. !r ∨ p ∨ q  ←  P1
2. u  ←  P1
3. q ∨ r ∨ s  ←  P2
4. !p ∨ u  ←  P3
5. q ∨ r  ←  P5
6. !s ∨ u  ←  P6
7. !u  ←  P7
8. r  ←  ¬G
13. □  ←  7 + 2 trên !u
~~~

### Bài 27 · Quy nạp nhân quả

*biên soạn*

Phương pháp dị biệt (khác biệt) của Mill. So sánh nhóm dùng thuốc với nhóm đối chứng dùng giả dược. Chênh lệch quan sát là 68 điểm phần trăm. Suy luận quy nạp phụ thuộc việc kiểm soát các khác biệt khác giữa hai nhóm.

### Bài 28 · Phân tích lập luận

*biên soạn*

Phép tương tự nhắc rằng chưa cảm nhận không đồng nghĩa không có nguy cơ. Tuy nhiên cảm giác lạnh và khả năng nhìn thấy đá có cơ chế khác nhau nên phép so sánh chưa đủ chứng minh phải mặc áo. Lời đe dọa cuối là viện đến sức mạnh nếu được dùng thay lý lẽ.

## Câu hỏi lý thuyết

**1.** Nhận thức trừu tượng tách cái bản chất, khái quát nhiều trường hợp và phản ánh gián tiếp qua khái niệm, phán đoán, suy luận. Nó dựa vào kinh nghiệm cảm tính và ngôn ngữ.

**2.** Logic học nghiên cứu hình thức, quy luật và phương pháp suy luận đúng. Tính hợp lệ xét quan hệ giữa tiền đề và kết luận.

**3.** Hình thức là cấu trúc giữ lại khi thay nội dung cụ thể bằng biến. Quy luật là quan hệ tất yếu giữa các thành phần, ví dụ từ p và p→q suy ra q.

**4.** Dùng để kiểm tra chứng minh toán, phát hiện mâu thuẫn trong yêu cầu phần mềm, đánh giá lập luận pháp lý và xây dựng máy suy diễn.

**5.** Đồng nhất giữ nghĩa nhất quán. Phi mâu thuẫn cấm cùng khẳng định và phủ định một điều cùng phương diện. Bài trung cho p∨¬p trong logic cổ điển. Lý do đầy đủ đòi căn cứ. Các quy tắc nền này bảo đảm tính xác định, nhất quán, dứt khoát và có căn cứ.

**6.** Khái niệm phản ánh dấu hiệu chung, bản chất. Nội hàm là hệ dấu hiệu, ngoại diên là các đối tượng thỏa chúng. Thêm điều kiện thường làm hẹp ngoại diên.

**7.** Đồng nhất khi ngoại diên bằng nhau. Phụ thuộc khi một lớp nằm trong lớp kia. Tương phản khi hai cực loại nhau nhưng chưa phủ hết miền. Mâu thuẫn khi hai lớp là phần bù của nhau.

**8.** Đơn nhất chỉ một đối tượng, chung chỉ nhiều đối tượng. Tập hợp xét cả nhóm như một chỉnh thể, phân liệt áp dụng dấu hiệu cho từng thành viên. Đội vô địch không có nghĩa từng người vô địch cá nhân.

**9.** Định nghĩa làm rõ nghĩa tên gọi hoặc bản chất đối tượng. Có định nghĩa duy danh, thực, tường minh hoặc qua ngữ cảnh. Có thể nêu loại gần và khác biệt loài hoặc cách tạo. Phải tương xứng, rõ nghĩa, tránh vòng quanh và phủ định không cần thiết.

**10.** Phân chia tách ngoại diên theo một tiêu chí tại mỗi cấp. Các phần phải loại nhau, phủ đủ toàn bộ, liên tục về cấp và giữ nguyên cơ sở chia.

**11.** Phân loại là phân chia có hệ thống thành các lớp. Ví dụ chia số nguyên thành chẵn và lẻ, chia tam giác theo góc thành nhọn, vuông và tù.

**12.** Phán đoán là nội dung có thể đúng hoặc sai. Câu là cách biểu đạt. Nhiều câu có thể cùng diễn đạt một phán đoán, câu mệnh lệnh thường không có giá trị chân lý.

**13.** Phán đoán thuộc tính đơn gán hoặc loại thuộc tính P đối với chủ từ S. Cấu trúc có lượng từ, S, hệ từ và P. Xét chất có khẳng định và phủ định, xét lượng có toàn thể, bộ phận và đơn nhất.

**14.** A mọi S là P phân phối S. E không S nào là P phân phối cả hai. I một số S là P không phân phối bên nào. O một số S không là P phân phối P. Phân phối còn gọi là chu diên.

**15.** Hình vuông truyền thống nối A–O, E–I bằng quan hệ mâu thuẫn, A–E tương phản, I–O dưới tương phản, A→I và E→O phụ thuộc khi S khác rỗng.

**16.** Phủ định đảo chân trị. Hội cần cả hai đúng, tuyển bao hàm cần ít nhất một đúng. Kéo theo chỉ sai với tiền kiện đúng và hậu kiện sai. Tương đương đúng khi cùng chân trị. Với p đúng q sai thì p∧q sai còn p∨q đúng.

**17.** Bảng chân lý liệt kê 2^n phép gán cho n biến. Lập cột biến, tính các công thức con từ trong ra ngoài rồi đọc cột kết quả.

**18.** Hằng đúng khi mọi hàng đúng, như p∨¬p. Hằng sai khi mọi hàng sai, như p∧¬p. Nếu có cả hai loại hàng thì công thức phụ thuộc phép gán.

**19.** Đảo đổi chỗ S và P. E và I đảo nguyên lượng. A đảo thành I nếu có S. O không đảo hợp lệ nói chung. Ví dụ mọi mèo là thú cho một số thú là mèo nếu có mèo.

**20.** Đổi chất đảo khẳng định và phủ định đồng thời lấy phần bù vị từ. SaP thành Se¬P, SeP thành Sa¬P, SiP thành So¬P, SoP thành Si¬P. Ví dụ không mèo nào là cá nghĩa là mọi mèo thuộc lớp không phải cá.

**21.** Đối lập vị từ bằng đổi chất rồi đảo. A cho ¬P e S, E cho ¬P i S nếu có S, I không áp dụng chung, O cho ¬P i S. Ví dụ mọi mèo là thú nên không cá thể ngoài lớp thú nào là mèo.

**22.** Dựa vào quan hệ chân trị trên hình vuông để suy điều bắt buộc. Nếu O đúng thì A sai, còn I chưa xác định. Nếu A đúng và S có phần tử thì I đúng, E và O sai.

**23.** Tam đoạn luận đơn có hai tiền đề, kết luận S–P, trung từ M. Bốn hình lần lượt MP/SM, PM/SM, MP/MS, PM/MS. Cái khẳng định hay phủ định toàn lớp áp dụng cho từng phần tử. Cần đúng ba thuật ngữ, M chu diên ít nhất một lần, không mở rộng hạn từ, không hai tiền đề phủ định hoặc hai bộ phận. Một phủ định cho kết luận phủ định, một bộ phận cho kết luận bộ phận. Ví dụ MaP, SaM ⇒ SaP.

**24.** Tam đoạn luận tỉnh lược bỏ tiền đề hoặc kết luận. Xác định S,P từ kết luận, tìm M, thử hướng ghép và dạng A/E/I/O, bác bằng phản mô hình. Ví dụ SaM ⇒ SaP cần MaP. MaP ⇒ SaP có thể thêm SaM. MaP, SaM ngầm kết luận SaP.

**25.** Tam đoạn phức ghép nhiều bước khi kết luận trước là tiền đề sau. Đúng khi từng mắt xích hợp lệ và thuật ngữ giữ nghĩa. Dạng rút gọn ẩn kết luận trung gian. Ví dụ A⊆B⊆C⊆D cho A⊆D.

**26.** Khẳng định tiền kiện dùng p→q và p để suy q. Phủ định hậu kiện dùng p→q và ¬q suy ¬p. Chuỗi p→q, q→r cho p→r. Có thể xét trường hợp p∨q với cả hai kéo theo r. Tránh suy ngược q⇒p.

**27.** Từ p∨q và ¬p suy q. Chỉ với tuyển loại trừ mới suy ¬q từ p. Ví dụ số nguyên chẵn hoặc lẻ, biết chẵn thì loại lẻ. Phân trường hợp phải phủ đủ lựa chọn.

**28.** Quy nạp đi từ các quan sát tới nhận định chung. Tiền đề nêu mẫu và thuộc tính, kết luận mở rộng ra lớp. Quy nạp hoàn toàn xét đủ miền hữu hạn, không hoàn toàn gồm quy nạp phổ thông và khoa học, thường chỉ cho xác suất.

**29.** Quy nạp giúp phát hiện mẫu, lập giả thuyết và dự báo. Quan sát nhiều kim loại giãn nở khi nóng gợi giả thuyết cần kiểm nghiệm thêm.

**30.** Tăng cỡ mẫu, chọn mẫu đại diện, phân tầng, chủ động tìm ngoại lệ, kiểm soát nhiễu và lặp lại độc lập. Mẫu lớn thiên lệch vẫn có thể gây sai.

**31.** Các phương pháp Mill gồm tương đồng, dị biệt, phối hợp hai phương pháp, biến đổi đồng thời và phần dư. So sánh yếu tố chung, yếu tố thay đổi hoặc phần chưa được giải thích để đề xuất nguyên nhân.

**32.** Tương tự chuyển một thuộc tính từ nguồn sang đích dựa trên điểm chung liên quan. Hai hệ cùng cấu trúc và nguồn có thêm tính chất Q thì dự đoán đích có Q. Có tương tự thuộc tính và quan hệ, chặt chẽ hoặc lỏng.

**33.** Tương tự gợi mô hình và giả thuyết. Ví dụ dùng dòng nước để giải thích dòng điện hoặc mô hình cầu thu nhỏ để khảo sát tải. Kết luận phải kiểm chứng trong miền đích.

**34.** Ưu tiên điểm giống có quan hệ nhân quả với tính chất cần chuyển. Kiểm tra khác biệt quan trọng, điều kiện biên, ví dụ phản đối và thử nghiệm độc lập.

**35.** Mô hình hóa dựa trên tương tự về cấu trúc hoặc quan hệ. Ví dụ thí nghiệm khí động trên mô hình máy bay cần bảo đảm các điều kiện đồng dạng thích hợp trước khi ngoại suy.

**36.** Chứng minh dùng luận cứ và phép suy luận để xác lập luận đề. Luận đề phải xác định, giữ nguyên nghĩa. Luận cứ đúng, độc lập với kết luận, đủ sức nâng đỡ nó. Có chứng minh trực tiếp hoặc gián tiếp như phản chứng.

**37.** Bác bỏ có thể chỉ ra phản ví dụ cho mệnh đề phổ quát, chứng minh phủ định, chỉ ra luận cứ sai hoặc bước suy luận sai. Phản ví dụ dứt khoát nhưng phải đúng miền. Bác luận cứ hay cách suy chỉ làm hỏng chứng minh, chưa đủ bác kết luận.

**38.** Ngụy biện tạo cảm giác thuyết phục bằng lập luận sai. Công kích người nói thay vì xét chứng cứ, ép chọn giữa hai phương án khi còn cách khác, hoặc đe dọa để buộc chấp nhận. Tách tiền đề và kết luận, kiểm tra nghĩa từ, tìm phản ví dụ và hỏi chứng cứ.
