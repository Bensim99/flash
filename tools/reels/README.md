# Flash Them funny Reels

A daily scheduled task makes one new funny vertical Reel (1080×1920, about 30 s) for @flash_them_cards
and posts it at 19:00 Israel time. Each Reel has the same structure:

1. **Hook (6–12 s):** a short comic sketch with the cartoon host (a student in a blue hoodie). It sets up a bad
   study habit or a misunderstanding, fails on a pop quiz or a reaction, and ends on a deadpan line.
2. **Drop:** a camera flash, the beat drops, and "FLASH THEM" appears while the host fans out flash cards.
3. **Features (fixed scenes):** AI card creation from notes, flip and grade, Live Trivia on iPhone and Android, Watch and Mac.
4. **Payoff (optional but recommended):** the hook's quiz comes back and the host nails it (sunglasses, ding).
5. **End card:** app icon, "FLASH THEM", "Follow @flash_them_cards", with the host waving.

## Build

```
pip install -q kokoro-onnx soundfile numpy pillow
mkdir -p node_modules && ln -sfn "$(npm root -g)/playwright" node_modules/playwright   # in tools/reels
python3 tools/reels/build.py tools/reels/specs/NNN-slug.json --stills   # timing + contact sheet out/NNN/stills.jpg
python3 tools/reels/build.py tools/reels/specs/NNN-slug.json            # full render -> tools/reels/out/reel-NNN.mp4
```

The full build takes about 1 minute. The output is already encoded for Instagram (H.264 at about 4.2 Mbps, AAC 48 kHz, faststart, -14 LUFS).
Kokoro voice models (about 350 MB) are downloaded from GitHub to ~/.cache/kokoro on the first run.

## Spec format (`specs/NNN-slug.json`)

```jsonc
{
  "id": "005",                       // next number after the highest in posted.json / queue / ig/reels
  "gag": "one-line description, logged so later gags don't repeat it",
  "caption": "Instagram caption: the hook line, 4 feature lines with emoji, Follow @flash_them_cards, a comment prompt, hashtags",
  "hook": [                          // 3–6 beats; each beat = one spoken line + one scene
    {
      "speaker": "host",             // host (af_heart) | quiz (am_puck, off-screen quizzer) | friend (am_michael) | mom (af_sarah)
      "text": "Day forty-seven of learning by sleeping on my textbook.",   // spoken text (write numbers as words)
      "caption": "Day 47 of learning by sleeping on my textbook.",         // optional on-screen text if it differs
      "speed": 1.0,                  // 0.8–1.15
      "hot": ["sleeping", "textbook."],  // words shown yellow (ALL-CAPS words are hot automatically)
      "bg": "night",                 // night | dark | ["sunburst","#hex","#hex"] | ["grad","#hex","#hex"]
      "pose": "sleep",               // idle | shock (hands up) | fan (holds cards up, use "cards":[...]) | wave | hem | sleep (face down on a textbook at a desk)
      "cards": ["BIOLOGY 101"],      // for pose fan: up to 4 card fronts
      "face": {"brow": 0, "lid": 0, "wide": 0, "smirk": 0, "messy": false, "shades": false, "eyeX": 0, "tilt": 0, "eyesOpen": false},
                                     // brow -1 sly..1 surprised; lid 0..0.6 sleepy/deadpan; wide 1 = shocked; smirk 0..1; eyesOpen only for sleep
      "enter": true,                 // host pops up from the bottom
      "bubble": {"title": "POP QUIZ! 🚨", "text": "Capital of Australia?"},   // speech bubble at the top (y≈250–470)
      "stickers": [{"text": "DAY 47 😴", "x": 540, "y": 330, "rot": -0.05, "bg": "#FFD60A", "fg": "#000", "size": 90, "at": 0.3}],
      "emojis": [{"e": "⏰", "x": 830, "y": 520, "size": 190, "at": 0, "wobble": true}],
      "fx": ["zz", "rain", "shake", "freeze"],
      "sfx": "alarm",                // alarm | scratch (record scratch) | trombone (sad) | boing | ding | whoosh | none (plays at the beat start)
      "mood": "musicbox",            // music under this beat: musicbox | sneaky | tense | epic | silence
      "pause": 0.15                  // gap after the line
    }
  ],
  "drop": {"text": "New plan. Flash Them!"},
  "features": {                      // optional rewording, keep the same meaning and length
    "ai": "Snap my notes, and AI makes the cards.",
    "flip": "Flip it. Grade it. It knows what I'll forget.",
    "games": "Trivia night with friends, on iPhone and Android.",
    "devices": "Watch. Mac. Everywhere."
  },
  "flip_card": ["How many bones in the human body?", "206 🦴"],   // the card flipped in the flip scene
  "payoff": {"quiz": "Capital of Australia?", "answer": "Canberra. Obviously.", "card_a": "Canberra",
             "sticker": "✅ CANBERRA", "emoji": "😎", "hot": ["Canberra."]},
  "outro": "Follow at flash them cards."
}
```

