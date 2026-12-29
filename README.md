# 🦆 Quack — a rubber duck debugger (no AI)
Explain your bug to a duck. It answers with Socratic questions picked from keywords in your text, so you find the cause yourself.

## Features
- Keyword-aware questions in 10 areas (null values, async, loops, CSS, networking, Git, types, databases, environment, performance)
- Hints when you are stuck
- Bug journal with search, JSON export/import
- One-click Markdown report, ready for a teammate or forum
- Stats: solved bugs, day streak, average time, rank
- Persian (RTL) and English, light and dark themes
- Synthesized quack (Web Audio, no audio files)
- No backend, no API key, no build step

## Run
Open `index.html` in a browser. (Fonts load from Google Fonts; system fonts are used offline.)

## Deploy on GitHub Pages
1. Create a repository and upload all files to its root.
2. Open **Settings → Pages**.
3. Choose **Deploy from a branch**, then `main` and `/ (root)`.

## How it works
`detect()` matches keywords to categories, and `nextQuestion()` builds an ordered question plan: expectation, reality, category-specific checks, hypothesis, experiment. Data stays in `localStorage`.

## Privacy
Your bugs stay in your browser. Do not paste passwords or keys anyway.

## License
MIT
