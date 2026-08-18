# 📚 My Book - Smart AI Book Manager & Senior QA Automation Hub

[![Playwright Tests](https://github.com/namnt888/my-book/actions/workflows/playwright-e2e.yml/badge.svg)](https://github.com/namnt888/my-book/actions)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue.svg)
![Playwright](https://img.shields.io/badge/Playwright-1.50-green.svg)
![Next.js](https://img.shields.io/badge/Next.js-14.2-black.svg)
![k6](https://img.shields.io/badge/k6-Load%20Testing-purple.svg)

> **Dự án kết hợp 3 trong 1:**
> 1. **Fullstack Web App:** Ứng dụng quản lý kệ sách cá nhân với **Google Gemini AI** (Quét mã ISBN/QR $\rightarrow$ Tự động trích xuất thông tin, tóm tắt nội dung và tạo bìa AI).
> 2. **Obsidian Learning & Interview Hub (`docs/`):** Hệ thống tài liệu BDD/Gherkin, Playwright Cheatsheet, k6, CI/CD, 50+ câu hỏi phỏng vấn Senior QA (chuẩn Obsidian Backlinks & Dataview).
> 3. **Senior Test Automation Framework (`tests/`):** Khung kiểm thử tự động toàn diện với Page Object Model (POM), BDD Gherkin, API Schema Validation, k6 Load Testing và GitHub Actions CI/CD Quality Gates.

---

## 🏗️ Kiến Trúc Hệ Thống (System Architecture)

```
my-book/
├── docs/                        # Obsidian Knowledge Hub (Tips, BDD, CI/CD, Interview Vault)
├── src/                         # Next.js Fullstack Web Application
│   ├── app/                     # UI Pages, Modals, Books & Shelf Management
│   ├── app/api/                 # RESTful APIs (Books CRUD, Shelves, Gemini AI, Reset DB)
│   └── lib/                     # Database client & Gemini AI SDK
├── tests/                       # Playwright Test Automation Framework
│   ├── e2e/                     # UI E2E Tests (Page Object Model)
│   ├── bdd/                     # BDD Gherkin Features & Step Definitions
│   ├── api/                     # REST API & Contract Schema Testing (Zod)
│   └── performance/             # k6 Load & Stress Testing Scripts
└── .github/workflows/           # CI/CD Quality Gate Pipeline
```

---

## ⚡ Hướng Dẫn Chạy Cục Bộ (Local Quick Start)

### 1. Cài đặt thư viện
```bash
npm install
```

### 2. Chạy ứng dụng Web (Next.js)
```bash
npm run dev
# Mở trình duyệt tại: http://localhost:3000
```

### 3. Chạy Playwright Automation Test Suites
```bash
# Cài đặt trình duyệt Playwright (chỉ cần chạy lần đầu)
npx playwright install chromium

# Chạy toàn bộ E2E UI Tests
npm run test:e2e

# Chạy REST API Tests (tốc độ cao)
npm run test:api

# Chạy giao diện tương tác Playwright UI Mode
npm run test:ui

# Xem báo cáo HTML Test Report
npm run test:report
```

### 4. Chạy k6 Performance Test
```bash
npm run test:perf
```

---

## 📖 Mở Obsidian Knowledge Hub
Mở ứng dụng **Obsidian** và chọn **Open folder as vault** trỏ vào thư mục:
`my-book/docs/`
Mở file `dashboard.md` để xem toàn bộ sơ đồ học tập, cheat-sheets, và ngân hàng câu hỏi phỏng vấn có liên kết 2 chiều với mã nguồn!
