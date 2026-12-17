# Video 2 progress notes

## Session 1: project set up (2026-12-15)

- New project beside `ada01/`, started from video 1's series kit: `focus-kit.js` (moves and icons),
  `styles.css` (tokens, root and shared pieces, caption space, section cards), Public Sans, the
  County seal, `tools/narrate.py` (same ElevenLabs voice and settings).
- `index.html` holds one 5 s placeholder title card so the project previews and checks.
- Video 1 (`../ada01`) is the reference for every other scene type: copy its composition and the
  matching `styles.css` section when a scene here reuses one.

## Session 2: the whole video built from the script (2026-12-16)

- **Script:** `docs/ADA_Video2_WCAG_Plain_Language_Script.md` (Draft 1.0). Its NARRATOR text is
  copied word for word into `docs/Narration.md` (19 scenes).
- **Narration:**
  - 19 clips generated with `tools/narrate.py` (Megan, same settings as video 1), about 11,000
    characters in all.
  - Transcribed locally with Parakeet. The word timings are saved beside each MP3 as
    `EL_Megan - scene N.transcript.json`.
  - Every cue in the scene files is a word time from these.
  - Note: `hyperframes transcribe` writes `transcript.json` next to the MP3, not in the project
    folder.
- **Scenes:** one composition per script scene (`compositions/scene-NN-*.html`), plus the POUR rail
  overlay (`compositions/pour-rail.html`) across scenes 6 to 13.
  - Each scene clip starts with its narration, and runs the narration's length plus about 1.5 s.
  - The video is 714.5 s (11:54.5).
  - The old placeholder `scene-01-title.html` was removed.
- **styles.css:** sections 5 (video 2 shared pieces), 6 (POUR rail), and 7 to 16 (scenes).
- **focus-kit.js:**
  - 20 new icons.
  - New helpers:
    - `ADA.box()`: measures a highlight target.
    - `ADA.buildAll()`: builds a scene's icons and marks its masks for the layout check.
    - `ADA.clear()`: the standard one-move exit.
  - Text now waits 135% (was 110%) below its mask, so no sliver of a hidden line is left inside
    it. The layout check flagged those slivers as overlaps.
  - Fix: `clipStart()` returned 0 for a clip that does not exist (null passed `isFinite`), which
    threw the rail's times out. It now returns NaN. **Video 1's copy of the kit has the same bug**
    (harmless there while every clip exists). Copy the kit across if you want the series to match.
- **Check:** 0 errors. Contrast 49 of 49. Warnings kept are listed in `REVIEW.md`.
- **Not done:**
  - Not rendered.
  - Optional assets (T2 to T6) not used.
  - Appendix C facts not verified (counts, TD 24-03, the 30% figure, naming Siteimprove).
