# Kế hoạch triển khai Meat Food Web

> Cập nhật: 13/07/2026  
> Trạng thái: Giai đoạn 1.1 — Navigation & Information Architecture hoàn thành

## Phạm vi đã chốt

- [x] Website doanh nghiệp nhiều trang theo sitemap khách hàng cung cấp.
- [x] Đối tượng chính là khách hàng B2B: HoReCa, siêu thị và đại lý.
- [x] Chuyển đổi chính: nhận yêu cầu tư vấn và báo giá.
- [x] Phiên bản đầu chỉ sử dụng tiếng Việt.
- [x] Dùng dữ liệu demo cục bộ; chưa tích hợp Strapi.
- [ ] Thay thế nhận diện, hình ảnh và nội dung sau khi khách hàng duyệt.

## Giai đoạn 1 — MVP Next.js UI

- [x] Khởi tạo Next.js App Router và TypeScript.
- [x] Thiết lập design tokens, typography và responsive layout.
- [x] Tạo dữ liệu mẫu, type và content service độc lập với UI.
- [x] Xây header, footer, menu mobile và CTA báo giá.
- [x] Xây trang chủ landing page.
- [x] Xây trang giới thiệu, năng lực, đối tác và chứng nhận.
- [x] Xây danh mục và trang chi tiết sản phẩm.
- [x] Xây trang giải pháp cho HoReCa, siêu thị và đại lý.
- [x] Xây khu vực tin tức, kiến thức, công thức và video.
- [x] Xây trang liên hệ, tuyển dụng và nhận báo giá.
- [x] Thêm metadata, sitemap, robots và structured data mẫu.
- [x] Hoàn thiện form báo giá dạng demo có validation phía trình duyệt.
- [ ] Khách hàng duyệt UI và nội dung mẫu.

## Giai đoạn 1.1 — Navigation & Information Architecture

- [x] Chuẩn hóa sitemap theo đúng cấu trúc Level 1, Level 2 và Level 3 trong tài liệu khách hàng.
- [x] Bổ sung mục Trang chủ ở Level 1 và hoàn thiện 6 nhóm nội dung: banner, đối tác, giới thiệu, dịch vụ, chứng nhận và CTA.
- [x] Xây mega menu desktop hiển thị tối đa đến Level 3.
- [x] Xây accordion menu mobile theo cùng cấu trúc phân cấp.
- [x] Các mục Level 1 có mục con chỉ mở/đóng menu, không điều hướng sang trang khác.
- [x] Level 4 không xuất hiện trong mega menu; người dùng truy cập từ trang danh sách Level 3.
- [x] Bổ sung route phân cấp cho Giới thiệu, Sản phẩm, Thông tin và Vào Bếp.
- [x] Giữ tương thích URL cũ bằng permanent redirect `308` sang route mới.
- [x] Cập nhật internal link, metadata và sitemap theo route mới.
- [x] Kiểm tra production: route mới trả `200`, route cũ chuyển hướng đúng.

## Giai đoạn 2 — Strapi (chưa triển khai)

- [ ] Khởi tạo Strapi và cơ sở dữ liệu.
- [ ] Xây content types, components và phân quyền.
- [ ] Chuyển dữ liệu demo sang seed của Strapi.
- [ ] Thay local content service bằng Strapi API.
- [ ] Thêm Draft & Publish và preview nội dung.
- [ ] Lưu lead báo giá, gửi email và chống spam.
- [ ] Quản lý SEO động từ CMS.
- [ ] Cấu hình webhook để revalidate Next.js.

## Tiêu chí nghiệm thu MVP

- [x] Chạy thành công `npm run lint`.
- [x] Chạy thành công `npm run typecheck`.
- [x] Chạy thành công `npm run build`.
- [ ] Kiểm tra giao diện desktop, tablet và mobile.
- [x] Kiểm tra các route chính, sitemap, robots và CTA báo giá ở bản production.
- [x] Xác nhận dữ liệu minh họa được gắn nhãn rõ ràng trong giao diện.

## Nguyên tắc tích hợp Strapi sau MVP

Component giao diện chỉ nhận dữ liệu qua props. Trang gọi dữ liệu thông qua `src/services/content.ts`; do đó khi triển khai CMS chỉ thay lớp truy xuất dữ liệu, giữ nguyên route và phần lớn UI.
