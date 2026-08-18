import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class BookPage extends BasePage {
  // Locators
  readonly appTitle: Locator;
  readonly searchInput: Locator;
  readonly addBookModalBtn: Locator;
  readonly addBookModal: Locator;
  readonly inputIsbn: Locator;
  readonly btnAiAutoExtract: Locator;
  readonly aiStatusMsg: Locator;
  readonly inputTitle: Locator;
  readonly inputAuthor: Locator;
  readonly selectShelf: Locator;
  readonly textareaSummary: Locator;
  readonly inputTags: Locator;
  readonly btnSubmitBook: Locator;
  readonly booksGrid: Locator;

  constructor(page: Page) {
    super(page);
    this.appTitle = page.getByTestId('app-title');
    this.searchInput = page.getByTestId('search-input');
    this.addBookModalBtn = page.getByTestId('add-book-modal-btn');
    this.addBookModal = page.getByTestId('add-book-modal');
    this.inputIsbn = page.getByTestId('input-isbn');
    this.btnAiAutoExtract = page.getByTestId('btn-ai-auto-extract');
    this.aiStatusMsg = page.getByTestId('ai-status-msg');
    this.inputTitle = page.getByTestId('input-title');
    this.inputAuthor = page.getByTestId('input-author');
    this.selectShelf = page.getByTestId('select-shelf');
    this.textareaSummary = page.getByTestId('textarea-summary');
    this.inputTags = page.getByTestId('input-tags');
    this.btnSubmitBook = page.getByTestId('btn-submit-book');
    this.booksGrid = page.getByTestId('books-grid');
  }

  async openAddModal() {
    await this.addBookModalBtn.click();
    await expect(this.addBookModal).toBeVisible();
  }

  async searchBook(query: string) {
    const responsePromise = this.page.waitForResponse(
      (resp) => resp.url().includes('q=') && resp.status() === 200
    );
    await this.searchInput.fill(query);
    await responsePromise;
  }

  async fillBookForm(data: {
    title: string;
    author: string;
    shelfId?: string;
    summary?: string;
    tags?: string;
  }) {
    await this.inputTitle.fill(data.title);
    await this.inputAuthor.fill(data.author);
    if (data.shelfId) await this.selectShelf.selectOption(data.shelfId);
    if (data.summary) await this.textareaSummary.fill(data.summary);
    if (data.tags) await this.inputTags.fill(data.tags);
    await this.btnSubmitBook.click();
  }

  async extractWithAi(isbnOrTitle: string) {
    await this.inputIsbn.fill(isbnOrTitle);
    await this.btnAiAutoExtract.click();
    await expect(this.aiStatusMsg).toBeVisible();
  }

  async selectShelfFilter(shelfId: string) {
    const responsePromise = this.page.waitForResponse(
      (resp) => resp.url().includes('shelfId=') && resp.status() === 200
    );
    await this.page.getByTestId(`shelf-tab-${shelfId}`).click();
    await responsePromise;
  }
}
