import { test, expect } from '@playwright/test';
import { BookPage } from '../pages/book.page';

test.describe.serial('Book Management E2E Test Suite', () => {
  let bookPage: BookPage;

  test.beforeEach(async ({ page, request }) => {
    // Reset test database về trạng thái chuẩn trước mỗi test run
    await request.post('/api/test/reset');

    bookPage = new BookPage(page);
    await bookPage.navigate('/');
  });

  test('TC01 - Hiển thị trang chủ và danh sách sách mặc định', async ({ page }) => {
    await expect(bookPage.appTitle).toHaveText('My Book Manager');
    await expect(page.getByRole('heading', { name: /Clean Code/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Atomic Habits/i })).toBeVisible();
  });

  test('TC02 - Tìm kiếm sách theo từ khóa', async ({ page }) => {
    await bookPage.searchBook('Data-Intensive');
    await expect(page.getByRole('heading', { name: /Data-Intensive/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Clean Code/i })).toHaveCount(0);
  });

  test('TC03 - Lọc sách theo Kệ sách (Shelf filter)', async ({ page }) => {
    await bookPage.selectShelfFilter('business');
    await expect(page.getByRole('heading', { name: /Atomic Habits/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Clean Code/i })).toHaveCount(0);
  });

  test('TC04 - Thêm sách mới bằng phương thức thủ công', async ({ page }) => {
    await bookPage.openAddModal();
    await bookPage.fillBookForm({
      title: 'Pragmatic Programmer 20th Anniversary',
      author: 'David Thomas & Andrew Hunt',
      shelfId: 'tech',
      summary: 'Kinh nghiệm thực tiễn đúc kết dành cho các kỹ sư phần mềm chuyên nghiệp.',
      tags: 'Software, Career',
    });

    // Verify sách mới xuất hiện trên danh sách
    await expect(page.getByRole('heading', { name: /Pragmatic Programmer/i })).toBeVisible();
    await expect(page.getByText('David Thomas & Andrew Hunt')).toBeVisible();
  });

  test('TC05 - Quét ISBN và AI tự động trích xuất thông tin', async ({ page }) => {
    await bookPage.openAddModal();
    await bookPage.extractWithAi('9780132350884');

    // Verify AI đã tự động điền form
    await expect(bookPage.inputTitle).toHaveValue(/Clean Code/i);
    await expect(bookPage.inputAuthor).toHaveValue(/Robert C. Martin/i);
    await expect(bookPage.textareaSummary).not.toBeEmpty();
  });

  test('TC06 - Đổi kệ sách (Move Shelf)', async ({ page }) => {
    // Sách ban đầu ở kệ Tech
    const changeShelfSelect = page.getByTestId('change-shelf-select-book-1');
    await changeShelfSelect.selectOption('completed');

    // Chuyển tab sang Đã Đọc Xong và kiểm tra
    await bookPage.selectShelfFilter('completed');
    await expect(page.getByRole('heading', { name: /Clean Code/i })).toBeVisible();
  });
});
