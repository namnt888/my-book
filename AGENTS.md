# AGENTS.md - Context, Architecture & Operating Guidelines for AI Agents

> **Project Name:** My Book (`namnt888/my-book`)  
> **Repository Nature:** 3-in-1 Fullstack AI App + Senior QA Playwright Automation Hub + Portfolio Showcase  
> **Target Role:** Transitioning from Manual QA to Senior Test Automation Engineer / Quality Engineer (QE)  

---

## 🎯 1. Core Mission & Repository Purpose

This repository is built from scratch with three distinct purposes:
1. **Personal Fullstack Web Application:** A smart book management app with Google Gemini AI integration (ISBN/QR scanning, AI auto-summarization, cover gradients, shelves management).
2. **Hands-on Automation Learning & Practice:** A complete playground for learning and mastering **Playwright**, **TypeScript**, **BDD (Gherkin)**, **API Testing (Zod Schema)**, **CI/CD Quality Gates (GitHub Actions)**, **Performance Testing (k6)**, and **English for QA**.
3. **Senior QA Portfolio Showcase:** A professional, production-grade GitHub repository demonstrating software architecture, test isolation, POM design patterns, and quality engineering excellence to impress hiring managers.

---

## 🏗️ 2. System Architecture & Tech Stack

### Web Application Layer (`src/`)
* **Framework:** Next.js 14 (App Router) + TypeScript + React 18
* **Styling:** Tailwind CSS (Modern Flat Material / Shadcn-inspired aesthetic, Lucide SVG Icons, Glassmorphism panels)
* **AI Integration:** Google Gemini AI API (`src/lib/gemini.ts`) with intelligent fallbacks for offline testing
* **Backend & APIs (`src/app/api/`):**
  * `GET/POST /api/books`: Search, filter by shelves, create books with Zod validation.
  * `GET/PATCH/DELETE /api/books/[id]`: Single book CRUD & Move-shelf.
  * `GET/POST /api/shelves`: Shelf management.
  * `POST /api/ai/generate`: AI book summary & metadata extraction.
  * `POST /api/test/reset`: Dedicated test DB state reset endpoint.

### Database Architecture
* **Two strictly isolated database environments:**
  1. **Production DB:** For the user's real personal books (persisted, protected from test teardowns).
  2. **Test / Staging DB:** For Playwright automation test runs and demo portfolio visitors (reset before test suites run via `/api/test/reset`).

### Test Automation Framework Layer (`tests/`)
* **Core Engine:** Playwright (`playwright.config.ts`) with Desktop Chrome & Mobile Pixel projects.
* **Architecture Pattern:** Page Object Model (`tests/e2e/pages/base.page.ts`, `tests/e2e/pages/book.page.ts`).
* **Test Suites:**
  * **E2E UI Tests:** `tests/e2e/specs/book-management.spec.ts`
  * **BDD Gherkin Scenarios:** `tests/bdd/features/book-crud.feature` & Step Definitions `tests/bdd/steps/book.steps.ts`
  * **REST API & Contract Schema Tests:** `tests/api/book-api.spec.ts` (Zod schema validation)
  * **Performance Load Tests:** `tests/performance/book-search.k6.js` (k6 load, threshold, RPS, P95 latency)
* **CI/CD Quality Gate:** `.github/workflows/playwright-e2e.yml` running on pull requests.

### Knowledge Base & Obsidian Hub (`docs/`)
* Organized for **Obsidian Vault** (Callouts, Dataview queries, Mermaid mindmaps, 2-way backlinks to code files).
* **Directory Structure:**
  * `docs/00-Dashboard.md`: Master sitemap & navigation hub.
  * `docs/00-Progress-Tracker.md`: Daily learning checklist, streaks, and NotebookLM guide.
  * `docs/01-Bai-Hoc-Playwright/`: Step-by-step beginner lessons (Lesson 1: Playwright Zero, Lesson 2: TypeScript).
  * `docs/02-Trick-Va-Tips/`: Cheatsheet for Locators, Auto-waiting, and Trace Viewer.
  * `docs/03-Viet-File-BDD/`: Gherkin guide & AI prompt templates to generate Playwright step definitions.
  * `docs/04-API-Testing/`: REST API & JSON Schema Contract testing.
  * `docs/05-DevOps-CI-CD-Va-k6/`: GitHub Actions Quality Gates & k6 Load testing.
  * `docs/06-Phong-Van-Senior-QA/`: 50+ Senior QA Interview Questions & Answers (Tech & STAR Behavioral).
  * `docs/07-Hoc-Tieng-Anh-QA/`: English for Senior QA with Word Family mindmaps & Daily Standup templates.
  * `docs/08-Prompt-Templates/`: Reusable AI prompts for instant context in new chats, BDD generation, and flaky debugging.

---

## 📜 3. Rules & Guidelines for Future AI Agents

Whenever working on this repository, you **MUST** follow these rules without exception:

1. **Preserve `data-testid` Attributes:**
   * Every interactive UI element (buttons, inputs, modals, cards, tabs, selects) MUST have an explicit `data-testid` attribute matching existing Playwright locators. Never remove or break existing `data-testid`s during UI changes.

2. **Strict Test Integrity & Zero Flakiness:**
   * Never use arbitrary `page.waitForTimeout()` or `sleep()`. Always use Playwright web-first assertions (`expect(locator).toBeVisible()`) or network-aware synchronization (`page.waitForResponse(...)`).
   * When modifying API or UI, run `npm run test:all` to ensure 100% of test cases pass (Green).

3. **Database State Isolation:**
   * Do not mix production and test database states. Use the `/api/test/reset` endpoint or independent data fixtures for test runs.

4. **Obsidian Markdown Conventions:**
   * Markdown files in `docs/` should use standard Obsidian callouts (`> [!TIP]`, `> [!NOTE]`, `> [!IMPORTANT]`), Mermaid diagrams for mindmaps/workflows, and bidirectional backlinks `[[...]]` pointing directly to related test code and lessons.

5. **Quick Verification Commands:**
   ```bash
   npm run dev       # Start Next.js local development server (http://localhost:3000)
   npm run test:all  # Run all Playwright E2E and API tests
   npm run test:ui   # Open interactive Playwright UI Mode
   npm run test:api  # Run fast REST API tests
   npm run test:perf # Run k6 performance test
   ```
