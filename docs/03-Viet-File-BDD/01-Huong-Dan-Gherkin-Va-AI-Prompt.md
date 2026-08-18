---
title: "Hướng Dẫn Viết File BDD Gherkin & Prompt AI Sinh Code"
tags:
  - "#bdd"
  - "#gherkin"
  - "#ai-prompt"
date: 2026-08-16
---

# 🥒 Hướng Dẫn Viết BDD Gherkin & Prompt AI Sinh Code

> [!NOTE]
> File BDD thực tế: [[tests/bdd/features/book-crud.feature|Book CRUD Feature]]
> Step Definitions: [[tests/bdd/steps/book.steps.ts|Book Steps]]

---

## 1. Cấu Trúc File Feature Chuẩn (Given - When - Then)

* **Feature:** Mô tả tính năng tổng quan theo góc nhìn người dùng / Business.
* **Scenario:** Kịch bản kiểm thử cụ thể.
  * **Given (Bối cảnh):** Trạng thái ban đầu trước khi hành động.
  * **When (Hành động):** Tác động của người dùng (click, nhập liệu, scan).
  * **Then (Kết quả mong đợi):** Trạng thái sau hành động.

```gherkin
Feature: Quản lý sách thông minh
  Scenario: Quét mã ISBN và tự động điền form
    Given người dùng đang ở trang chủ
    When người dùng mở modal "Thêm Sách"
    And người dùng quét mã ISBN "9780132350884"
    And người dùng bấm nút "AI Điền Form"
    Then ô tiêu đề phải chứa "Clean Code"
    And nội dung tóm tắt được AI tạo thành công
```

---

## 2. Mẫu Prompt AI Chuyển Đổi Gherkin Sang Playwright Script

Dán đoạn sau vào ChatGPT / Claude / Cursor:

```text
Act as a Senior QA Automation Architect.
Given this Gherkin feature:
[DÁN NỘI DUNG SCENARIO GHERKIN VÀO ĐÂY]

Generate a clean Playwright TypeScript Step Definition:
1. Use Page Object Model.
2. Use User-facing locators (getByRole, getByTestId).
3. Include web-first assertions (expect(..).toBeVisible()).
```
