# Ôn JPD133 Bài 1–11 — Source code chạy local

Web này là web "Ôn JPD133 Bài 1–11" (Bài 1–11 cộng Trợ từ tổng hợp và
2 phần chuyên sâu とき & は đối chiếu, Thể thường NP11.3), làm giống web
Nihongo: mỗi bài có trang riêng Từ vựng, Động từ, Kanji, Ngữ pháp,
Flashcard, Hội thoại và Đọc hiểu.

## Nội dung có trong bản này

- 14 đơn vị: Bài 1–11, Trợ từ tổng hợp, とき & は đối chiếu, Thể thường NP11.3
- 707 từ vựng, 105 động từ, 120 kanji, 53 mẫu ngữ pháp
- Flashcard có panel "Tùy chỉnh thẻ": 3 chế độ học (lật thẻ, trắc nghiệm,
  gõ đáp án), 4 kiểu mặt trước, 6 hiệu ứng, lọc theo mức nhớ / nhóm từ
- Hội thoại: 33 đoạn (3 đoạn mỗi bài, 452 câu), mỗi câu có file nghe thu sẵn
- Đọc hiểu: 33 bài đọc (3 bài mỗi bài, 132 câu hỏi trắc nghiệm kèm giải thích)
- Panel "Giọng đọc": chọn "File thu sẵn" hoặc "Giọng máy của bạn" (giọng
  tiếng Nhật trên máy bạn, vai A Nanami / vai B Keita, tốc độ mặc định 0.90×,
  thanh trượt 0.5–1.5×)
- Thanh chức năng ghim cố định: kéo xuống vẫn thấy và bấm được
- 1.718 file nghe .mp3 thu sẵn trong `src/assets/audio/` (1.266 file từ vựng /
  động từ / ngữ pháp + 452 file hội thoại)

## Lưu ý quan trọng

Bản này đã sửa phần lưu tiến độ sang localStorage (key
`on-jpd133-progress-v1`), thay cho server của Muse, nên chạy được trên
Windows mà không cần server. Tiến độ (Đã nhớ / Chưa nhớ, bật tắt furigana,
cài đặt giọng đọc, điểm cao nhất của từng bài đọc hiểu) chỉ lưu trên trình
duyệt đang dùng: đổi trình duyệt hoặc xóa dữ liệu web thì tiến độ mất, còn
nội dung 14 đơn vị thì vẫn nguyên.

Giọng máy dùng giọng tiếng Nhật có sẵn trên máy bạn (Web Speech API). Trên
Windows, Edge / Chrome có giọng Nanami (nữ) và Keita (nam). Phần đọc hiểu
không có file nghe thu sẵn, chỉ nghe bằng giọng máy; máy chưa có giọng Nhật
thì nút nghe ở phần đọc hiểu sẽ bị tắt kèm hướng dẫn cài giọng.

## Chạy local — 3 bước

Dùng npm như web Nihongo / web Ôn Kanji, không cần cài Bun.

1. Giải nén zip ra một thư mục, ví dụ `D:\02_Code\personalProject\On-JPD133`.

2. Mở Terminal trong VS Code tại thư mục đó, chạy từng dòng, chờ xong mới
   chạy dòng sau:

   ```bash
   npm install
   ```

   ```bash
   npm run build
   ```

   Phải hiện `built in ...` và không có chữ `error` màu đỏ.
   (Cảnh báo chunk lớn hơn 500 kB thì cứ bỏ qua — dữ liệu 11 bài và
   1.718 file nghe nằm trong một file JS nên nó lớn vậy thôi.)

3. Chạy web lên để học:

   ```bash
   npm run preview
   ```

   Nó hiện 1 link, ví dụ `http://localhost:4173/`, bấm vào link đó để mở web.

Muốn vừa sửa vừa xem ngay thì dùng `npm run dev` thay cho bước 3.

## Đã kiểm chứng

Bản này đã được cài mới (`npm install`) và build thử thành công:
`tsc -b && vite build` chạy xong không lỗi, `vite preview` mở được trang
chủ (200), tải được file JS (200) và file nghe .mp3 (200).

Một sửa nhỏ so với code gốc trên Muse: hàm `playOne` trong
`src/dialogue.tsx` không được nút nào dùng nữa (nút nghe từng câu dùng
component `PlayButton` riêng) nên đã xóa để `tsc` build được; không ảnh
hưởng giao diện hay nội dung.

## Nếu build báo lỗi

Bạn chụp màn hình lỗi gửi mình, mình sửa rồi gửi lại bản mới — đừng tự sửa
lung tung trong `src/data/` hay `src/assets/audio/`.
