# Daily fact explainer Reels: 13:00 AND 19:00 (since Dec 21, 2026)

App name: **Flashyah** since Dec 23, 2026 (it was "Flash Them"). Say and write Flashyah in every new script, picture and
caption, and use #flashyah. The Instagram handle is still @flash_them_cards until Ben changes it. Old specs and
posted.json keep the old name as history. The voice model reads "Flashyah" as "flash-ee-uh", so write "Flash yah" in
script.json and map it back in captions.json: {"flash yah": "Flashyah"}. tools/reels/build.py does this by itself.

Ben picked this on Dec 19 for 13:00. On Dec 21 he saw explainer 008 v2 and said "this was very good please make the
scheduled reels like this", so BOTH daily slots (13:00 and 19:00) now post a fast stick-figure explainer made with the free
MIT-licensed kit github.com/artemnovitckii/claude-animation-skills (skill `/stick-figure`, pinned in setup.sh).
The funny gag engine in tools/reels/ is no longer used by the daily tasks.

Newest reference build: `example-011-all-nighter/` ("All-nighter before your test? Bad news.", Yoo & Walker 2007),
made with the Dec 21 rules below. Read its script.json and web/shots.js before writing a new one.

Reference build: `example-008-rereading/` ("What if reading your notes five times is the worst way to study?",
Roediger & Karpicke 2006 testing-effect study), posted as reel 008.

## Build one
```
bash tools/explainers/setup.sh                 # prints ENGINE=...; kit, voice + word-timing models, Playwright link
ENGINE=~/anim-kit/skills/stick-figure/engine; PY=~/anim-kit/kit/.venv/bin/python
cp -r "$ENGINE/template" ~/reels/NNN && cd ~/reels/NNN && rm -rf audio/* stills seg
cp ~/flash/tools/explainers/example-008-rereading/web/{env2.js,index.html} web/   # Flashyah props: desk, books, lamp, clock, flashCard, badge, bigNum, phone, bubble, hair
# write script.json (list of sentences) and captions.json (spoken -> shown, e.g. {"forty percent": "40%"})
cp ~/flash/tools/explainers/tts_fast.py "$ENGINE/tools/"   # adds voice blends and a GAP setting
GAP=0.05 "$PY" "$ENGINE/tools/tts_fast.py" "af_heart:0.6+af_bella:0.4" 1.18 && cp audio/vo_kokoro.wav audio/vo.wav
"$PY" "$ENGINE/tools/align.py" audio/vo.wav    # word times in audio/words_new.json: time the shots to them
# write web/shots.js (start from the example's), copy and re-cue the example's audio.py
NODE_PATH=~/anim-kit/kit/node_modules node "$ENGINE/tools/render.js" stills 0.1,3,7,...   # look at stills/, fix, max 2 rounds
WORKERS=6 bash "$ENGINE/make.sh" ~/reels/NNN    # about 1 minute -> NNN.mp4
ffmpeg -i NNN.mp4 -c:v libx264 -preset slow -b:v 4200k -maxrate 4800k -bufsize 9600k -pix_fmt yuv420p -profile:v high -c:a copy -movflags +faststart ig.mp4
```
The example's warp.json maps its first timing to the faster voice line by line; for a new reel just align (no warp needed).
`make.sh` counts lines containing `SHOTS.push`, so write every shot as `SHOTS.push(mk(start, end, 'whip'|'cut', (ctx, lt, t) => { ... }));`
on its own line, as the example does. web/main.js strips apostrophes and decimal points from captions ("2.5x" shows as "25x"): set its capText to
`.replace(/[^\p{L}\p{N}%.' ]/gu, '').replace(/\.(?!\d)/g, '')`.
If you change script.json, delete audio/words_ref.json before aligning.

## Ben's two rules (Dec 24, 2026) - they come before every other script rule
Reel 019 used a one-session experiment, left out how the study was spaced, and made no sense to viewers. Since then:
1. **Name the source.** If the Reel uses research, say where it's from in the Reel and in the caption: in the voice in plain
   words ("In a 2009 study, UCLA students...") and on screen (author, year, journal or university) at the study shot and
   the result shot. The caption gets a "Source: ..." line. Naming a study's author as the source is fine.
