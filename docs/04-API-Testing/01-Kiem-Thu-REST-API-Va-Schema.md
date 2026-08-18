---
title: "Kiểm Thử REST API & JSON Schema Contract Testing"
tags:
  - "#api-testing"
  - "#rest-api"
  - "#schema-contract"
date: 2026-08-16
---

# 🌐 Kiểm Thử REST API & JSON Schema Contract

> [!NOTE]
> File API Test thực tế: [[tests/api/book-api.spec.ts|Book API Specs]]

---

## 1. Tại Sao Senior QA Phải Biết Test API Bằng Playwright?

* **Siêu nhanh:** Chạy 50+ API test chỉ tốn dưới 1 giây (vì không cần mở trình duyệt).
* **Kiểm tra hợp đồng (Contract Testing):** Đảm bảo backend không âm thầm đổi kiểu dữ liệu trả về làm sập frontend.

---

## 2. Code Mẫu Schema Validation Bằng Zod

```typescript
import { test, expect } from '@playwright/test';
import { z } from 'zod';

const BookSchema = z.object({
  id: z.string(),
  title: z.string().min(1),
  isbn: z.string(),
  shelfId: z.string(),
});

test('GET /api/books - Validate Schema', async ({ request }) => {
  const res = await request.get('/api/books');
  expect(res.status()).toBe(200);
  
  const body = await res.json();
  const validation = z.array(BookSchema).safeParse(body.data);
  expect(validation.success).toBe(true);
});
```
