# flash
Public card images and renderer for the daily Instagram flash card posts.
- `tools/facts.json`: checked Q/A facts with a source each
- `node tools/render.mjs` (needs `playwright`) renders `ig/NNN-q.jpg` and `NNN-a.jpg` plus `ig/manifest.json`
- Images are served via raw.githubusercontent.com for Instagram's publishing API

## Card style v2 (Dec 19)
Cards with a `twist` field use the v2 hook layout (from Ben's reference Reels): a gold hook badge, the actual question
auto-highlighted with a yellow marker (the last sentence when a setup sentence comes first), a fanned stack of cards
behind the card, gold corner brackets on the art, a "QUESTION 1/2" / "ANSWER 2/2" chip, and on the back the answer in a
dashed selection box plus "Did you get it? Comment ✅ or ❌". Optional `hl`: a list of exact phrases from `q` to highlight
instead of the default. Clarity rules are unchanged: the front must still read as one plain question.
