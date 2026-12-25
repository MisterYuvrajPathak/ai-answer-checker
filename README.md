<p align="center"><img src="banner.svg" alt="AI Answer Checker" width="100%"/></p>

<p align="center">
  <img src="https://img.shields.io/badge/vanilla-JS-22d3ee?style=for-the-badge" alt="Vanilla JS"/>
  <img src="https://img.shields.io/badge/no_build_step-open_and_use-059669?style=for-the-badge" alt="No build step"/>
  <img src="https://img.shields.io/badge/data-stays_in_your_browser-2563eb?style=for-the-badge" alt="Local first"/>
  <img src="https://img.shields.io/badge/license-MIT-7c3aed?style=for-the-badge" alt="MIT license"/>
</p>

# AI Answer Checker

**An AI yes is not proof. Check the claims first.**

Chat AI is trained to give answers people like, and people like being agreed with. So an answer can sound confident, flattering and wrong at the same time. This tool slows that moment down: it breaks the answer into claims and shows you exactly which ones have earned trust and which ones have not.

## Try it in 30 seconds

Open `index.html` in any browser, or enable GitHub Pages on this repo. Click **Load sample**, read the flags, then paste a real answer you were about to trust. No sign-up, no build step, your text never leaves the browser.

## What it does

- **Claim splitting:** one answer becomes a list of single, testable claims.
- **Source flags:** numbers, absolute words (always, never, guaranteed), and cause claims are marked as needing a source, especially when no source is named.
- **Opposite question test:** every flagged claim gets the question that would break it, like "when does this fail?" or "who measured this number, and when?"
- **Confidence score:** one honest number for the whole answer, with a plain verdict.
- **Checklist export:** download or copy a verification checklist you can work through before publishing or acting.

## Why star this repo?

Everyone using AI needs a pause button between "the AI said so" and "I published it". Star this so that pause is one click away.

## How it is built

Vanilla HTML, CSS and JavaScript. The claim logic lives in `js/core.js` and is covered by `tests/core.test.js` (`node tests/core.test.js`). The method is documented in `docs/methodology.md`.

Built by [Yuvraj Pathak](https://github.com/MisterYuvrajPathak), independent freelance developer, UI/UX, web tools and AI products.
