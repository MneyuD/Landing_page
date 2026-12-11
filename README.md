# Website Phan Minh — Trang chủ (Next.js)

## Chạy thử
```bash
npm install
npm run dev
```
Mở http://localhost:3000 (tự chuyển sang /vi). Có thêm /en và /zh.

## Cấu trúc
- `app/[locale]/page.tsx` — toàn bộ trang chủ (Hero, Số liệu, Giới thiệu + video, Lĩnh vực, Dự án, Khách hàng, Tin tức, Form báo giá, Footer)
- `lib/dict.ts` — nội dung 3 ngôn ngữ VI / EN / ZH (sửa chữ ở đây)
- `lib/site.ts` — hotline, Zalo, email, địa chỉ, link Minh Nam Anh
- `components/` — Header, nút Zalo/Gọi nổi, Form báo giá, Logo, Photo
- `app/api/quote/route.ts` — API gửi form báo giá về email (Resend)

## Việc cần làm tiếp
1. Thay số hotline/Zalo/email thật trong `lib/site.ts`
2. Banner: bỏ ảnh vào `public/images/banner/` (khổ ngang ~1920x1080) rồi điền `src` trong `heroSlides` ở `lib/site.ts`; tốc độ chuyển chỉnh `interval` trong page.tsx (3000 = 3 giây)
3. Ảnh khác: bỏ vào `public/images/` rồi điền đường dẫn (vd `projectPhotos` trong page.tsx, `<Photo src="/images/hero.jpg" />`)
3. Logo trong `components/Logo.tsx` đang vẽ lại theo bảng hiệu — thay bằng file vector gốc khi có
- Trang Giới thiệu: `app/[locale]/gioi-thieu/page.tsx`, quả cầu ảnh ở `components/OrbitSphere.tsx`, danh sách ảnh cầu `sphereImages` trong `lib/site.ts`
- Ảnh trong `public/images/linh-vuc` và `sphere` là ảnh AI minh hoạ — thay ảnh thật khi có
4. Điền số liệu XX+ (số đầu xe, số dự án)
5. Form báo giá: copy `.env.example` thành `.env.local`, điền RESEND_API_KEY và email nhận
6. Bản dịch EN/ZH là bản nháp — cần người rà lại
