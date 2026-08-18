import { test, expect } from '@playwright/test';
import { z } from 'zod';

const BookSchema = z.object({
  id: z.string(),
  title: z.string(),
  author: z.string(),
  isbn: z.string(),
  shelfId: z.string(),
  shelfName: z.string(),
  summary: z.string().optional(),
  tags: z.array(z.string()).optional(),
  rating: z.number().optional(),
  addedAt: z.string(),
});

test.describe('Book REST API Suite (Isolated & Thread-Safe)', () => {
  test('1. GET /api/books - Trả về danh sách và validate JSON Schema Contract', async ({ request }) => {
    const response = await request.get('/api/books');
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.success).toBe(true);
    expect(Array.isArray(body.data)).toBe(true);

    const validation = z.array(BookSchema).safeParse(body.data);
    expect(validation.success).toBe(true);
  });

  test('2. CRUD Lifecycle: Tạo, Đọc chi tiết, Sửa kệ và Xóa sách cô lập', async ({ request }) => {
    // A. Create
    const createRes = await request.post('/api/books', {
      data: {
        title: 'Building Microservices 2nd Edition',
        author: 'Sam Newman',
        isbn: '9781492034025',
        shelfId: 'tech',
        summary: 'Kiến trúc hướng vi dịch vụ toàn diện từ thiết kế đến vận hành.',
        tags: ['Microservices', 'Architecture', 'Cloud'],
        rating: 5,
      },
    });
    expect(createRes.status()).toBe(201);
    const createdBody = await createRes.json();
    const bookId = createdBody.data.id;
    expect(bookId).toBeDefined();

    // B. Read Detail
    const getRes = await request.get(`/api/books/${bookId}`);
    expect(getRes.status()).toBe(200);
    const getBody = await getRes.json();
    expect(getBody.data.title).toBe('Building Microservices 2nd Edition');

    // C. Update / Patch
    const patchRes = await request.patch(`/api/books/${bookId}`, {
      data: { shelfId: 'completed' },
    });
    expect(patchRes.status()).toBe(200);
    const patchBody = await patchRes.json();
    expect(patchBody.data.shelfId).toBe('completed');

    // D. Delete
    const deleteRes = await request.delete(`/api/books/${bookId}`);
    expect(deleteRes.status()).toBe(200);

    // Verify Deleted
    const verifyRes = await request.get(`/api/books/${bookId}`);
    expect(verifyRes.status()).toBe(404);
  });

  test('3. POST /api/ai/generate - Test endpoint AI phân tích sách', async ({ request }) => {
    const response = await request.post('/api/ai/generate', {
      data: { isbn: '9780132350884' },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.success).toBe(true);
    expect(body.data.title).toContain('Clean Code');
  });
});
