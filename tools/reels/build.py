#!/usr/bin/env python3
"""Build a Flashyah funny Reel from a JSON spec.

Usage:
  python3 build.py specs/004-something.json            # full build -> out/reel-004.mp4
  python3 build.py specs/004-something.json --stills   # only TTS + timing + a contact sheet of stills

Needs: pip install kokoro-onnx soundfile numpy pillow ; ffmpeg ; node with playwright.
Kokoro model files are downloaded to ~/.cache/kokoro on first run.
See README.md for the spec format.
"""
import json, os, sys, subprocess, shutil, math, urllib.request
import numpy as np, soundfile as sf

HERE = os.path.dirname(os.path.abspath(__file__))
CACHE = os.path.expanduser("~/.cache/kokoro")
MODEL_URL = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/"
VOICES = {"host": "af_heart", "quiz": "am_puck", "friend": "am_michael", "mom": "af_sarah"}
SR = 24000
FEATURE_LINES = {
    "drop": "New plan. Flashyah!",
    "ai": "Snap my notes, and AI makes the cards.",
    "flip": "Flip it. Grade it. It knows what I'll forget.",
    "games": "Trivia night with friends, on iPhone and Android.",
    "devices": "Watch. Mac. Everywhere.",
}
FEATURE_MIN = {"drop": 2.0, "ai": 2.6, "flip": 2.4, "games": 3.0, "devices": 1.8}


def models():
    os.makedirs(CACHE, exist_ok=True)
    for f, n in (("kokoro.onnx", "kokoro-v1.0.onnx"), ("voices.bin", "voices-v1.0.bin")):
        p = os.path.join(CACHE, f)
        if not os.path.exists(p) or os.path.getsize(p) < 1_000_000:
            print("downloading", n); urllib.request.urlretrieve(MODEL_URL + n, p)
    from kokoro_onnx import Kokoro
    return Kokoro(os.path.join(CACHE, "kokoro.onnx"), os.path.join(CACHE, "voices.bin"))


def tts(k, text, speaker, speed):
    a, sr = k.create(text.replace("Flashyah", "Flash yah"), voice=VOICES.get(speaker, speaker), speed=speed, lang="en-us")
    idx = np.where(np.abs(a) > 0.01)[0]
    return a[max(0, idx[0] - 200): idx[-1] + 800]


