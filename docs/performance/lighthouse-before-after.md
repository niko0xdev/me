# Lighthouse trước và sau

Chrome 158, Lighthouse 13.6.0, mobile, simulated throttling, CPU 4×, profile sạch, ba lượt mỗi route. Các cột điểm lần lượt là Performance / Accessibility / Best Practices / SEO. Số liệu là median. Baseline dùng production; preview dùng static export trên loopback, blog phục vụ gzip. So sánh có giới hạn vì điều kiện hosting khác nhau.

| Route | Trước | Preview | LCP trước → preview | CLS trước → preview | TBT trước → preview |
| --- | --- | --- | --- | --- | --- |
| Portfolio | 98/100/100/100 | 100/100/100/100 | 0,91 → 0,90 s | 0,088 → 0,001 | 0 → 0 ms |
| Blog index | 100/100/100/100 | 100/100/100/100 | 1,06 → 0,90 s | 0,000 → 0,000 | 18 → 36 ms |
| Bài agent harness | 90/100/100/100 | 100/100/100/100 | 1,10 → 0,90 s | 0,000 → 0,000 | 344 → 26 ms |

Preview đạt ngưỡng 90/95/95/95 ở ba route. Biện pháp chính là bỏ animation terminal và các dependency UI không dùng, dùng ảnh WebP 16 KiB trong hero, tải Geist tự host và trì hoãn các Mermaid ngoài viewport. Analytics hiện hữu của blog được giữ. TBT là chỉ số lab; INP và phân vị 75 cần dữ liệu CrUX. Truy vấn công khai bị từ chối do quota, nên dữ liệu field chưa được xác minh.
