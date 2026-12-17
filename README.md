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
index.html                 the video: 19 scene clips, the POUR rail and 19 narration clips on one timeline
compositions/              one file per script scene (scene-01-why.html … scene-19-end.html)
  pour-rail.html           P O U R across the top, scenes 6 to 13 (follows the scene clips)
styles.css                 series tokens and shared pieces, then one section per scene
focus-kit.js               series motion and icon helpers, used as ADA.something(...)
assets/audio/narration/    one MP3 + word-timing transcript per script scene
docs/ADA_Video2_…Script.md the script (Draft 1.0)
docs/Narration.md          narration text, read by tools/narrate.py
docs/PROGRESS.md           what changed, session by session
REVIEW.md                  creative calls, what was checked, weakest shots
tools/narrate.py           ElevenLabs narration, Megan voice, same settings as video 1
```

### Where scenes start (seconds)

| Scene | Starts | | Scene | Starts |
| --- | --- | --- | --- | --- |
| 1 Why this video exists | 0 | | 11 Operable: navigation, time | 362 |
| 2 Series title | 31 | | 12 Understandable | 408 |
| 3 In this video | 49 | | 13 Robust | 469.5 |
| 4 What is WCAG? | 68.5 | | 14 Try it yourself | 517.5 |
| 5 Success criteria, levels | 108.5 | | 15 How compliance is tested | 565 |
| 6 The four principles | 156 | | 16 Your role | 605.5 |
| 7 Perceivable: text, structure | 196.5 | | 17 Recap | 650.5 |
| 8 Perceivable: audio, video | 248 | | 18 What's next | 688.5 |
| 9 Perceivable: color, zoom | 270.5 | | 19 End card | 706.5 |
| 10 Operable: keyboard, focus | 314 | | (end) | 714.5 |

Inside a scene, cue times are seconds into that scene's narration (from its `.transcript.json`).

## Series kit

`focus-kit.js`, the top of `styles.css` and `tools/narrate.py` are shared with the other videos in
the series. Video 1 (`../ada01`) has the full set of scene styles. When a scene here reuses one,
copy the composition and its `styles.css` section across. If you improve the kit here, copy the
change to the other videos too, so the series keeps one look.
