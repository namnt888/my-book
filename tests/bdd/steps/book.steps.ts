import { Page, expect } from '@playwright/test';
import { BookPage } from '../../e2e/pages/book.page';

/**
 * Step Definitions for BDD Gherkin Feature
 * Directly mapped to tests/bdd/features/book-crud.feature
 */

export class BookSteps {
  private bookPage: BookPage;

  constructor(page: Page) {
    this.bookPage = new BookPage(page);
  }

  // Background
  async givenUserNavigatesToHomepage() {
    await this.bookPage.navigate('/');
  }

  // Smoke Scenario
  async thenPageTitleShouldBe(expectedTitle: string) {
    await expect(this.bookPage.appTitle).toHaveText(expectedTitle);
  }

  async thenDefaultCatalogShouldBeVisible() {
    await expect(this.bookPage.page.getByRole('heading', { name: /Clean Code/i })).toBeVisible();
    await expect(this.bookPage.page.getByRole('heading', { name: /Atomic Habits/i })).toBeVisible();
  }

  // AI Scan Scenario
  async whenUserOpensAddBookModal() {
    await this.bookPage.openAddModal();
  }

  async whenUserEntersIsbnOrKeyword(input: string) {
    await this.bookPage.inputIsbn.fill(input);
  }

  async whenUserClicksAiAutoFill() {
    await this.bookPage.btnAiAutoExtract.click();
    await expect(this.bookPage.aiStatusMsg).toBeVisible();
  }

  async thenTitleFieldContains(expectedTitle: string) {
    await expect(this.bookPage.inputTitle).toHaveValue(new RegExp(expectedTitle, 'i'));
  }

  async thenAuthorFieldContains(expectedAuthor: string) {
    await expect(this.bookPage.inputAuthor).toHaveValue(new RegExp(expectedAuthor, 'i'));
  }

  // CRUD Scenario
  async whenUserFillsManualBookForm(title: string, author: string, shelfId: string) {
    await this.bookPage.inputTitle.fill(title);
    await this.bookPage.inputAuthor.fill(author);
    await this.bookPage.selectShelf.selectOption(shelfId);
    await this.bookPage.btnSubmitBook.click();
  }

  async thenBookShouldBeVisibleInCatalog(title: string) {
    await expect(this.bookPage.page.getByRole('heading', { name: new RegExp(title, 'i') })).toBeVisible();
  }
}
