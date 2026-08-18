---
title: "Bản Đồ Học Tập Senior QA & Playwright Automation Mastery Hub"
tags:
  - "#dashboard"
  - "#roadmap"
  - "#playwright"
  - "#senior-qa"
date: 2026-08-18
---

# 🚀 Senior QA & Playwright Automation Hub (Dashboard Tổng Quan)

> [!TIP]
> **Hướng Dẫn Sử Dụng Vault:**
> Đây là trang điều hướng trung tâm. Toàn bộ kiến thức được phân thành **8 trụ cột chính** với liên kết 2 chiều trực tiếp tới mã nguồn thực tế trong repo.

---

## ⚡ Quick Navigation (8 Trụ Cột Học Tập & Tra Cứu)

```mermaid
graph TD
  Root[00-Dashboard.md] --> C1[01. Bài Học Playwright]
  Root --> C2[02. Trick & Tips]
  Root --> C3[03. Hướng Dẫn BDD]
  Root --> C4[04. API Testing]
  Root --> C5[05. DevOps & k6]
  Root --> C6[06. Phỏng Vấn Senior]
  Root --> C7[07. Tiếng Anh QA]
  Root --> C8[08. Prompt Templates]
```

| STT | Trụ Cột / Thư Mục | Nội Dung Trọng Tâm | Link Mở Nhanh 1-Click |
| :---: | :--- | :--- | :--- |
| **00** | **🎯 Tiến Độ Học Tập** | Checklist hàng ngày, Streak, Hướng dẫn NotebookLM | [[docs/00-Progress-Tracker\|Mở 00-Progress-Tracker]] |
| **01** | **📁 01-Bai-Hoc-Playwright** | Bài 01: Playwright Từ Zero (Arrange-Act-Assert, Fixture, Await) | [[docs/01-Bai-Hoc-Playwright/01-Playwright-Co-Ban-Tu-Zero\|Mở Bài 01 Playwright]] |
| **01** | **📁 01-Bai-Hoc-Playwright** | Bài 02: TypeScript Cho QA (Interface, Types, Async/Await) | [[docs/01-Bai-Hoc-Playwright/02-TypeScript-Cho-QA\|Mở Bài 02 TypeScript]] |
| **02** | **📁 02-Trick-Va-Tips** | Cheatsheet Locators Chuẩn, Auto-Waiting, Trace Viewer | [[docs/02-Trick-Va-Tips/01-Cheatsheet-Locators-Va-Debug\|Mở 01-Cheatsheet]] |
| **02** | **📁 02-Trick-Va-Tips** | Chuẩn Cấu Trúc Thư Mục Test Automation Framework | [[docs/02-Trick-Va-Tips/02-Chuan-Cau-Truc-Thu-Muc-Playwright\|Mở 02-Test Architecture]] |
| **03** | **📁 03-Viet-File-BDD** | Hướng dẫn viết Gherkin Feature & AI Prompt sinh code Step Def | [[docs/03-Viet-File-BDD/01-Huong-Dan-Gherkin-Va-AI-Prompt\|Mở 01-BDD Guide]] |
| **04** | **📁 04-API-Testing** | Kiểm thử REST API & JSON Schema Contract Testing (Zod) | [[docs/04-API-Testing/01-Kiem-Thu-REST-API-Va-Schema\|Mở 01-API Testing]] |
| **05** | **📁 05-DevOps-CI-CD-Va-k6** | GitHub Actions Pipeline & Quality Gates tự động chặn PR lỗi | [[docs/05-DevOps-CI-CD-Va-k6/01-GitHub-Actions-Quality-Gates\|Mở 01-CI/CD Guide]] |
| **05** | **📁 05-DevOps-CI-CD-Va-k6** | Kiểm thử hiệu năng & đo tải hệ thống bằng k6 (P95 latency) | [[docs/05-DevOps-CI-CD-Va-k6/02-Kiem-Thu-Hieu-Nang-k6\|Mở 02-k6 Guide]] |
| **06** | **📁 06-Phong-Van-Senior-QA**| 50+ Câu Hỏi Phỏng Vấn Tech (Flaky tests, Metrics, Shift-left) | [[docs/06-Phong-Van-Senior-QA/01-50-Cau-Hoi-Phong-Van-Senior\|Mở 01-Tech Interview]] |
| **06** | **📁 06-Phong-Van-Senior-QA**| Phỏng vấn Behavioral bằng phương pháp STAR & Xử lý xung đột | [[docs/06-Phong-Van-Senior-QA/02-Bi-Quyet-Tra-Loi-STAR-Va-Behavioral\|Mở 02-STAR Behavioral]] |
| **07** | **📁 07-Hoc-Tieng-Anh-QA** | Mindmap Word Family (Assert, Flaky), Phiên âm, Daily Standup | [[docs/07-Hoc-Tieng-Anh-QA/01-Tu-Vung-Mindmap-Hang-Ngay\|Mở 01-English QA]] |
| **08** | **📁 08-Prompt-Templates** | Kho 4 Prompt AI Mẫu copy-paste cho New Chat tức thì | [[docs/08-Prompt-Templates/01-Kho-Prompt-AI-New-Chat\|Mở 01-Prompt AI]] |

---

## 🔗 Liên Kết Trực Tiếp Vào Source Code Repository

- **UI Tests & POM:** [[tests/e2e/pages/base.page.ts|BasePage]] | [[tests/e2e/pages/book.page.ts|BookPage]] | [[tests/e2e/specs/book-management.spec.ts|Book E2E Spec]]
- **BDD Features & Steps:** [[tests/bdd/features/book-crud.feature|Book Gherkin Feature]] | [[tests/bdd/steps/book.steps.ts|Book Step Definitions]]
- **API Test Suite:** [[tests/api/book-api.spec.ts|Book REST API Specs]]
- **k6 Load Script:** [[tests/performance/book-search.k6.js|k6 Load Test Script]]
- **CI/CD Pipeline:** [[.github/workflows/playwright-e2e.yml|GitHub Actions Workflow]]
- **Web App Code:** [[src/app/page.tsx|Page UI]] | [[src/lib/gemini.ts|Gemini AI Helper]] | [[src/lib/db.ts|Database Client]]