def main():
    spec_path = sys.argv[1]; stills_only = "--stills" in sys.argv
    spec = json.load(open(spec_path)); rid = spec["id"]
    out = os.path.join(HERE, "out", rid); os.makedirs(out, exist_ok=True)
    k = models()
    lines = []  # (start, audio, speaker, text, hot)
    TL = []
    t = 0.3
    sfx_events = []  # (name, time)
    moods = []  # (mood, start, end)
    # ---- hook
    for b in spec["hook"]:
        start = t if TL else 0.0
        lead = 0.25 if b.get("sfx") in ("alarm", "scratch", "trombone", "boing") else 0.05
        if b.get("sfx") and b.get("sfx") != "none": sfx_events.append((b["sfx"], start + 0.02))
        for stk in b.get("stickers", []):  # v2 counters tick while they count up, then pop
            if stk.get("count"):
                a0, d = start + stk.get("at", 0), stk.get("dur", 1.2); n = 10
                for j in range(n): sfx_events.append(("tick", a0 + d * (1 - (1 - j / n) ** 1.6)))
                sfx_events.append(("ding", a0 + d))
            elif stk.get("style") in ("giant", "select"): sfx_events.append(("whoosh", start + stk.get("at", 0) - 0.1))
        a = tts(k, b["text"], b.get("speaker", "host"), b.get("speed", 1.0))
        vs = max(start + lead, 0.3)
        lines.append((vs, a, b.get("speaker", "host"), b.get("caption", b["text"]), b.get("hot", [])))
        end = vs + len(a) / SR + b.get("pause", 0.15)
        TL.append({"kind": "hook", "start": start, "end": end, "beat": b})
        moods.append((b.get("mood", "sneaky"), start, end))
        t = end
    # ---- drop + features
    feats = spec.get("features", {})
    drop_at = t
    for kind in ("drop", "ai", "flip", "games", "devices"):
        text = (spec.get("drop", {}) or {}).get("text") if kind == "drop" else feats.get(kind)
        text = text or FEATURE_LINES[kind]
        a = tts(k, text, "host", 1.08)
        vs = t + (0.05 if kind == "drop" else 0.1)
        lines.append((vs, a, "host", text, []))
        end = max(vs + len(a) / SR + 0.3, t + FEATURE_MIN[kind])
        TL.append({"kind": kind, "start": t, "end": end}); t = end
    # ---- payoff
    P = spec.get("payoff")
    if P:
        st = t
        q = tts(k, P["quiz"], P.get("speaker", "quiz"), 1.1); lines.append((st + 0.1, q, P.get("speaker", "quiz"), P["quiz"], []))
        ansAt = 0.1 + len(q) / SR + 0.2
        an = tts(k, P["answer"], "host", 1.0); lines.append((st + ansAt, an, "host", P["answer"], P.get("hot", [])))
        end = max(st + ansAt + len(an) / SR + 0.5, st + 2.8)
        P2 = dict(P); P2["ansAt"] = ansAt
        TL.append({"kind": "payoff", "start": st, "end": end, "payoff": P2}); sfx_events.append(("win", st + ansAt))
        t = end
    # ---- end card
    es = t
    outro = spec.get("outro", "Follow at flash them cards.")
    a = tts(k, outro, "host", 1.05); follow_at = es + 1.8
    lines.append((follow_at, a, "host", "Follow @flash_them_cards", []))
    END = follow_at + len(a) / SR + 1.6 + (1.3 if spec.get("comment") else 0)
    TL.append({"kind": "end", "start": es, "end": END + 1})
    N = int(END * SR)

    # ---- voice track + captions
    voice = np.zeros(N); hostv = np.zeros(N); caps = []
    for vs, a, spk, text, hot in lines:
        i = int(vs * SR); n = min(len(a), N - i)
        voice[i:i + n] += a[:n]
        if spk == "host": hostv[i:i + n] += a[:n]
        caps += chunk(text, vs, len(a) / SR, hot, spk)
    # ---- music + sfx
    music, sfx = make_music(N, moods, drop_at, END, TL, sfx_events)
    tt = np.arange(N) / SR
    venv = np.convolve(np.abs(voice), np.ones(int(.08 * SR)) / int(.08 * SR), 'same')
    duck = 1 - 0.45 * np.clip(venv / 0.05, 0, 1); fade = np.clip((END - tt) / 0.6, 0, 1)
    mix = voice + music * 0.42 * duck * fade + sfx * 0.55; mix = np.tanh(mix * 1.1) / 1.1
    sf.write(os.path.join(out, "mix_raw.wav"), np.stack([mix, mix], 1), SR)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", os.path.join(out, "mix_raw.wav"), "-af",
                    "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "48000", os.path.join(out, "mix.wav")], check=True)
    hop = SR // 30; nf = int(END * 30)
    lip = [float(np.sqrt(np.mean(hostv[i * hop:(i + 1) * hop] ** 2))) for i in range(nf)]
    m = max(lip) or 1; lip = [round(min(1, v / m * 1.6), 3) for v in lip]
    with open(os.path.join(out, "data.js"), "w") as f:
        f.write("const CAPS=" + json.dumps(caps) + ";\nconst LIP=" + json.dumps(lip) + ";\nconst TL=" + json.dumps(TL) +
                f";\nconst END={END:.3f};const FOLLOW_AT={follow_at:.3f};\nconst HEAD=" + json.dumps(spec.get("headline")) + ";\nconst CMT=" + json.dumps(spec.get("comment")) + ";\nconst FLIP=" + json.dumps(spec.get("flip_card", ["What is the powerhouse of the cell?", "Mitochondria ⚡"])) + ";\n")
    shutil.copy(os.path.join(HERE, "engine.html"), os.path.join(out, "engine.html"))
    if not os.path.exists(os.path.join(HERE, "icon.js")):
        import base64
        open(os.path.join(HERE, "icon.js"), "w").write('const ICON="data:image/png;base64,' +
            base64.b64encode(open(os.path.join(HERE, "icon.png"), "rb").read()).decode() + '";')
    shutil.copy(os.path.join(HERE, "icon.js"), os.path.join(out, "icon.js"))
    json.dump({"duration": END, "timeline": [{"kind": s["kind"], "start": round(s["start"], 2), "end": round(s["end"], 2)} for s in TL]},
              open(os.path.join(out, "timeline.json"), "w"), indent=1)
    print(f"duration {END:.1f}s")
    for s in TL: print(f"  {s['kind']:8s} {s['start']:6.2f} - {min(s['end'], END):6.2f}")
    # stills: middle of each scene
    times = [0.0] + [round((s["start"] + min(s["end"], END)) / 2, 2) for s in TL] + [round(END - 0.9, 2)]
    subprocess.run(["node", os.path.join(HERE, "render.js"), out, "stills", *map(str, times)], check=True)
    if stills_only: return
    mp4 = os.path.join(HERE, "out", f"reel-{rid}.mp4")
    subprocess.run(["node", os.path.join(HERE, "render.js"), out, "video", f"{END:.3f}", mp4], check=True)
    print("wrote", mp4, os.path.getsize(mp4) // 1024, "KB")


def chunk(text, s, dur, hot, spk):
    ws = text.split(); D = dur * 0.94
    w8 = [len(w) + (4 if w.endswith(('.', '?', '!', ',')) else 0) + 2 for w in ws]
    tot = sum(w8); times = []; c = 0
    for w in w8: times.append(s + 0.05 + D * c / tot); c += w
    grp = []; cur = []
    for i, w in enumerate(ws):
        cur.append(i)
        if len(cur) >= 3 or w.endswith(('.', '?', '!', ',')): grp.append(cur); cur = []
    if cur: grp.append(cur)
    hotset = set(h.lower().strip('.,!?') for h in hot)
    out = []
    for gi, g in enumerate(grp):
        end = times[grp[gi + 1][0]] if gi + 1 < len(grp) else s + dur + 0.25
        out.append({"t0": times[g[0]], "t1": end, "line": "q" if spk != "host" else "l",
                    "w": [{"s": ws[i], "t": times[i], "hot": ws[i].lower().strip('.,!?') in hotset or
                           (ws[i].isupper() and len(ws[i]) > 2) or ws[i][:1] == '@'} for i in g]})
    return out


def make_music(N, moods, drop_at, END, TL, sfx_events):
    rng = np.random.default_rng(7)
    music = np.zeros(N); sfx = np.zeros(N)

    def add(buf, x, at, g=1.0):
        i = int(at * SR); n = min(len(x), N - i)
        if n > 0 and i >= 0: buf[i:i + n] += g * x[:n]
    note = lambda m: 440 * 2 ** ((m - 69) / 12)

    def kick():
        n = int(.35 * SR); t = np.arange(n) / SR; f = 45 + 110 * np.exp(-t * 30)
        return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7)

    def snare():
        n = int(.25 * SR); t = np.arange(n) / SR
        return rng.normal(0, 1, n) * np.exp(-t * 18) * 0.6 + np.sin(2 * np.pi * 190 * t) * np.exp(-t * 25) * 0.5

    def clap():
        n = int(.2 * SR); x = rng.normal(0, 1, n); e = np.zeros(n)
        for o in [0, .01, .02]: i = int(o * SR); e[i:] += np.exp(-np.arange(n - i) / SR * 40)
        return x * e * 0.35

    def hat(o=False):
        n = int((.18 if o else .05) * SR); x = np.diff(np.concatenate([[0], rng.normal(0, 1, n)]))
        return x * np.exp(-np.arange(n) / SR * (12 if o else 70)) * 0.25

    def snap():
        n = int(.06 * SR); x = np.diff(np.concatenate([[0], rng.normal(0, 1, n)])); return x * np.exp(-np.arange(n) / SR * 90) * 0.5

    def bassnote(f, d):
        n = int(d * SR); t = np.arange(n) / SR
        x = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * 2 * f * t) + 0.15 * np.sign(np.sin(2 * np.pi * f * t))
        return x * np.minimum(t / .005, 1) * np.exp(-t * 3) * 0.5

    def stab(fs, d=.22):
        n = int(d * SR); t = np.arange(n) / SR; x = np.zeros(n)
        for f in fs:
            for det in (-0.4, 0.4): x += 2 * ((f + det) * t % 1) - 1
        return x / len(fs) * 0.18 * np.minimum(t / .003, 1) * np.exp(-t * 9)

    def bell(f, d=1.2):
        n = int(d * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * f * t) + .3 * np.sin(2 * np.pi * 3.01 * f * t)) * np.exp(-t * 3) * 0.22

    def whoosh(d=.45):
        n = int(d * SR); x = np.convolve(rng.normal(0, 1, n), np.ones(30) / 30, 'same'); return x * np.sin(np.pi * np.arange(n) / n) ** 2 * 1.2

    def pop(f=900):
        n = int(.08 * SR); t = np.arange(n) / SR; return np.sin(2 * np.pi * np.cumsum(f * np.exp(-t * 20) + 300) / SR) * np.exp(-t * 40) * 0.4

    def ding(f=1320):
        n = int(.6 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * 2.01 * f * t)) * np.exp(-t * 5) * 0.18

    def trom(f0, d, wob=False):
        n = int(d * SR); t = np.arange(n) / SR; f = f0 * (1 + (0.03 * np.sin(2 * np.pi * 6 * t) if wob else 0))
        if wob: f = f * (1 - 0.04 * t)
        ph = 2 * np.pi * np.cumsum(f) / SR; x = sum(np.sin(k * ph) / k ** 1.3 for k in range(1, 9))
        return x * np.minimum(t / .04, 1) * np.minimum((d - t) / .08, 1) * 0.22

    # hook moods
    for mood, a, b in moods:
        if mood == "musicbox":
            mel = [76, 79, 83, 79, 76, 79, 83, 84, 83, 79, 76, 74, 72, 74]
            i = 0; tb = a + 0.1
            while tb < b - 0.1: add(music, bell(note(mel[i % len(mel)])), tb, 0.8); i += 1; tb += 0.25
        elif mood == "sneaky":
            walk = [40, 43, 45, 46, 47, 46, 45, 43]; i = 0; tb = a
            while tb < b - 0.1:
                if i % 2 == 0: add(music, bassnote(note(walk[(i // 2) % 8]), .225), tb, 0.7)
                if i % 4 == 2: add(music, snap(), tb, 0.9)
                if i % 2 == 1: add(music, hat(), tb, 0.35)
                i += 1; tb += 0.25
        elif mood == "tense":
            i = 0; tb = a
            while tb < b - 0.1: add(music, bassnote(note([45, 45, 52, 45][i % 4]), 0.2), tb, 0.45); i += 1; tb += 0.25
        elif mood == "epic":
            i = 0; tb = a
            while tb < b - 0.1:
                add(music, kick(), tb, 0.6); add(music, stab([note(m) for m in (57, 60, 64)], .4), tb, 0.8); i += 1; tb += 0.5
        # "silence": nothing
    # sfx
    for name, at in sfx_events:
        if name == "alarm":
            for i in range(6):
                n = int(.07 * SR); t = np.arange(n) / SR; add(sfx, np.sign(np.sin(2 * np.pi * 2400 * t)) * 0.15, at + i * 0.13)
        elif name == "scratch":
            n = int(.55 * SR); t = np.arange(n) / SR
            f = np.clip(np.where(t < .2, 900 - 3000 * t, 300 + 2200 * (t - .2)), 120, None)
            car = np.sin(2 * np.pi * np.cumsum(f) / SR); s = (car * 0.6 + rng.normal(0, 1, n) * 0.25) * (np.abs(np.sin(2 * np.pi * np.cumsum(f * 0.02) / SR)) + .2) * np.exp(-t * 2)
            add(sfx, s * 0.8, at)
        elif name == "trombone":
            for i, (m, dd) in enumerate([(58, .3), (57, .3), (56, .3), (55, 1.0)]): add(sfx, trom(note(m), dd, i == 3), at + i * .32)
        elif name == "boing":
            n = int(.5 * SR); t = np.arange(n) / SR; f = 180 + 120 * np.sin(2 * np.pi * 9 * t) * np.exp(-t * 4)
            add(sfx, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 5) * 0.5, at)
        elif name == "ding":
            add(sfx, ding(), at)
        elif name == "tick":
            n = int(.025 * SR); tt2 = np.arange(n) / SR; add(sfx, np.sin(2 * np.pi * 2600 * tt2) * np.exp(-tt2 * 160) * 0.35, at)
        elif name == "whoosh":
            add(sfx, whoosh(), at, 0.7)
        elif name == "win":
            add(sfx, ding(1760), at); add(sfx, ding(2349), at + .15, 0.8); add(sfx, kick() * 1.3, at)
    # drop + beat until end
    payoff = next((s for s in TL if s["kind"] == "payoff"), None)
    dip = (payoff["start"], payoff["start"] + payoff["payoff"]["ansAt"]) if payoff else (-1, -1)
    prog = [[45, 57, 60, 64], [41, 57, 60, 65], [48, 55, 60, 64], [43, 55, 59, 62]]
    tb = drop_at; i = 0
    while tb < END - 0.6:
        ch = prog[(i // 4) % 4]; b = i % 4
        if not (dip[0] <= tb < dip[1]):
            add(music, kick(), tb, 0.95)
            if b in (1, 3): add(music, clap(), tb, 1); add(music, snare(), tb, 0.5)
            for h in range(2): add(music, hat(h == 1), tb + h * .25, 0.5)
            for e in range(2): add(music, bassnote(note(ch[0] + (12 if e else 0)), .225), tb + e * .25, 0.55)
            add(music, stab([note(m + 12) for m in ch[1:]]), tb + .25, 0.9)
        tb += 0.5; i += 1
    add(sfx, kick() * 1.2, drop_at)
    cl = rng.normal(0, 1, int(.05 * SR)) * np.exp(-np.arange(int(.05 * SR)) / SR * 120); add(sfx, cl, drop_at - 0.03)
    for s in TL[1:]:
        if s["start"] > drop_at + 0.1: add(sfx, whoosh(), s["start"] - 0.2, 0.6)
    feat = {s["kind"]: s["start"] for s in TL}
    for j in range(4): add(sfx, pop(1100), feat["ai"] + 1.1 + j * .25)
    add(sfx, ding(), feat["flip"] + 0.9); add(sfx, ding(1760), feat["flip"] + 0.95, 0.6)
    add(sfx, ding(1568), feat["games"] + 1.4)
    add(sfx, pop(700), feat["devices"] + 0.1); add(sfx, pop(700), feat["devices"] + 0.9)
    return music, sfx


if __name__ == "__main__":
    main()