Layout: the canvas is 1080×1920. Captions sit at y≈1560 and the host's head is at about y 800–1150, so put
stickers and bubbles in y 250–800 and emojis at the sides (x 150–250 or 800–900).

## Style v2 (Dec 19): hooks and animation from Ben's reference Reels

Ben shared 3 top-performing Reels to copy (a mascot "None of it was filmed. It's code." Reel, a talking-head "4 free skills"
list Reel, and a light-paper "Claude Code can make 3D shorts" Reel). What they share, and what every new Reel must do:

1. **Text on frame 0.** The first frame already shows the hook: set `"headline"` (a gold badge banner at the top that stays
   for the whole hook, with an optional big number, like "4 FREE SKILLS") and give beat 1 `"enter": false` so the host is
   already on screen. The first caption line is also shown greyed at frame 0.
2. **Hook formula:** a number or bold claim the viewer recognizes themself in ("6 hours of studying", "3 questions most adults
   miss", "I read this page 5 times"), then a twist within about 2 seconds, then an open loop that the payoff closes.
   Keep beat 1 under about 3.5 s.
3. **One idea per beat, keyword in a box.** `hot` words now sit in a yellow marker box (teal for the quizzer). Mark 1 or 2
   words per beat, the ones that carry the joke.
4. **Motion on every beat:** use at least one of the v2 stickers below in beats 1 and 2, and change `bg` every beat
   (the new `"wave"` dark gold-particle stage and `"paper"` light grid studio look best next to the sunbursts).
5. **Comment CTA ending:** set `"comment"` (short, under about 32 characters, emoji OK). It types into an Instagram-style
   comment bar on the end card, then the frame dims to the app icon and @flash_them_cards. The caption's comment prompt
   should ask for the same thing. Never promise a DM, a link or a freebie: we can't send them.
6. Feature scenes now carry a "FEATURE 0N/04" progress chip automatically.

New spec fields (all optional, older specs still build):

```jsonc
"headline": {"num": "6", "text": "hours of studying", "bg": "#FFB020", "fg": "#111"},   // num optional, text ≤ ~22 chars
"comment": "🖍️ guilty. I highlight everything",
// hook sticker styles:
{"count": [0, 100], "suf": "%", "pre": "", "style": "giant", "x": 540, "y": 560, "size": 280, "at": 0.4, "dur": 1.6},  // counts up with ticks + ding
{"count": [0, 206], "suf": " bones", "at": 0.3},                         // counter on a normal sticker
{"text": "every word", "style": "select", "y": 420, "at": 0.2, "size": 100}  // dashed design-tool selection box, italic serif
```

Layout with a headline: keep stickers and the bubble below y≈300 (the bubble moves down to y≈410 automatically).
`--stills` now also shows frame 0 and the dimmed last frame: check that frame 0 reads as a hook on its own.
Reference build: specs/007-highlight-everything.json.

## Gag rules

- Fresh every day: read `posted.json` and `queue/` and don't repeat a premise, punchline or quiz question.
- Relatable student humour: bad study hacks, procrastination, group chats, exam panic, the night before, parents
  asking about grades, the "I'll start at 9:00" lie, highlighting the whole page, and wordplay on "flash".
- Must stay within Instagram's community guidelines and be brand-safe: no nudity or sexual content beyond a mild
  wink, no slurs, no mocking real people or groups, no real brands or celebrities, no alcohol or drugs, and no
  dangerous stunts.
- The quiz facts must be true and well known (capitals, science basics, history dates).
- Only claim features the app has: AI card creation from notes or photos, flip and grade with spaced repetition,
  streaks, the games (Live Trivia, Flashcard Buzzer, Flashcard War) on iPhone and Android, Watch, Mac, and iPad.

## Posting

`queue/NNN.json` holds a Reel that's built and ready, with `{id, video, gag, caption}`, and the oldest one is
posted first. After posting, append `{id, date, gag, media_id}` to `posted.json` and delete the queue file.
Instagram fetches the video from the raw URL of the commit that added it:
`https://raw.githubusercontent.com/Bensim99/flash/<sha>/ig/reels/reel-NNN.mp4`, where
`<sha>` = `git log -1 --format=%H -- ig/reels/reel-NNN.mp4`.

Make (free plan, at most 2 active scenarios). Since Dec 17 exactly two are active, and both stay on:
- 10331937 "Flash cards to Instagram (09:00, 13:00, 18:00, 21:30)": all 4 daily card posts, with 20-minute windows and a 1-hour interval, so it runs once per window.
- 10362807 "Flash Them Reel (one-off post)": on demand, CreateAReelPost, Facebook connection 14789100,
  IG account 17841468150447703. Edit its module 2 `video_url` and `caption`, then run it. Don't switch any scenario off or on.
- 10333912 (the old 09:00 + 13:00 card scenario) is switched off and replaced by 10331937.
