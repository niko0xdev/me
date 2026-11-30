# Tổng kết triển khai

- Portfolio chuyển sang hero ngắn, CTA đọc blog, danh sách kỹ năng, timeline và liên hệ. Dữ liệu cá nhân, trường, công việc và chứng chỉ giữ theo nguồn của dự án.
- Blog chuyển sang index editorial, tinh chỉnh cột đọc và thêm mục lục mobile. Giữ Docusaurus, 16 bài, permalink, heading fragment, tags, tác giả, archive, phân trang, RSS/Atom, highlight, copy code và Mermaid.
- Hai site chia sẻ token, theme và typography. Loại Tailwind khỏi hai pipeline khi các layout mới đã dùng CSS. Mermaid ngoài vùng nhìn được render khi cuộn đến gần.
- [PR portfolio](https://github.com/niko0xdev/me/pull/2) và [PR blog](https://github.com/niko0xdev/0xblog/pull/12). Hai repo có GitHub Pages workflow phát hành từ `main`. Preview là static export chạy ở loopback.
- Báo cáo: [baseline](../design/ui-audit-before.md), [thiết kế và ảnh so sánh](../design/ui-audit-after.md), [SEO](../seo/technical-seo-audit.md), [Lighthouse](../performance/lighthouse-before-after.md), [accessibility](../qa/accessibility-report.md) và [E2E](../qa/e2e-report.md).
- Hai workflow phát hành từ main. Báo cáo preview được lưu để đối chiếu với lần xác minh production. Dữ liệu index và người dùng thực tế được đánh giá riêng.