2. **It must make sense to a viewer who knows nothing about it.** Say who did what, on which days, how often and when the
   test was, so the viewer sees WHY one side won. Never leave out the part that causes the result. Draw the setup so it is
   clear with the sound off. Reread the script as a newcomer before building.
Read the study itself. If a paper has several experiments, take the setup and the numbers from the same one. Clarity beats
length: up to about 110 words and 35 s is fine when the study needs it. Example: `020-same-cards-more-days/`.

## Hook, script and voice rules (researched Dec 21, 2026)
Research (opus.pro hook formulas, fluxnote.io faceless retention guide, syllaby.io pacing, Social Media Today on Emplifi
Reels data): the 3-second hold decides reach; speech in the first 3 s beats music-only by about 25% at 10 s; change the
picture every 2–3 s; deliver the hook's promise early and the payoff in the last 5 s; a loop-able ending gets replays.
- Hook (sentence 1, under 2 s, spoken from frame 1 AND written in the frame-1 badge). Rotate these formulas, never the same
  one twice in a row (check the last gag in posted.json):
  1. Name the viewer + bad news: "All-nighter before your test? Bad news."
  2. Contrarian: "Highlighting your notes? It's basically coloring."
  3. Mistake: "You're reviewing at the wrong time. Here's when."
  4. Number: "Three study habits that waste your time."
  5. Curiosity gap: "There's a button in your brain that saves memories."
  6. Cold open with the result: "Twenty minutes later, you've already forgotten half."
  Badge = the claim in 2–3 blunt words ("ALL-NIGHTERS BACKFIRE", "YOU'RE STUDYING WRONG").
- Shape: hook, what it means for the viewer, the experiment in plain words, the number (count it up on screen), why it
  happens (one simple picture, like "your brain's save button"), a 2–4 word punch line after a short beat ("No sleep. No save."),
  the fix (where true: quiz yourself with flash cards), then a share CTA.
- Last line is a share CTA that names a friend: "Send this to the friend pulling an all-nighter." (not just "Follow for more";
  the end card still shows "Follow @flash_them_cards").
- Length: 70–90 words, 9–11 short sentences, 24–30 s. Voice about 170–185 words a minute.
- Voice: blend "af_heart:0.6+af_bella:0.4" (the voice Ben approved), speed 1.10–1.18, GAP 0.05–0.08.
  (Older rule, still true:) sentence 1 is a punchy hook the viewer recognizes themself in (a question plus a blunt claim, e.g. "Reading your notes five
  times? Science says that barely works.") and the frame-1 badge says it bluntly ("YOU'RE STUDYING WRONG"); fragments like
  "Exam tomorrow." are fine in the VO, but every claim stays true.
- Topics: how studying and memory work (spaced repetition, testing effect, sleep and memory, interleaving,
  the forgetting curve, why cramming fails), or a trending verified fact from tools/facts.json told as a "what if".
  Tie it to flash cards only where it's true. Don't repeat a topic from posted.json.
- Every fact checked against a reputable source (put the URL in the spec); hedge theories ("scientists think").
  Plain words a 12-year-old gets (Ben's clarity rule). Brand-safe, no real people or brands.
- Only claim app features Flashyah has (see tools/reels/README.md).

## Picture rules (style v2)
- Frame 1 already shows the hook: a gold `badge` at the top (e.g. "STUDY MYTH #1") plus a big counter or prop in action.
- 10–12 shots of 1.5–3 s (never more than 4 s without a zoom or new prop), constant camera drift, whip transitions; numbers count up with `bigNum`; key phrase in a `badge`.
- Keep faces, labels and props out of the caption band (y 1250–1420) and inside x 100–980, y 220–1500.
- Last shot: the payoff line in a big card plus a "Follow @flash_them_cards" badge.

## Post
Same as tools/reels/README.md "Posting" (Make scenario 10362807), video at ig/reels/reel-NNN.mp4. Caption: hook line,
2–3 lines of the explanation, "Flashyah ⚡ makes the flash cards for you" style line, Follow @flash_them_cards,
a comment prompt, hashtags (#studytips #studyhacks #learning #memory #flashcards #studygram ...). Log in posted.json with
slot "13:00" or "19:00" and "kind": "explainer". The two slots must not repeat a topic or use the same hook formula on the same day. A ready one can wait in tools/explainers/explainer-queue/NNN.json ({id, video, gag, caption}).
