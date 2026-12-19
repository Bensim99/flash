#!/usr/bin/env bash
# One-time setup in a fresh cloud session for the 13:00 explainer Reels.
# Uses the free MIT-licensed kit github.com/artemnovitckii/claude-animation-skills (pinned), skill /stick-figure.
set -euo pipefail
KITREPO=${KITREPO:-$HOME/anim-kit}
[ -d "$KITREPO/.git" ] || GIT_LFS_SKIP_SMUDGE=1 git clone -q https://github.com/artemnovitckii/claude-animation-skills "$KITREPO"
git -C "$KITREPO" -c advice.detachedHead=false checkout -q e225238a715e5533c0c8f1579eb159a2b849760a
K="$KITREPO/kit"
[ -x "$K/.venv/bin/python" ] || python3 -m venv --system-site-packages "$K/.venv"
"$K/.venv/bin/pip" install -q sherpa-onnx scipy kokoro-onnx soundfile numpy
mkdir -p "$K/models" ~/.cache/kokoro
U=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
[ -s ~/.cache/kokoro/kokoro.onnx ] || curl -fsL -o ~/.cache/kokoro/kokoro.onnx $U/kokoro-v1.0.onnx
[ -s ~/.cache/kokoro/voices.bin ] || curl -fsL -o ~/.cache/kokoro/voices.bin $U/voices-v1.0.bin
ln -sf ~/.cache/kokoro/kokoro.onnx "$K/models/kokoro-v1.0.onnx"; ln -sf ~/.cache/kokoro/voices.bin "$K/models/voices-v1.0.bin"
P=sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8
[ -s "$K/models/$P/tokens.txt" ] || { curl -fsL -o /tmp/p.tar.bz2 https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/$P.tar.bz2 && tar xjf /tmp/p.tar.bz2 -C "$K/models" && rm /tmp/p.tar.bz2; }
ln -sfn "$(npm root -g)" "$K/node_modules"   # the pre-installed Playwright + Chromium
echo "ENGINE=$KITREPO/skills/stick-figure/engine"
