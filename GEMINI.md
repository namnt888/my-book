# GEMINI.md - Context & Operating Guide for Gemini & Antigravity Agents

This file provides instant context for Google Antigravity & Gemini agents on the `my-book` project.

## Project Summary
- **App:** Smart Book Management Web App with Google Gemini AI integration (ISBN barcode scan, smart summary, AI cover gradients).
- **Core Purpose:** Personal reading app + Real-world Senior QA Automation Portfolio (Playwright + TypeScript + BDD + k6 + CI/CD).
- **Owner Goal:** Transition from Manual QA to Senior QA Automation Engineer within 6 months.

## Directory Map
- `src/`: Next.js 14 App Router, Tailwind Flat Material UI, REST APIs, Google Gemini AI client (`src/lib/gemini.ts`), In-memory/Postgres DB (`src/lib/db.ts`).
- `tests/`: Senior-grade Playwright framework (Page Object Model in `tests/e2e/pages/`, E2E specs, BDD Gherkin in `tests/bdd/`, REST API schema tests in `tests/api/`, k6 in `tests/performance/`).
- `docs/`: Obsidian-ready learning hub with master sitemap `docs/00-Dashboard.md`, `docs/00-Progress-Tracker.md`, and 8 organized pillars (`01-Bai-Hoc-Playwright`, `02-Trick-Va-Tips`, `03-Viet-File-BDD`, `04-API-Testing`, `05-DevOps-CI-CD-Va-k6`, `06-Phong-Van-Senior-QA`, `07-Hoc-Tieng-Anh-QA`, `08-Prompt-Templates`).
- `.github/workflows/`: CI/CD quality gates running Playwright tests on every PR.

## Golden Rules
1. Maintain all `data-testid` attributes on UI elements.
2. Keep test runs isolated and 100% green (`npm run test:all`).
3. Never use hardcoded sleeps in test automation.
4. Keep Obsidian docs formatted with Callouts, Mermaid, and 2-way backlinks.
