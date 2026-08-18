---
title: "CI/CD GitHub Actions & Test Quality Gates"
tags:
  - "#devops"
  - "#cicd"
  - "#quality-gates"
date: 2026-08-16
---

# 🚀 CI/CD GitHub Actions & Quality Gates

> [!NOTE]
> File cấu hình workflow: [[.github/workflows/playwright-e2e.yml|GitHub Actions Workflow]]

---

## 1. Quality Gates Là Gì?

Quality Gate là chốt chặn tự động trên CI/CD:
* Mỗi khi Developer tạo **Pull Request (PR)**, GitHub Actions tự động kích hoạt Playwright chạy toàn bộ test.
* Nếu có bất kỳ test case nào fail $\rightarrow$ Nút Merge PR bị khóa tự động, bảo vệ an toàn cho branch `main`.

---

## 2. Các Bước Cấu Hình Workflow

1. Cài đặt Node.js & dependencies (`npm ci`).
2. Cài đặt Playwright browser driver (`npx playwright install --with-deps chromium`).
3. Chạy test và tự động upload HTML Report làm Artifact lưu trữ 14 ngày.
