---
title: "Kiểm Thử Hiệu Năng & Tải Bằng k6"
tags:
  - "#performance"
  - "#k6"
  - "#load-testing"
date: 2026-08-16
---

# 📈 Kiểm Thử Hiệu Năng & Tải Bằng k6

> [!NOTE]
> File script k6 thực tế: [[tests/performance/book-search.k6.js|k6 Book Search Script]]

---

## 1. Các Chỉ Số Cốt Lõi Khi Đo Tải

* **P95 Latency:** 95% số lượng request phải phản hồi dưới ngưỡng thời gian quy định (ví dụ $< 300\text{ms}$).
* **Throughput (RPS):** Số lượng request hệ thống xử lý được trong 1 giây.
* **Error Rate:** Tỷ lệ lỗi cho phép (mục tiêu $< 1\%$).

---

## 2. Lệnh Chạy k6 Test

```bash
# Chạy script đo tải k6
npm run test:perf
```
