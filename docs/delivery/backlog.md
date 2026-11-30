# Backlog triển khai

| Mức | Phạm vi | Điều kiện nghiệm thu | Phụ thuộc |
| --- | --- | --- | --- |
| P1 | Hệ token và theme ở hai site | Light, Dark và System có sẵn ở mọi viewport. Theme đúng trước khi CSS hiển thị và được lưu khi qua domain. | Baseline và Astryx Neutral |
| P1 | Portfolio `/` | Bảo toàn các anchor, dữ liệu hồ sơ và liên hệ. CTA, bàn phím và trạng thái section hoạt động. | Token |
| P1 | Blog `/`, trang bài và các route phụ | Danh sách dễ quét, cột đọc 65–75ch. Giữ slug, heading ID, tags, archive, pagination, feeds, Mermaid và copy code. | Token |
| P1 | SEO ở hai domain | Crawl sitemap, canonical và HTTP status. Metadata đầy đủ cho URL indexable, schema khớp nguồn nội dung. | Template |
| P1 | QA responsive và accessibility | 360, 390, 768, 1024, 1440, 1920 px. Kiểm tra keyboard, focus, contrast, reduced motion và overflow. | Tương tác hoàn chỉnh |
| P1 | Ngân sách Lighthouse | Median của ba lượt mỗi route đại diện đạt 90/95/95/95. Báo riêng LCP, CLS và tình trạng dữ liệu field. | Build |
| P2 | Thẩm mỹ và maintainability | Kiểm tra ảnh desktop/mobile, cả hai theme. Token đồng nhất và không thêm framework giao diện. | QA |
