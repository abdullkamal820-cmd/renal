# Mind Palace Forest Edition — 2026-12-29

## Interface and navigation
- Replaced the mismatched header mark with the repository's Forest horse emblem.
- Added a quick question-bank search button in the top header.
- Added keyboard shortcuts: `/` or `Ctrl+K` / `Cmd+K` to search; `Alt+1` to `Alt+4` to switch main areas; `Esc` to close an open dialog.
- Rebuilt the desktop navigation as a fixed right-side Forest rail with brand mark, active destination, and theme control.
- Rebuilt tablet/mobile navigation as a compact bottom dock with safe-area spacing and a separate contextual action button.
- Reflowed the Today dashboard into a wide-screen two-column composition while keeping a single-column reading flow on smaller screens.
- Improved subject tiles, library cards, question controls, options, answer explanations, dialogs, and focus states.
- Applied the matching Forest visual language to the standalone PDF reader and widened its desktop reading canvas.

## Product cleanup
- Retired Practical Exam and AI Tutor from the visible interface and route table.
- Old `#practical` and `#ai` bookmarks now safely return to the home screen.
- Removed the Practical Exam card from the module screen and its shortcut from More.
- Kept the current question bank, lecture notes, flashcards, past papers, PDFs, and progress schema intact.

## Integrity
- `data.js` was not modified.
- Original `books/` PDFs and PDF.js assets were not modified.
- Existing local progress records are not cleared or migrated by this redesign.
