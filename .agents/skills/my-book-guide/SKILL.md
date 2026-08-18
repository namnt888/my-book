---
name: my-book-guide
description: Master guide for the My-Book project (Fullstack Next.js App, Gemini AI, Playwright Automation Testing, Obsidian Hub, and Database testing).
---

# My-Book Project & Automation Skill Guide

Use this skill whenever working with the `my-book` repository.

## Repository Capabilities & Overview
1. **Fullstack Next.js Book Manager:**
   - App Router at `src/app/page.tsx`.
   - RESTful API endpoints at `src/app/api/books/`, `src/app/api/shelves/`, `src/app/api/ai/generate/`, `src/app/api/test/reset/`.
   - Google Gemini AI integration in `src/lib/gemini.ts`.
2. **Senior Playwright Automation Framework:**
   - Page Object Model: `tests/e2e/pages/base.page.ts` & `tests/e2e/pages/book.page.ts`.
   - E2E Specs: `tests/e2e/specs/book-management.spec.ts`.
   - BDD Feature & Steps: `tests/bdd/features/book-crud.feature` & `tests/bdd/steps/book.steps.ts`.
   - REST API & Schema Validation: `tests/api/book-api.spec.ts`.
   - Performance Load Testing: `tests/performance/book-search.k6.js`.
   - CI/CD Quality Gates: `.github/workflows/playwright-e2e.yml`.
3. **Obsidian Vault Knowledge Base:**
   - Master Sitemap: `docs/00-Dashboard.md`.
   - Progress Tracker: `docs/00-Progress-Tracker.md`.
   - 8 Core Pillars:
     * `docs/01-Bai-Hoc-Playwright/`: Step-by-step lessons.
     * `docs/02-Trick-Va-Tips/`: Locators, debug & test architecture.
     * `docs/03-Viet-File-BDD/`: Gherkin guide & AI prompting.
     * `docs/04-API-Testing/`: REST API & Schema contract testing.
     * `docs/05-DevOps-CI-CD-Va-k6/`: GitHub Actions & k6 performance.
     * `docs/06-Phong-Van-Senior-QA/`: 50+ Tech & STAR behavioral interview questions.
     * `docs/07-Hoc-Tieng-Anh-QA/`: Daily vocabulary & Mermaid mindmaps.
     * `docs/08-Prompt-Templates/`: Reusable AI prompts for instant new chat context.

## Key Commands
- Run Web App: `npm run dev`
- Run All Tests: `npm run test:all`
- Run UI Tests: `npm run test:e2e`
- Run API Tests: `npm run test:api`
- Run Playwright Interactive UI Mode: `npm run test:ui`
- Run k6 Performance Test: `npm run test:perf`
