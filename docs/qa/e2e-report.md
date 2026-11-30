# E2E trên static preview

Kiểm tra bằng Playwright Core và Chrome 158, profile tách biệt.

- Portfolio: skip link, menu bằng bàn phím, Escape trả focus, đi đến Experience và đóng menu, theme chọn được, lưu qua reload và phản ứng theo hệ điều hành.
- Blog: navigation mobile, danh sách bài, phân trang tới/lùi, topics, mục lục mobile, fragment, nút copy code, Mermaid khi scroll đến, RSS và Atom gồm cả bài Kov.
- Cross-domain: Chrome dùng hai origin production nhưng Playwright chuyển request sang hai static preview trong cùng browser context. Xác minh cookie `.0xniko.space` và lựa chọn theme theo cả hai chiều.
- HTTP: 64 URL blog và 1 URL portfolio trả 200, khớp canonical. URL không tồn tại trả 404 trong static preview. Các heading fragment baseline vẫn truy cập được, gồm các alias của bài Kov và hai trang index.
- Phạm vi kiểm tra preview sử dụng bản build phát hành, chưa thay cho E2E sau khi hai PR được phát hành.
