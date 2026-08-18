---
title: "Bảng Theo Dõi Tiến Độ Học Tập & Nhật Ký Daily (Progress Tracker)"
tags:
  - "#progress-tracker"
  - "#tasks"
  - "#heatmap"
  - "#daily-log"
date: 2026-08-18
---

# 📊 Bảng Theo Dõi Tiến Độ Học Tập (Progress Tracker & Daily Goals)

> [!TIP]
> **Cách tích hợp NotebookLM & Obsidian:**
> 1. Mở [notebooklm.google.com](https://notebooklm.google.com) $\rightarrow$ Tạo Notebook mới tên **"Senior QA Playwright Mastery"**.
> 2. Copy toàn bộ nội dung các file markdown trong thư mục `docs/` dán làm Source vào NotebookLM.
> 3. Bấm nút **Generate Audio Overview** để nghe Podcast 2 chuyên gia đàm thoại tiếng Anh về bài học!

---

## 🎯 Mục Tiêu Hôm Nay (Day 1 Target):

- [ ] **Bước 1:** Đọc hiểu [[docs/01-Bai-Hoc-Playwright/01-Playwright-Co-Ban-Tu-Zero|Bài 01: Playwright Từ Zero]] (Nắm vững 4 bước Arrange-Act-Assert, Fixture `{ page }`, `await`, `expect`).
- [ ] **Bước 2:** Đọc hiểu [[docs/01-Bai-Hoc-Playwright/02-TypeScript-Cho-QA|Bài 02: TypeScript Cho QA]] (Interface, Test Data, Async/Await).
- [ ] **Bước 3:** Chạy thử test thực tế bằng lệnh `npm run test:e2e` và `npm run test:ui`.
- [ ] **Bước 4:** Học 2 Word Family tiếng Anh: **ASSERT** và **FLAKY** trong [[docs/07-Hoc-Tieng-Anh-QA/01-Tu-Vung-Mindmap-Hang-Ngay|Tiếng Anh QA]].
- [ ] **Bước 5:** Nạp bài học vào NotebookLM và nghe thử 1 bài Audio Overview podcast.

---

## 📅 Lịch Trình 4 Tuần Đầu (Weekly Sprint Roadmap)

### Tuần 1: Nền Tảng Cốt Lõi (Core Automation & TypeScript)
- [x] Khởi tạo Repository, Web App Quản Lý Sách và Playwright Framework.
- [ ] Hoàn thành Bài 01 & Bài 02 (Locators Hierarchy, Web-First Assertions).
- [ ] Viết kịch bản test UI đầu tiên tự tay không nhìn code mẫu.

### Tuần 2: Page Object Model & Tương Tác Nâng Cao
- [ ] Xây dựng BasePage và kế thừa Page Object cho từng màn hình.
- [ ] Xử lý Modal, Dropdown, Alerts, Upload file và Network Interception (`page.route`).
- [ ] Quản lý Test Data độc lập với Faker.js.

### Tuần 3: BDD Gherkin & AI Prompting
- [ ] Viết kịch bản `.feature` cho luồng nghiệp vụ phức tạp.
- [ ] Dùng AI prompt sinh Step Definitions tự động trong [[docs/08-Prompt-Templates/01-Kho-Prompt-AI-New-Chat|Kho Prompt AI]].
- [ ] Kết nối BDD test runner với Playwright.

### Tuần 4: API Testing & Schema Contract Validation
- [ ] Viết bộ test API tự động kiểm tra CRUD và mã lỗi HTTP 400, 401, 404, 500.
- [ ] Tích hợp Zod Schema Validation đảm bảo API không bị vỡ hợp đồng trong [[docs/04-API-Testing/01-Kiem-Thu-REST-API-Va-Schema|API Testing Guide]].
