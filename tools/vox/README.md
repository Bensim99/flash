# Vox paper-collage hook Reels

Made with the `vox` skill of the MIT kit github.com/artemnovitckii/claude-animation-skills (commit e225238a).
Each folder holds a custom scene (`template` in the spec), the voice script, the music/sfx mixer and (002) the final `mix.wav`.

Render (about 50 min in the cloud, much faster on a Mac with a GPU):
```
git clone https://github.com/artemnovitckii/claude-animation-skills ~/anim-kit && cd ~/anim-kit && git checkout e225238a715e5533c0c8f1579eb159a2b849760a
bash kit/setup.sh            # three.js, GSAP, HyperFrames
cd <this folder> && python3 ~/anim-kit/skills/vox/build.py hook2.vox.json     # -> hook2.vox.mp4 (silent)
ffmpeg -i hook2.vox.mp4 -i mix.wav -map 0:v -map 1:a -c:v libx264 -preset slow -b:v 4200k -maxrate 4800k -bufsize 9600k -pix_fmt yuv420p -profile:v high \
  -af "alimiter=limit=0.8:attack=2:release=60,loudnorm=I=-14:TP=-1.5:LRA=9" -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart ig.mp4
```
