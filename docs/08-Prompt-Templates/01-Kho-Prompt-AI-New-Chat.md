---
title: "Kho Prompt AI Mẫu Tái Sử Dụng (Reusable AI Prompts for New Chats)"
tags:
  - "#prompts"
  - "#ai-qa"
  - "#templates"
  - "#quickstart"
date: 2026-08-18
---

# 🪄 Kho Prompt AI Mẫu Tái Sử Dụng Khi Mở Chat Mới

> [!TIP]
> **Cách sử dụng:** Khi bắt đầu một phiên chat mới với bất kỳ AI nào (Claude, ChatGPT, Cursor, Gemini, Antigravity), bạn chỉ cần copy một trong các mẫu prompt bên dưới và dán vào.

---

## 1. 🚀 Prompt 01: Thiết Lập Ngữ Cảnh Nhanh Cho New Chat (Instant Context)

```text
Tôi đang làm việc trên repository "My Book" (namnt888/my-book).
Bối cảnh dự án:
- Ứng dụng: Fullstack Smart Book Management (Next.js 14, Tailwind Flat Material, Google Gemini AI).
- Mục tiêu cá nhân: Tôi đang chuyển đổi từ Manual QA lên Senior Automation QA Engineer.
- Framework: Playwright (TypeScript) theo mô hình Page Object Model (POM), BDD Gherkin, API Testing (Zod Schema), k6 Performance và CI/CD GitHub Actions.
- Tài liệu kiến thức: Hệ thống Obsidian Vault trong thư mục docs/ có liên kết 2 chiều với code trong tests/.

Quy chuẩn làm việc:
1. Luôn bảo tồn các thuộc tính `data-testid` trên UI components.
2. Tuyệt đối không dùng `sleep()` hay `waitForTimeout()`, luôn dùng Web-first assertions.
3. Đảm bảo toàn bộ test case luôn xanh khi chạy `npm run test:all`.
4. Hướng dẫn tôi bằng tiếng Việt kết hợp tiếng Anh chuyên ngành Senior QA.

Hôm nay tôi muốn bạn hỗ trợ tôi công việc sau: [GÕ YÊU CẦU CỦA BẠN VÀO ĐÂY]
```

---

## 2. 🥒 Prompt 02: Sinh Kịch Bản BDD Gherkin Chuẩn Quốc Tế Từ Requirement

```text
Act as a Lead Quality Engineer in an Agile SaaS team.
I have the following feature requirement:
---------------------------------------------
[DÁN YÊU CẦU TÍNH NĂNG HOẶC USER STORY VÀO ĐÂY]
---------------------------------------------

Please generate:
1. Gherkin Feature file (.feature) in standard English (Given - When - Then).
2. Include @smoke, @regression tags.
3. Include positive scenarios and negative/edge cases using Scenario Outline & Examples.
4. Ensure scenarios focus on user behavior rather than technical implementation details.
```

---

## 3. 🎭 Prompt 03: Chuyển Đổi Gherkin Sang Playwright Step Definition & POM

```text
Act as a Senior Test Automation Architect.
Given the following Gherkin Scenario:
---------------------------------------------
[DÁN ĐOẠN GHERKIN SCENARIO VÀO ĐÂY]
---------------------------------------------

Generate:
1. The corresponding Page Object Model (TypeScript) with locators (getByRole, getByTestId).
2. The Playwright Step Definition with async/await and web-first assertions (expect(..).toBeVisible()).
3. Provide clean comments explaining the design choices.
```

---

## 4. 🛠️ Prompt 04: Phân Tích Lỗi CI/CD & Khắc Phục Flaky Test

```text
Act as a Senior QA Automation Architect specializing in Playwright & CI/CD.
My Playwright test failed on CI with the following error log:
---------------------------------------------
[DÁN ERROR STACK TRACE HOẶC LOG TEST FAIL VÀO ĐÂY]
---------------------------------------------

Please analyze:
1. What is the root cause of this failure (Race condition, Selector mismatch, Test data collision, Network delay)?
2. How to fix it permanently to achieve 0% flakiness?
3. Provide the refactored code.
```
