---
title: "Chuẩn Cấu Trúc Thư Mục Test Automation Framework (Senior QA Interview Guide)"
tags:
  - "#architecture"
  - "#playwright"
  - "#folder-structure"
  - "#senior-qa"
date: 2026-08-18
---

# 🏗️ Chuẩn Cấu Trúc Thư Mục Test Automation Framework (Senior QA Architecture)

> [!TIP]
> **Câu hỏi phỏng vấn Senior QA:** *"How do you organize your test repository for a large-scale enterprise project?"*
> Dưới đây là cách trả lời và kiến trúc chuẩn mực mà các Tech Lead / Hiring Manager đánh giá rất cao.

---

## 1. Cấu Trúc Thư Mục Tiêu Chuẩn Quốc Tế (Industry Standard Source Tree)

Trong các dự án lớn, chúng ta kết hợp giữa **Layered Architecture (Phân lớp kỹ thuật)** và **Domain-Driven Grouping (Gom nhóm theo tính năng)**:

```
tests/
├── e2e/                             # UI End-to-End Tests
│   ├── auth/                        # Module Đăng nhập / Phân quyền
│   │   └── login.spec.ts
│   ├── books/                       # Module Quản lý sách
│   │   ├── book-crud.spec.ts
│   │   └── book-search.spec.ts
│   └── shelves/                     # Module Kệ sách
│       └── shelf-filter.spec.ts
│
├── pages/ (hoặc pom/)               # Page Object Model (Tái sử dụng UI Logic)
│   ├── base.page.ts                 # Chứa common actions, waitings, loggers
│   ├── book.page.ts                 # Locators & Actions của màn hình Sách
│   └── components/                  # Reusable Components (Modal, Header, Toast)
│       └── add-book-modal.page.ts
│
├── bdd/                             # BDD Gherkin Testing (Cầu nối Business - QA)
│   ├── features/                    # Các file .feature viết bằng tiếng Anh
│   │   ├── books/book-crud.feature
│   │   └── auth/login.feature
│   └── steps/                       # Step Definitions (.steps.ts) ánh xạ với feature
│       ├── book.steps.ts
│       └── auth.steps.ts
│
├── api/                             # API & Contract Schema Validation Tests
│   ├── books.api.spec.ts            # CRUD endpoints test
│   └── ai.api.spec.ts               # AI endpoints test
│
├── fixtures/                        # Custom Playwright Fixtures (Auth State, DB State)
│   └── auth.fixture.ts
│
├── test-data/                       # Mock data, Factory sinh dữ liệu ngẫu nhiên (Faker.js)
│   └── book-fixtures.json
│
└── performance/                     # k6 Performance & Load Testing Scripts
    └── book-search.k6.js
```

---

## 2. Giải Đáp Các Thắc Mắc Kiến Trúc Trọng Tâm

### Q1: Tại sao lại tách riêng folder `bdd/` với `e2e/`?
* **`e2e/` (Developer & QA-Centric):** Viết bằng TypeScript thuần (`.spec.ts`). Ưu điểm: Tốc độ viết nhanh, linh hoạt tối đa, debug trực tiếp không qua lớp trung gian.
* **`bdd/` (Business & PO-Centric):** Viết bằng ngôn ngữ tự nhiên Gherkin (`.feature`). Ưu điểm: Đóng vai trò là **Living Documentation** (tài liệu sống) giúp Product Owner, Business Analyst và Manual QA cùng đọc hiểu và xác nhận nghiệp vụ.

### Q2: Có nên gom `.feature` và `step.ts` vào chung 1 folder tính năng không?
* **Khuyến nghị chuẩn:** Nên tách thành `bdd/features/{module}/` và `bdd/steps/{module}/`.
* **Lý do:** Một step definition (ví dụ: `Given the user is on the homepage`) có thể được **tái sử dụng cho hàng chục file `.feature` khác nhau**. Nếu để chung vào từng folder nhỏ sẽ dẫn đến trùng lặp code step definition (Duplicate Step Definitions Error).

---

## 3. Cách Trả Lời Phỏng Vấn Chuẩn Senior (Model Answer in English)

> *"In our test automation framework, I adhere to a clean separation of concerns:*
> 1. **Pages Layer (`pages/`):** Encapsulates UI selectors and low-level DOM interactions using the Page Object Model.
> 2. **Test Specs Layer (`e2e/` & `api/`):** Organized by business domains (e.g., `books`, `auth`, `shelves`) focusing strictly on business assertions without hardcoded selectors.
> 3. **BDD Layer (`bdd/`):** Serves as living documentation for cross-functional alignment between QA, Developers, and Product Owners.
> 4. **Fixtures & Data Layer:** Manages isolated test states and dynamic test data generation to ensure tests remain independent, thread-safe, and zero-flaky."*
