# Audit trước redesign

Baseline ngày 30/11/2026, portfolio Next.js static export từ `me@daee190`, blog Docusaurus live từ `0xblog@1d0af2a`. Hai workflow GitHub Actions phát hành lên GitHub Pages.

- Portfolio có 1 URL trong sitemap. Các điểm điều hướng chính là About, Skills, Experience, Education, Contact và Blog. Hero dùng kiểu terminal, chiếm ít nhất một viewport. Cỡ chữ nav nhỏ và giao diện chỉ có nền tối.
- Blog có 64 URL trong sitemap. Gồm 16 bài, index có phân trang, archive, tác giả, tags và RSS/Atom. Bản homepage cũ đặt đoạn trích dài cùng khối tác giả và sidebar trong luồng quét. 44 trang phụ thiếu mô tả.
- Ảnh baseline gồm desktop 1440 px và mobile 390 px, ba route, hai system preferences. Với portfolio, hai ảnh đều mang giao diện tối vì chưa hỗ trợ theme. Báo cáo Lighthouse riêng ở thư mục performance.
