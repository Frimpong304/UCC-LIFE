# Contributing to UCC Life

Thank you for your interest in contributing to **UCC Life**! Whether you are fixing a bug, adding authentic University of Cape Coast campus scenarios, expanding the quiz bank, or improving gameplay balance, your contributions are appreciated.

## How You Can Contribute

- **Add Campus Life Events:** Expand `UCC_LIFE_EVENTS` in `src/data/uccData.ts` with relatable Cape Coast moments (hall weeks, shuttle queues, SRC elections, departmental dinners, etc.).
- **Expand Quiz Questions:** Add new UCC trivia or faculty-specific questions to `src/components/MiniGames/UCCQuizMinigame.tsx`.
- **Add Campus Slang:** Contribute entries to `UCC_SLANG` in `src/data/uccData.ts`.
- **Bug Fixes & UI Improvements:** Improve gameplay polish, accessibility, or responsiveness.

## Development Workflow

1. **Fork the repository** and clone your fork locally.
2. **Create a feature branch** from `main`:
   ```bash
   git checkout -b feat/your-feature-name
   ```
3. **Install dependencies and run locally:**
   ```bash
   npm install
   npm run dev
   ```
4. **Verify your changes** before committing:
   ```bash
   npm run lint
   npm run build
   ```
5. **Commit clearly** using descriptive messages (e.g., `feat: add SRC election campus event` or `fix: clamp energy on TDB study session`).
6. **Open a Pull Request** targeting `main` and fill out the PR template.

## Code Guidelines

- Use TypeScript with explicit types defined in `src/types/ucc.ts`.
- Keep all styling in Tailwind CSS utility classes.
- Ensure all new events, halls, or items are balanced against the 0.00–4.00 CGPA and GH₵ economy.
- Follow our [Code of Conduct](CODE_OF_CONDUCT.md) in all interactions.
