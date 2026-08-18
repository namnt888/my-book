---
title: "Bài 01: Viết Script Playwright Đầu Tiên Từ Con Số 0"
tags:
  - "#playwright"
  - "#bai-hoc"
  - "#tutorial"
date: 2026-08-16
---

# 🎓 Bài 01: Viết Script Playwright Đầu Tiên Từ Con Số 0

> [!NOTE]
> File code thực hành tương ứng: [[tests/e2e/specs/book-management.spec.ts|Book E2E Spec]]
> Page Object liên kết: [[tests/e2e/pages/book.page.ts|BookPage]]

---

## 1. Cấu Trúc 4 Bước Cơ Bản (Arrange - Act - Assert - Teardown)

```typescript
import { test, expect } from '@playwright/test';

test('Kiểm tra tìm kiếm sách hoạt động', async ({ page }) => {
  // 1. Arrange (Mở trang web)
  await page.goto('http://localhost:3000');

  // 2. Act (Tương tác nhập từ khóa tìm kiếm)
  await page.getByTestId('search-input').fill('Clean Code');

  // 3. Assert (Kiểm tra kết quả hiển thị)
  await expect(page.getByRole('heading', { name: /Clean Code/i })).toBeVisible();
});
```

---

## 2. 3 Khái Niệm Cốt Lõi Cần Nắm

### A. Fixture `{ page }` là gì?
Playwright tự động cấp phát một cửa sổ trình duyệt sạch (Browser Context độc lập), không bị dính cookie hay cache từ test trước.

### B. Tại sao luôn cần từ khóa `await`?
Mọi hành động như mở trang, click nút, gõ chữ đều cần thời gian phản hồi. `await` đảm bảo lệnh trước hoàn thành xong mới thực thi lệnh sau.

### C. `expect(...)` (Web-First Assertions)
Tự động thử lại ngầm (Auto-retry) trong 5 giây mà không cần thêm các lệnh `sleep()` bậy bạ:
* `await expect(locator).toBeVisible()`: Kiểm tra phần tử có xuất hiện.
* `await expect(locator).not.toBeVisible()`: Kiểm tra phần tử đã biến mất.
* `await expect(locator).toHaveValue('...')`: Kiểm tra giá trị ô input.

---

## 3. Lệnh Chạy Test Thực Tế

```bash
# Chạy với giao diện đồ họa (Headed Mode để xem robot tự động click)
npx playwright test tests/e2e/specs/book-management.spec.ts --headed

# Mở giao diện tương tác Playwright UI Mode
npm run test:ui
```
