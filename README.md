# flash
Public card images and renderer for the daily Instagram flash card posts.
- `tools/facts.json`: checked Q/A facts with a source each
- `node tools/render.mjs` (needs `playwright`) renders `ig/NNN-q.jpg` and `NNN-a.jpg` plus `ig/manifest.json`
- Images are served via raw.githubusercontent.com for Instagram's publishing API
