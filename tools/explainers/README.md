# 13:00 fact explainer Reels (since Dec 20, 2026)

Ben picked this on Dec 19: the 13:00 Reel is a 30–40 s stick-figure "what if" explainer made with the free
MIT-licensed kit github.com/artemnovitckii/claude-animation-skills (skill `/stick-figure`, pinned in setup.sh).
The 19:00 Reel stays the funny gag from tools/reels/ (README there).

Reference build: `example-008-rereading/` ("What if reading your notes five times is the worst way to study?",
Roediger & Karpicke 2006 testing-effect study), posted as reel 008.

## Build one
```
bash tools/explainers/setup.sh                 # prints ENGINE=...; kit, voice + word-timing models, Playwright link
ENGINE=~/anim-kit/skills/stick-figure/engine; PY=~/anim-kit/kit/.venv/bin/python
cp -r "$ENGINE/template" ~/reels/NNN && cd ~/reels/NNN && rm -rf audio/* stills seg
cp ~/flash/tools/explainers/example-008-rereading/web/{env2.js,index.html} web/   # Flash Them props: desk, books, lamp, clock, flashCard, badge, bigNum, phone, bubble, hair
# write script.json (list of sentences) and captions.json (spoken -> shown, e.g. {"forty percent": "40%"})
"$PY" "$ENGINE/tools/tts_kokoro.py" af_heart 1.05 && cp audio/vo_kokoro.wav audio/vo.wav
"$PY" "$ENGINE/tools/align.py" audio/vo.wav    # word times in audio/words_new.json: time the shots to them
# write web/shots.js (start from the example's), copy and re-cue the example's audio.py
NODE_PATH=~/anim-kit/kit/node_modules node "$ENGINE/tools/render.js" stills 0.1,3,7,...   # look at stills/, fix, max 2 rounds
WORKERS=6 bash "$ENGINE/make.sh" ~/reels/NNN    # about 1 minute -> NNN.mp4
ffmpeg -i NNN.mp4 -c:v libx264 -preset slow -b:v 4200k -maxrate 4800k -bufsize 9600k -pix_fmt yuv420p -profile:v high -c:a copy -movflags +faststart ig.mp4
```
`make.sh` counts lines containing `SHOTS.push`, so write every shot as `SHOTS.push(mk(start, end, 'whip'|'cut', (ctx, lt, t) => { ... }));`
on its own line, as the example does. If you change script.json, delete audio/words_ref.json before aligning.

## Script rules
- 100–120 words, 9–11 sentences, one idea each. Sentence 1 is a "What if ..." question the viewer recognizes
  themself in; then the common belief, a turn on "But", the evidence with numbers, the mechanism, the payoff that
  answers the hook. Last sentence ends with "Follow for more."
- Topics: how studying and memory work (spaced repetition, testing effect, sleep and memory, interleaving,
  the forgetting curve, why cramming fails), or a trending verified fact from tools/facts.json told as a "what if".
  Tie it to flash cards only where it's true. Don't repeat a topic from posted.json.
- Every fact checked against a reputable source (put the URL in the spec); hedge theories ("scientists think").
  Plain words a 12-year-old gets (Ben's clarity rule). Brand-safe, no real people or brands.
- Only claim app features Flash Them has (see tools/reels/README.md).

## Picture rules (style v2)
- Frame 1 already shows the hook: a gold `badge` at the top (e.g. "STUDY MYTH #1") plus a big counter or prop in action.
- 10–12 shots of 2–4 s, constant camera drift, whip transitions; numbers count up with `bigNum`; key phrase in a `badge`.
- Keep faces, labels and props out of the caption band (y 1250–1420) and inside x 100–980, y 220–1500.
- Last shot: the payoff line in a big card plus a "Follow @flash_them_cards" badge.

## Post
Same as tools/reels/README.md "Posting" (Make scenario 10362807), video at ig/reels/reel-NNN.mp4. Caption: hook line,
2–3 lines of the explanation, "Flash Them ⚡ makes the flash cards for you" style line, Follow @flash_them_cards,
a comment prompt, hashtags (#studytips #studyhacks #learning #memory #flashcards #studygram ...). Log in posted.json with
slot "13:00" and "kind": "explainer". A ready one can wait in tools/explainers/explainer-queue/NNN.json ({id, video, gag, caption}).
