# Nyang Sudoku Dungeon

A mobile-friendly, standalone Korean Sudoku puzzle RPG, combining classic Sudoku with turn-based combat, progression and learning tools. This is an independent community project, not affiliated with OpenAI.

## Play locally
Open `index.html` in a modern browser, or run `python -m http.server 8000` and visit `http://localhost:8000`. No installation or account is required. Progress is stored in the browser; export backups before changing browsers. The optional cloud endpoints in the original game are disabled in this standalone build and are not included.

## Features
- Classic and RPG modes, four difficulty settings, daily and shared-code challenges.
- Candidate notes, logical hints, undo/redo, accessible cell labels and display options.
- Local progression, achievements and save backups.
- Seeded puzzle generation and uniqueness verification using a bit-mask solver.

Difficulty is based on target blank counts, not a certified human solving difficulty. The generator may return fewer blanks to preserve uniqueness.

## Developer checks
Run `node test.cjs` (Node.js 20+). The regression checks cover 40 deterministic generated puzzles, uniqueness, invalid inputs and script syntax. Browser gameplay, save/restore UI and screen-reader behavior still need manual testing.

## Contribute
Report reproducible bugs with browser, device, mode, difficulty and steps. Do not include personal information or full save files. See CONTRIBUTING.md. Planned improvements: independent solver cross-checks, browser smoke tests, English interface, better keyboard and screen-reader support.

## License
MIT (see LICENSE). Publish only after confirming the rights to all included code and assets. No user or adoption metrics are claimed.

## 한국어
스도쿠와 RPG 전투를 결합한 모바일 친화형 웹게임입니다. `index.html`을 열면 실행됩니다. 진행도는 브라우저에 저장됩니다. 버그 제보와 접근성 개선, 번역 및 테스트 기여를 환영합니다. 현재 공개용 독립 실행 버전이며 기존 온라인 서버와 연동하지 않습니다.
