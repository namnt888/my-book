---
title: "Cheatsheet: Locators Chuẩn & Kỹ Thuật Debug Playwright"
tags:
  - "#trick-tips"
  - "#cheatsheet"
  - "#locators"
  - "#debug"
date: 2026-08-16
---

# ⚡ Cheatsheet: Locators Chuẩn & Kỹ Thuật Debug

> [!NOTE]
> File cấu hình trung tâm: [[playwright.config.ts|playwright.config.ts]]
> Page Object mẫu: [[tests/e2e/pages/book.page.ts|BookPage]]

---

## 1. Bảng Thứ Tự Ưu Tiên Khi Chọn Locators (Locators Hierarchy)

```typescript
// 1. ƯU TIÊN SỐ 1: Role-based (User-facing & Accessibility)
page.getByRole('button', { name: 'Thêm Sách' });
page.getByRole('heading', { level: 1, name: 'My Book Manager' });

// 2. ƯU TIÊN SỐ 2: Label & Placeholder
page.getByLabel('Mã ISBN');
page.getByPlaceholder('Tìm kiếm theo tiêu đề...');

// 3. ƯU TIÊN SỐ 3: Test ID (Bền vững nhất cho Automation)
page.getByTestId('search-input');
page.getByTestId('book-card-book-1');

// 4. TRÁNH DÙNG: XPath hoặc CSS Selector phức tạp (Dễ gãy khi đổi CSS)
// KHÔNG NÊN: page.locator('div.container > ul > li:nth-child(2) > a');
```

---

## 2. Kỹ Thuật Tránh "Flaky Tests" Khi Đợi API

Không dùng `waitForTimeout(3000)`, hãy đón đầu network response:

```typescript
// Đợi chính xác khi API backend trả về kết quả
const responsePromise = page.waitForResponse(
  (resp) => resp.url().includes('/api/books') && resp.status() === 200
);
await page.getByTestId('search-input').fill('Clean Code');
await responsePromise; // Test sẽ tiếp tục ngay khi API trả về, không trễ 1 mili-giây nào!
```

---

## 3. Mở Trace Viewer Khi Test Bị Fail

Trace Viewer là công cụ điều tra mạnh nhất của Playwright ghi lại DOM, Network và Video từng mili-giây:

```bash
npx playwright show-trace test-results/.../trace.zip
```
