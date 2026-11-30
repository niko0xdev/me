# Design system 0xNIKO

Hai site dùng nền off-white hoặc graphite, chữ Geist, monospace cho dữ liệu kỹ thuật, viền mảnh và phân cấp bằng khoảng trắng. Portfolio ưu tiên hồ sơ và lịch sử công việc. Blog ưu tiên danh sách bài và bề rộng đọc 70ch. Accent xanh được dùng cho hành động và focus.

Token chuẩn nằm trong `me/src/styles/tokens.css`. Blog giữ bản sao cùng nội dung để mỗi repo có thể build độc lập. Khi cập nhật, đồng bộ `tokens.css`, `theme.ts` và `theme-bootstrap.ts`, rồi kiểm tra bằng `cmp`. Token `--nk-*` bao phủ nền, surface, chữ, trạng thái, viền, focus, type, spacing, radius, shadow và motion. Điều khiển theme dùng native select.

Mặc định theo hệ điều hành. Cookie chỉ lưu lựa chọn Light, Dark hoặc System, dùng được trên cả hai hostname `.space`. Local storage giữ tương thích với Docusaurus. Script chạy trước first paint. CSS tôn trọng reduced motion.

Astryx cung cấp mô hình theme Neutral, density và semantic token. Tích hợp trực tiếp cần React 19+ và StyleX trong khi Docusaurus đang dùng React 18. Hai site dùng CSS từ stack hiện hữu. [Astryx Theming](https://astryx.atmeta.com/docs/theme)
