---
title: "Bài 02: TypeScript Cho QA (Từ Con Số 0)"
tags:
  - "#typescript"
  - "#bai-hoc"
  - "#playwright"
date: 2026-08-16
---

# 📘 Bài 02: TypeScript Cho Automation QA (Từ Con Số 0 Đến Master)

> [!TIP]
> **Tại sao cần học TypeScript?**
> - TypeScript mang lại tính năng Auto-complete (gõ code tới đâu gợi ý tới đó).
> - Phát hiện lỗi sai kiểu dữ liệu ngay lập tức trước khi chạy test.

---

## 1. Các Kiểu Dữ Liệu Hay Dùng Trong Test

```typescript
// Kiểu cơ bản
const bookTitle: string = "Clean Code";
const bookRating: number = 5;
const isAvailable: boolean = true;

// Định nghĩa cấu trúc Test Data bằng Interface
interface CreateBookPayload {
  title: string;
  author: string;
  isbn: string;
  shelfId: 'tech' | 'business' | 'reading' | 'completed';
  tags?: string[]; // Dấu ? nghĩa là không bắt buộc
}

const testData: CreateBookPayload = {
  title: "Building Microservices",
  author: "Sam Newman",
  isbn: "9781492034025",
  shelfId: "tech",
};
```

---

## 2. Ứng Dụng TypeScript Vào Page Object Model (POM)

```typescript
import { Page, Locator, expect } from '@playwright/test';

export class BookPage {
  readonly page: Page;
  readonly searchInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.getByTestId('search-input');
  }

  async search(query: string): Promise<void> {
    await this.searchInput.fill(query);
  }
}
```
