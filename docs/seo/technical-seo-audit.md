# Audit technical SEO

Portfolio có canonical trỏ về `0xniko.space`; blog dùng canonical riêng và giữ dấu slash đúng cấu hình GitHub Pages. Cả hai giữ robots.txt và sitemap. Preview đo trên loopback, chỉ có production workflow phát hành lên hostname công khai.

- Portfolio dùng JSON-LD `Person`, `WebSite` và `ProfilePage`. Blog giữ `BlogPosting`, thông tin tác giả `Person` và bổ sung `WebSite`.
- Canonical và structured data trỏ về URL công khai. Metadata chia sẻ dùng PNG 1200 × 630. Giữ favicon và manifest hiện có.
- Các trang tag, tác giả, phân trang và archive có mô tả riêng. Giữ slug của 16 bài, sitemap và RSS/Atom. Bản index compact giữ các fragment xuất hiện trong phần trích bài cũ.
- Crawl baseline phát hiện 10 liên kết mở sơ đồ kết thúc bằng dấu slash sau phần mở rộng. Đổi đích về ảnh tĩnh và bổ sung alt mô tả; bài viết và heading giữ nguyên.
- Điều hướng giữa hai domain dùng các URL `.space`. Xác minh Search Console và dữ liệu index cần quyền truy cập vào property.

[Google Search Central – Article](https://developers.google.com/search/docs/appearance/structured-data/article) · [ProfilePage](https://developers.google.com/search/docs/appearance/structured-data/profile-page)

Preview đã xác minh 65 URL khớp canonical, 64 mô tả blog riêng biệt và 16 đối tượng BlogPosting có URL chuẩn cùng URL ảnh tác giả tuyệt đối. Crawler kiểm tra toàn bộ đường dẫn bài và các tài sản nội bộ phát hiện được. Trong 56 URL ngoài, 48 trả 200 và 8 không thể xác minh tự động do HTTP 403 hoặc lỗi mạng. Các URL RxJS cũ và repo/ảnh báo cáo PDF đã được thay bằng đích tương ứng. Nguồn Microsoft Research được kiểm tra riêng với tài liệu chính thức.
