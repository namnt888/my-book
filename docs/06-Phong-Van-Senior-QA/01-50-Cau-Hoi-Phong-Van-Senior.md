---
title: "50+ Câu Hỏi Phỏng Vấn Senior Automation QA (Technical & Architectural)"
tags:
  - "#interview"
  - "#senior-qa"
  - "#architecture"
  - "#playwright"
  - "#english-qa"
date: 2026-08-18
---

# 🎯 50+ Câu Hỏi Phỏng Vấn Senior Automation QA (Technical & Architectural)

> [!TIP]
> **Quy tắc vàng của Senior:** Đừng chỉ trả lời *"HOW" (Tôi dùng Playwright click nút)*, hãy luôn nhấn mạnh *"WHY" (Lý do chọn kiến trúc đó, đánh giá rủi ro, tối ưu tốc độ CI/CD và ROI cho doanh nghiệp)*.

---

## 🏛️ PHẦN 1: KIẾN TRÚC FRAMEWORK & PLAYWRIGHT CHUYÊN SÂU

### Q1: How do you design a robust and scalable test automation framework from scratch?
**Trả lời mẫu (English):**
> *"I architect frameworks based on 5 pillars:*
> 1. **Maintainability (POM & Components):** Separate UI locators from test logic using Page Object Model and reusable UI components.
> 2. **Execution Speed:** Leverage Playwright's `storageState` for session reuse, avoiding repetitive UI logins and saving up to 70% execution time.
> 3. **Reliability & 0% Flakiness:** Strictly use Web-first assertions (`toBeVisible()`) and network-aware synchronization (`waitForResponse()`) instead of arbitrary hard sleeps.
> 4. **Data Isolation:** Ensure every test runs in an independent context with dedicated synthetic test data generated via factories (Faker.js) and isolated DB transactions.
> 5. **CI/CD Quality Gates:** Run parallel headless tests on GitHub Actions, automatically capturing Tracing, Video, and HTML reports upon failures."*

---

### Q2: How do you handle and eliminate Flaky Tests in CI/CD pipelines?
**Trả lời mẫu:**
> *"Flaky tests destroy developer trust in CI/CD. My systematic 5-step mitigation approach:*
> 1. **Root-Cause Analysis:** Download Playwright's `trace.zip` from CI artifacts and inspect DOM snapshots, network waterfall, and console logs.
> 2. **Eliminate Race Conditions:** Replace any `sleep()` with state-driven or network-driven promises (`page.waitForResponse`).
> 3. **Strict Locators:** Avoid brittle XPath or dynamic CSS classes. Use user-facing locators (`getByRole`, `getByTestId`).
> 4. **Data Pollution Check:** Ensure tests never share global mutable state.
> 5. **Quarantine Strategy:** Isolate persistent flaky tests into a quarantine pipeline so they don't block release gates while being fixed."*

---

### Q3: When should you use API Testing vs UI E2E Testing?
**Bảng so sánh & Chiến lược Test Trophy:**
| Tiêu Chí | API Testing (Playwright `request`) | UI E2E Testing (Playwright `page`) |
| :--- | :--- | :--- |
| **Tốc độ thực thi** | Siêu nhanh ($< 50\text{ms}$ / test) | Trung bình ($1\text{s} - 3\text{s}$ / test) |
| **Độ ổn định** | 99.9% không bị flaky bởi layout/animation | Phụ thuộc vào DOM rendering & Browser |
| **Mục đích** | Business logic, Data integrity, Error codes, Schema validation | User journey, Visual layout, End-to-end integration |
| **Chiến lược tối ưu (Hybrid)** | Dùng API để chuẩn bị data (Seed user, tạo sách) $\rightarrow$ Dùng UI để verify bước cuối cùng! |

---

### Q4: How does Playwright differ from Selenium and Cypress?
* **So với Selenium:** Playwright giao tiếp trực tiếp qua **Chrome DevTools Protocol (CDP)** và WebSocket (không qua WebDriver HTTP server trung gian), mang lại tốc độ cực nhanh, auto-waiting tự nhiên và hỗ trợ multi-tab/multi-window.
* **So với Cypress:** Playwright chạy ngoài process của trình duyệt nên hỗ trợ đa ngôn ngữ, multi-tab, iframe thực sự, chạy song song nhiều browser instances native mà không bị giới hạn kiến trúc.

---

## 📊 PHẦN 2: QUALITY METRICS & SHIFT-LEFT STRATEGY

### Q5: What quality metrics do you track and present to Engineering Leadership?
```mermaid
graph LR
  A[Quality Metrics] --> B[Defect Escape Rate < 5%]
  A --> C[MTTR - Mean Time to Resolution]
  A --> D[CI Pass Rate > 98%]
  A --> E[Regression Cycle Time < 15 mins]
```

1. **Defect Escape Rate (DER):** $\frac{\text{Bugs lọt lên Production}}{\text{Tổng số Bugs}} \times 100\%$ (Mục tiêu: $< 5\%$).
2. **Mean Time to Resolution (MTTR):** Thời gian trung bình từ khi phát hiện incident đến khi hotfix thành công.
3. **Flaky Test Rate:** Tỷ lệ test case chập chờn trên CI (Mục tiêu: $< 1\%$).
4. **Automation Coverage:** Tỷ lệ các luồng quan trọng (Critical Path) được bảo vệ bằng automated test.

---

### Q6: How do you implement "Shift-Left Testing" in practice?
> *"Shift-Left means preventing bugs before code is written:*
> - **Refinement:** QA đặt câu hỏi về edge cases, validation rules và bảo mật ngay khi BA/PO đưa ra User Story.
> - **BDD (3 Amigos):** QA, Dev và PO thống nhất kịch bản nghiệp vụ bằng file Gherkin `.feature`.
> - **Contract-First:** Viết API schema test ngay khi có Swagger/OpenAPI spec trước khi dev hoàn thiện giao diện."*
