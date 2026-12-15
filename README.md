# ADA Video 2 (ada02)

LA County ADA Digital Accessibility Series, Video 2. A HyperFrames project: every scene is
HTML/CSS animated with GSAP, previewed in the browser and rendered to MP4 by the `hyperframes` CLI.
1920×1080 at 30 fps.

## Everyday

Run everything from this folder (`ada02/`).

| I want to… | Command |
| --- | --- |
| Open the editor/preview (Studio) | `npm run dev` (Ctrl+C stops it) |
| Check for problems | `npm run check` |
| Look at frames | `npx hyperframes snapshot --at 1,3,5` |
| Render to MP4 | `npm run render` |
| Make a scene's narration | `python3 tools/narrate.py 3` (needs `ELEVENLABS_API_KEY`; `--dry` shows the text) |

## Project map

```
index.html                 the video: every scene and narration clip on one timeline
compositions/              one file per scene (or per element of a scene)
styles.css                 series tokens and shared building blocks (from video 1)
focus-kit.js               series motion and icon helpers, used as ADA.something(...)
assets/                    fonts, images, assets/audio/narration/ (one MP3 per script scene)
docs/Narration.md          narration text, read by tools/narrate.py
docs/PROGRESS.md           what changed, session by session
tools/narrate.py           ElevenLabs narration, Megan voice, same settings as video 1
```

## Series kit

`focus-kit.js`, the top of `styles.css` and `tools/narrate.py` are shared with the other videos in
the series. Video 1 (`../ada01`) has the full set of scene styles. When a scene here reuses one,
copy the composition and its `styles.css` section across. If you improve the kit here, copy the
change to the other videos too, so the series keeps one look.
