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

## Course cards (Dec 19, from card 76)
Ben asked that from Dec 19 every card covers an interesting topic from an academic course, with the course named at the
top. Set `course` (e.g. "Psychology 101") and the hook layout swaps the deck pill for a banner: course emoji, a gold
COURSE tag, then the course name. Keep `deck` equal to `course`. Hooks: "GUESS BEFORE YOU SWIPE", "WAIT, REALLY?",
"MOST GET THIS WRONG". Image numbers (ig/NNN) follow facts.json order; since Dec 19 they no longer equal the Make
data store keys (keys 53-62 hold cards 76-85). The old news cards 63-75 were taken off the queue; their captions and
URLs are still in ig/manifest.json.

Dec 20 (Ben): course cards must be things students actually learn in class (core concepts, laws, famous experiments,
named effects), picked for being interesting, not random trivia. Cards 100-110 replaced the trivia cards at keys
59, 60, 61, 65, 67, 69, 70, 71, 73, 75, 76.
