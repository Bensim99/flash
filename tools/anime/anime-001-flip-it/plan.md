# Anime Reel 001: "Flip it" (made with html-anime)

Made with the open-source html-anime skill (github.com/blixvip/html-anime, MIT, commit 6d26d65): logline → shot sheet → film drawn in HTML/SVG on its "Indigo moon" color script → rendered frame by frame. No AI video model.

**Logline:** At midnight a tired student rereads the same notes under a desk lamp, then flips one flash card and the answer lights up her face.

**Format:** 12 s, 9:16 (1080×1920), 24 fps, a 4-shot sheet with one "sakuga" (high-effort) shot.

## Script and storyboard

| # | Time | Shot | On screen | Sound |
|---|------|------|-----------|-------|
| 1 | 0.0–2.5 | Establish: a dark room with the moon in the window. She sits at the desk under the lamp, nodding off. Slow push-in. | "Reading the same notes for the **5th time?**" (shown from frame 0) | Clock ticks, paper rustle, sleepy keys |
| 2 | 2.5–5.0 | Approach: her tired face over highlighted notes. Her eyes close and her head drops. | "Rereading feels like learning. **It barely sticks.**" | Ticks, a soft nod thud |
| 3 | 5.0–9.0 | Sakuga, the flip: a flash card reads "How many hearts does an octopus have?" She hesitates, then flips the card (8 drawings with a smear frame) and light bursts out: "Three. Two pump blood to the gills, one pumps it to the body." | The card itself | Riser, whoosh, pop, sparkle, the music turns bright |
| 4 | 9.0–12.0 | Button: a close-up of her face lit by the card. She blinks and smiles. Fade to ink. | "Stop rereading. **Quiz yourself.**" @flash_them_cards | Voice says the line; chime |

Why it fits the traction playbook: the hook text is on screen from frame 0, the story turns at about 3–5 s, the octopus question makes people guess (a mini quiz), the tip is shareable and true (testing beats rereading: Roediger & Karpicke 2006), and the app is only a soft mention through the handle, so it doesn't read as an ad.

**Suggested caption:** "Rereading feels productive. Your brain disagrees 🃏 Did you guess the octopus one? Send this to your study buddy 👇 #studytips #studymotivation #anime #flashcards"

Storyboard: storyboard.png. Top row: the 4 hero frames. Bottom row: the flip drawings.

## How it was built
- `source/shot-sheet.md`: the sheet from html-anime's `compileBrief`.
- `source/film/index.html`: the film (passes `hyperframes lint` with 0 errors and `hyperframes validate`).
- `source/render.cjs`: seeks the GSAP timeline at each frame and pipes the frames to ffmpeg. Render time is about 20 s in the cloud, so no Mac is needed.
- `source/audio.py` + `script.json`: the Kokoro voice (af_heart/af_bella blend) and the synthesized music and sound effects.

Changes from the skill's rules: on-screen hook text in shots 1 and 2 (for Reel retention) and Montserrat instead of a mincho font, chosen for readability on phones.
