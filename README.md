# Synlog 1.1.0 · Symbolic Engine

[Mở Synlog trên trình duyệt](https://xulytiengviet.github.io/synlog/) · Tạo bản HTML độc lập bằng `node web/build.js`. Mở `dist/index.html`. Khi cập nhật, chép tệp này vào `index.html` ở gốc kho trước khi đẩy lên main.

Ngôn ngữ khai báo cho xử lý tiếng Việt. Một chương trình UTF-8 đuôi `.syn` mô tả văn phạm, sự kiện, luật Horn và truy vấn. Node.js nạp bảng CVNSS4.0. SWI-Prolog thực hiện hợp nhất, quay lui và phân tích DCG. Chạy ngoại tuyến sau khi cài hai runtime.

**[Xem lời giải 28 bài và 38 câu ôn tập](LOIGIAI.md)** · [Ví dụ Synlog](examples/logic.syn)

## Bản 1.1 · Logic học

Phạm vi là phần cuối sách *Logic học* của Phạm Đình Nghiệm, trang in 171–179. Đã gộp hai bản lặp trong PDF. Có 104 mục thực hành tính cả các ý a, b… và 38 gợi ý lý thuyết. Không chép đề và không cần nạp PDF khi chạy.

~~~sh
node synlog.js book 17
node synlog.js book 24a
node synlog.js book all > answers.json
node synlog.js review 22
node synlog.js run examples/logic.syn
~~~

Chỉ cần Node.js cho các lệnh ngoài `run`. Từ chương trình .syn dùng `ask exercise(15,main,X).` hoặc `ask exercise(12,k,X).` và `ask review(15,T).`. Kết quả X là văn bản hoặc chuỗi JSON. Bài 12 dùng ký hiệu k theo bản in.

| Bài | Cách xử lý |
|---|---|
| 1–3, 8, 11, 27–28 | Diễn giải biên soạn, lượng từ và phạm vi, phản ví dụ, phân tích lập luận |
| 4, 9–10, 12 | Chuẩn hóa thủ công, biến đổi theo mẫu, xét mô hình hữu hạn và phân tích trường hợp đặc biệt |
| 5–7, 14 | Duyệt bảng chân lý, lưu phép gán làm chứng |
| 13, 24–26 | Mã hóa đề trước, tính CNF, hợp giải và đối chiếu bảng chân lý |
| 15–19 | Liệt kê hoán vị, cân bi bằng mã tam phân và kiểm tra ràng buộc |
| 20–23 | Tìm trên 6⁴ dãy màu có lặp, chấm X/Y theo đa tập |

Các lệnh sau giải dữ kiện mới cùng dạng. Đặt công thức trong dấu nháy. Với resolve, đối số đầu là kết luận. Dùng --modern để cho phép các lớp rỗng khi xét tam đoạn luận. Mã màu x, d, t, v, n, c lần lượt là xanh, đỏ, tím, vàng, nâu, cam.

~~~sh
node synlog.js truth "(p & (p -> q)) -> q"
node synlog.js resolve "r" "p | q" "p -> r" "q -> r"
node synlog.js syllogism MeP MaS SoP --modern
node synlog.js restore PeM SeP
node synlog.js colors xdtv:YY dxnc:YYYY ncxd:YYYY
~~~

Giới hạn công thức 14 biến, 500 token. Cú pháp biến Latin, phủ định ! ¬ ~, hội & ∧, tuyển | ∨ và kéo theo -> → ⊃. Trình suy diễn dùng logic cổ điển, báo inconsistent khi tiền đề mâu thuẫn. Hợp giải có giới hạn số mệnh đề. Mỗi phản mô hình là một cách làm tất cả tiền đề đúng nhưng kết luận sai.

Đây là bộ bài đã hình thức hóa kèm bộ giải theo dạng. Phần tự luận và 38 câu ôn tập là gợi ý biên soạn. Chưa hỗ trợ tự hiểu mọi đề tiếng Việt hoặc đọc một giáo trình mới. Sinh lại bản lời giải bằng `node logic/render.js > LOIGIAI.md` trong shell UTF-8. Bộ kiểm thử kiểm tra đồng bộ tệp này với kết quả chạy.

## Chạy trong 1 phút

Cài [Node.js](https://nodejs.org/) 18+ và [SWI-Prolog](https://www.swi-prolog.org/Download.html) 9.x. Trên Windows chọn thêm thư mục bin của SWI-Prolog vào PATH rồi mở PowerShell mới. Trên Debian có thể cài gói swi-prolog-nox. Không cần npm install.

~~~sh
git clone https://github.com/xulytiengviet/synlog.git
cd synlog
node --version
swipl --version
npm test
npm run demo
node synlog.js run examples/speech.syn
node synlog.js run examples/codec.syn
node synlog.js analyze "Tiếng Việt, yên và xyz"
node synlog.js audit
~~~

## Viết chương trình đầu tiên

Lưu thành `hello.syn`, chạy `node synlog.js run hello.syn`.

~~~prolog
person(lan) --> [lan].
language(tieng_viet) --> [tiếng, việt].
sentence(hoc(X,Y)) --> person(X), [học], language(Y), ['.'].
text('Lan học tiếng Việt.').
hoc(X,Y) :- text(S), parse(S,sentence(hoc(X,Y))).
ask hoc(Ai,tieng_viet).
~~~

~~~json
{"answers":[{"Ai":"lan"}],"query":"hoc(Ai,tieng_viet)"}
~~~

Thử thay Lan bằng Minh trong text. Khi chưa khai báo person(minh), kết quả là mảng rỗng. Thêm `person(minh) --> [minh].` rồi chạy lại.

| Ví dụ | Mục tiêu |
|---|---|
| [learn.syn](examples/learn.syn) | Chuyển hai câu thành vị từ hai ngôi, suy ra bạn học |
| [speech.syn](examples/speech.syn) | Lấy mã, thanh và trit của một âm tiết trong câu |
| [codec.syn](examples/codec.syn) | Truy vấn thuận nghịch và xem nguồn xung đột |
| [transitive.syn](examples/transitive.syn) | Đệ quy bắc cầu |

## Đặc tả ngôn ngữ v1

Mỗi câu lệnh kết thúc bằng dấu chấm và khoảng trắng hoặc EOF. Dùng cú pháp term SWI, chú thích %, biến bắt đầu bằng chữ hoa hoặc _, hằng dạng atom viết thường hoặc đặt trong nháy đơn. Dùng dấu phẩy cho hội, nhiều luật cùng đầu cho các lựa chọn. Thứ tự tìm kiếm theo chiều sâu, từ trái sang phải. Tên vị từ người dùng bắt đầu bằng chữ thường và có ít nhất một đối số.

| Cấu trúc | Ý nghĩa |
|---|---|
| `p(a).` | Sự kiện không chứa biến |
| `p(X) :- q(X), r(X).` | Luật có chia sẻ biến |
| `p(X) --> [tôi], q(X).` | Luật DCG, danh sách chứa token cố định hoặc biến |
| `ask p(X).` | Xuất một dòng JSON cho mỗi truy vấn |

Các tên tích hợp dưới đây dành riêng theo số đối số. Không dùng directive, gọi shell, nhúng goal trong ngoặc nhọn hay nạp mã Prolog từ tệp .syn.

| Quan hệ | Hành vi |
|---|---|
| tokens(Text,Ts) | Chuẩn NFC, chữ thường, tách bằng tokenize_atom của SWI, giữ dấu câu |
| parse(Text,Tree) | Phân tích hết chuỗi theo mẫu cây. Truyền rõ tên gốc, ví dụ sentence(P) |
| syllable(W,C,T) | Chỉ dùng trong DCG, tiêu thụ một token, ghép cvnss và tone |
| different(A,B) | So sánh hai giá trị đã gán đầy đủ |
| raw(V,C) | 1.094 dòng khai báo gốc, kể cả lặp |
| selected(V,C) | 815 cặp vần đã chọn sau chuẩn hóa |
| rime(V,C) | Hợp các cặp đã chọn và phương án xung đột, loại trùng |
| conflict(K,V,Old,New,Source) | 63 bản ghi. Với rev, Old là vần cũ, New là mã chung. Với fwd, Old và New là hai mã |
| candidate(W,C) | Ghép tự do phụ âm đầu và vần hoặc dùng vần đứng riêng |
| cvnss(W,C) | Lọc ứng viên theo một số điều kiện ng/ngh, g/gh, c/k, iê/yê. Dùng chữ thường NFC |
| tone(W,T) | Đọc dấu trên atom đã biết qua Unicode NFD. Không kiểm tra từ điển |
| trit(I,A,B,C) | I = 9A + 3B + C + 13, A/B/C thuộc {-1,0,1} |
| symbol(S,A,B,C) | Bảng riêng Synlog v1, a..z rồi _, chỉ số 0..26 |
| code_trits(Code,Triples) | Chuyển mã atom đã biết thành danh sách t(A,B,C) |

JSON Lines giữ số và atom, biểu diễn term phức bằng chuỗi cú pháp Prolog. Nghiệm rỗng [] nghĩa là chưa chứng minh được. [{}] là một chứng minh không có biến công khai. Có thể có nhiều chứng minh cùng kết quả. Tối đa 1.000 nghiệm mỗi truy vấn, sâu 128 bước, 5 giây/truy vấn, 30 giây/tiến trình SWI và bộ đệm 8 MiB. Vượt giới hạn trả mã thoát khác 0. Ràng buộc ít nhất một cột trước khi duyệt bảng lớn. Chỉ chạy tệp tin cậy, đây không phải sandbox.

## Phạm vi và chất lượng

- Kiểm thử cục bộ bằng Node 24.24.0 và SWI-Prolog 9.2.9 trên Linux. Chạy `npm test` để tái lập. Phạm vi kiểm thử áp dụng cho DSL và CLI trong phạm vi trên.
- `analyze` trả surface, canonical, initial, vowel (vần có dấu), tone, code, rimeCandidates và status. Chỉ lấy chuỗi chữ và dấu Unicode. encoded nghĩa là khôi phục được dạng chuẩn chữ thường, lossy là khác dạng chuẩn, candidate là chỉ có phương án phụ, unknown là chưa có mã. `audit` trả bijective=false cho dữ liệu nguồn. Dùng các quan hệ để xét phương án thay thế, không tự động sửa 63 bản ghi.
- Ví dụ `candidate(W,tizb)` có cả tiếng và tyếng. `cvnss(W,tizb)` chỉ giữ tiếng. Bộ lọc cục bộ có thể bỏ sót hoặc sinh âm tiết ngoài từ điển. Cần văn phạm và từ vựng theo miền. Chưa đánh giá độ chính xác trên VCor hoặc VTB.
- Phân biệt trit số học với giá trị chân lý. Bảng ký hiệu v1 cần đối chiếu trước khi trao đổi nhị phân với hệ Base27 khác.

## Nguồn và thiết kế

[SWI-Prolog DCG](https://github.com/SWI-Prolog/swipl-devel/blob/master/boot/dcg.pl) cung cấp phrase/2. engine.pl diễn giải luật dữ liệu bằng DCG và unify_with_occurs_check/2. SWI-Prolog là phụ thuộc bên ngoài. CVNSS.js dựa trên CVNSS Bijective Codec 5.1.0-embed (MIT) do chủ dự án cung cấp, giữ nguyên bảng, sửa xuất CommonJS, gọi API legacy và mở dữ liệu cho Synlog. Ví dụ chuyển câu thành vị từ tham khảo chương 2, Phạm Đình Nghiệm, *Logic học*, NXB ĐHQG TP.HCM. Không đóng gói sách.

## Phân tích ngụy biện

[Mở mục Ngụy biện](https://xulytiengviet.github.io/synlog/#nguy-bien). Dán đoạn văn rồi nhấn Ctrl + Enter hoặc ⌘ + Enter. Chọn vùng tô sáng để đọc lập luận, mở lại công thức trong phòng mô phỏng hoặc lưu báo cáo văn bản. Dữ liệu nhập được xử lý cục bộ.

- Danh mục 50 dạng thuộc 9 nhóm. Có 36 dạng được dò bằng mẫu giới hạn, 14 dạng chỉ có hướng dẫn tự đối chiếu. Đây là phạm vi quy tắc, không phải số đo độ chính xác.
- Với câu điều kiện khớp mẫu, Synlog ánh xạ các vế lặp lại thành p và q, dùng logic/kernel.js để kiểm tra hệ quả và phản mô hình. Với trung từ không chu diên, Synlog kiểm tra bằng các miền S, M, P. Kiểm tra lại cách ánh xạ trước khi kết luận.
- Với dấu hiệu ngôn ngữ, hệ thống nêu giả thuyết cần kiểm tra. Không đánh giá động cơ, không xác minh sự kiện. Có thể bỏ sót hoặc hiểu sai câu trích dẫn, châm biếm, từ đồng nghĩa, viết tắt, đồng tham chiếu và lập luận dài. Dấu chấm, chấm hỏi, chấm than, chấm phẩy và xuống dòng tạo ranh giới câu hoặc vế. Tối đa 100.000 đơn vị UTF-16 mỗi lần.

~~~js
const { analyze } = require('./logic/fallacy')
const report = analyze('Nếu trời mưa thì đường ướt. Đường ướt. Vậy trời mưa.')
console.log(report.findings[0].counter) // { p: false, q: true }
~~~

Chạy `node --test logic/fallacy.test.js` trước khi cập nhật mẫu. Các vị trí start và end dùng chỉ số chuỗi JavaScript, lấy nguyên văn bằng `text.slice(start,end)`.
