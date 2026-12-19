# FISCH & MINOU - OUR FIRST 100 DAYS
**Chủ đề: A Little Christmas Letter**

Website kỷ niệm 100 ngày yêu nhau (14/09/2026 – 22/12/2026) và Giáng sinh 25/12/2026 dành riêng cho Fisch từ Minou.

---

## 🌲 Cấu Trúc Toàn Bộ Dự Án (6 Phần)

1. **SECTION 1: THE ENVELOPE (Phong bì thư vintage)**: Màn hình mở đầu toàn cảnh với dấu sáp khắc cá & mèo nhỏ. Khi bấm "Open the letter", nắp phong bì mở ra nhẹ nhàng và chuyển cảnh mượt mà vào lá thư.
2. **SECTION 2: THE LETTER (Lá thư gửi Fisch)**: Giấy thư màu kem cổ điển với 5 đoạn văn tiếng Việt chân thành, ấm áp, sâu sắc (xưng hô "mình" và "cậu") cùng khung kỷ niệm riêng có thể tùy biến trực tiếp.
3. **SECTION 3: OUR LITTLE MEMORIES (Album Polaroid)**: Khung ảnh Polaroid với viền kem, xoay nhẹ tự nhiên, hỗ trợ xem Lightbox lớn (phím mũi tên, phím Esc).
4. **SECTION 4: 100 DAYS OF US (Dòng thời gian)**: Timeline ngang trên máy tính, dọc trên điện thoại với 3 cột mốc chính: 14.09.2026 (Day 1), 22.12.2026 (Day 100), 25.12.2026 (Christmas) kèm bộ đếm ngày tự động.
5. **SECTION 5: MERRY CHRISTMAS, FISCH**: Thiệp Giáng sinh ấm áp với lời chúc bình yên, an lành, cành thông và tuyết rơi nhẹ.
6. **SECTION 6: THE LITTLE SECRET GIFT (Hộp quà bí mật)**: Hộp quà 3D màu xanh rừng với dải ruy băng champagne. Khi mở nắp, lời nhắn thầm kín [SECRET_MESSAGE] hé lộ cùng biểu tượng cá và mèo Minou - Fisch.
7. **Âm Nhạc Giáng Sinh**: Nhạc nền `/music/christmas-piano.mp3` với bộ hòa âm hộp nhạc "Silent Night" tự động kích hoạt mượt mà khi bấm phát nhạc.

---

## 🎨 Hướng Dẫn Tùy Biến Nhanh

Toàn bộ cấu hình và nội dung cá nhân được tập trung tại một tệp duy nhất:
👉 **`src/config/story.ts`**

### 1. Thay ảnh cá nhân:
Đặt 5 bức ảnh chụp chung của hai bạn vào thư mục:
- `public/images/photo-1.jpg`
- `public/images/photo-2.jpg`
- `public/images/photo-3.jpg`
- `public/images/photo-4.jpg`
- `public/images/photo-5.jpg`

### 2. Thay đổi tiêu đề và chú thích ảnh:
Trong `src/config/story.ts`, chỉnh sửa mảng `photos`:
```ts
{
  id: "photo-1",
  title: "Khoảnh khắc đầu tiên",
  caption: "A little moment worth keeping.",
  date: "Tháng 09, 2026",
}
```

### 3. Thay đổi nội dung lá thư hoặc ngày kỷ niệm:
Cũng tại `src/config/story.ts`:
- `dates.startDate`: ngày bắt đầu yêu ("2026-09-14")
- `letter.paragraphs`: danh sách các đoạn văn
- `secretGift.secretMessage`: lời nhắn bí mật trong hộp quà

### 4. Thêm tệp nhạc MP3:
Đặt tệp nhạc piano Giáng sinh yêu thích của bạn vào:
- `public/music/christmas-piano.mp3`
