# Synlog 1.0.0 · Symbolic Engine

Ngôn ngữ khai báo cho xử lý tiếng Việt. Một chương trình UTF-8 đuôi `.syn` mô tả văn phạm, sự kiện, luật Horn và truy vấn. Node.js nạp bảng CVNSS4.0. SWI-Prolog thực hiện hợp nhất, quay lui và phân tích DCG. Chạy ngoại tuyến sau khi cài hai runtime.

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

- Kiểm thử cục bộ bằng Node 24.24.0 và SWI-Prolog 9.2.9 trên Linux. Chạy `npm test` để tái lập. Phiên bản 1.0.0 áp dụng cho DSL và CLI trong phạm vi trên.
- `analyze` trả surface, canonical, initial, vowel (vần có dấu), tone, code, rimeCandidates và status. Chỉ lấy chuỗi chữ và dấu Unicode. encoded nghĩa là khôi phục được dạng chuẩn chữ thường, lossy là khác dạng chuẩn, candidate là chỉ có phương án phụ, unknown là chưa có mã. `audit` trả bijective=false cho dữ liệu nguồn. Dùng các quan hệ để xét phương án thay thế, không tự động sửa 63 bản ghi.
- Ví dụ `candidate(W,tizb)` có cả tiếng và tyếng. `cvnss(W,tizb)` chỉ giữ tiếng. Bộ lọc cục bộ có thể bỏ sót hoặc sinh âm tiết ngoài từ điển. Cần văn phạm và từ vựng theo miền. Chưa đánh giá độ chính xác trên VCor hoặc VTB.
- Phân biệt trit số học với giá trị chân lý. Bảng ký hiệu v1 cần đối chiếu trước khi trao đổi nhị phân với hệ Base27 khác.

## Nguồn và thiết kế

[SWI-Prolog DCG](https://github.com/SWI-Prolog/swipl-devel/blob/master/boot/dcg.pl) cung cấp phrase/2. engine.pl diễn giải luật dữ liệu bằng DCG và unify_with_occurs_check/2. SWI-Prolog là phụ thuộc bên ngoài. CVNSS.js dựa trên CVNSS Bijective Codec 5.1.0-embed (MIT) do chủ dự án cung cấp, giữ nguyên bảng, sửa xuất CommonJS, gọi API legacy và mở dữ liệu cho Synlog. Ví dụ chuyển câu thành vị từ tham khảo chương 2, Phạm Đình Nghiệm, *Logic học*, NXB ĐHQG TP.HCM. Không đóng gói sách.
