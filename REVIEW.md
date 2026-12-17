# Review: Video 2, Understanding WCAG 2.1 in Plain Language

First full build, 2026-12-16. 19 scenes, 11:54.5 (714.5 s), 1920×1080 at 30 fps.

## Creative calls

- **Video 1's "Focus" look, not the script's navy.** The script asks for navy grounds (Treatment A,
  BG-NAVY-GRID) in scenes 1, 2, 6, 14, 17 and 19. Video 1 was built in the light Focus look instead,
  so video 2 follows video 1: ice-to-peach ground, Public Sans, the blue-to-green focus highlight,
  self-building icons, no fades.
- **Motion follows the house rules over the script's wording.** Wherever the script says "fade",
  "pulse", "flip", "glow" or "morph", things slide, grow or get the focus highlight instead.
  - "Pulse once": the highlight spreads under all the items, or ticks draw into boxes.
  - "Flip between pass and fail": the highlight moves from Passes to Fails and back.
  - "Building morphs into a browser": the building sinks and a web page rises in its place; the
    four letter tags stay.
  - "Fade to black" at the end: the end card holds, as in video 1.
- **The POUR rail (Treatment E) is one overlay clip** (`compositions/pour-rail.html`) from scene 6's
  "Imagine a resident…" to the end of scene 13. Its highlight moves P → O → U → R during the
  building questions, then sits on each principle's scenes. It is never shown by colour alone: the
  principle's name and icon sit beside the letters. Its times are read from the scene clips, so
  moving a scene moves the rail.
- **Pass and fail are always icon plus words** ("Passes: …", "Fails: …"), never colour alone.
- **Contrast numbers on screen are the real ones** for the colours drawn on pure white:
  - faint `#b9bdc9` = 1.9:1
  - ink `#1a1f36` = 16.2:1
  - control border `#8a8fa0` = 3.2:1
- **Nothing flashes**, including scene 11's flashing rule, which is a still card.
- **Sample content only.** Charts are labelled "Example". The review screen in scene 12 shows a
  sidewalk permit with no personal details.
- **Optional assets (T2 to T6) are not used.** This is the T1 base visual throughout, code-drawn
  plus the series icons. New icons were added to `focus-kit.js`: eye, hand, bulb, plug, layers,
  contrast, globe, error, cross, clock, bolt, book, mouseoff, skip, shield, gauge, ruler, contract,
  play and pinch.
- **Siteimprove is named in the narration but not shown on screen** (script Appendix C asks to
  confirm naming it). Video 1's logo file can be added to scene 15 if wanted.
- **No music, as the script says** (narration only).

## What was measured and what was only looked at

- **Measured with `hyperframes check`:**
  - 0 errors.
  - Contrast: 49 of 49 samples pass (the deliberately faint samples carry `data-layout-ignore`).
  - Runtime, motion and audio: clean.
- **Looked at:** snapshots of every scene (the start and middle of each, the scene seams, and every
  fix).
- **Not checked:**
  - Nobody has listened to the narration. It was generated and transcribed, not heard. Parakeet
    heard "Siteimprove" as "Site Improve", which is how it should sound, but it is worth a listen.
  - Phone-width readability was not checked.

## Weakest shots, and what to do with more time

- **Scene 6's County building** is drawn in simple lines. The script's OBJ-BUILDING-FRONT
  illustration would carry the analogy better.
- **Scene 1's "broken" page** (overlapping text, no label, pale button) reads as broken mainly
  through its "Breaks" label. A stronger broken layout would help.
- **Scene 16 has no letter strip for website owners** (their line is "Know what matters most to
  residents"), so that card looks emptier than the others.

## Warnings kept on purpose

- **`composition_file_too_large` on index.html.** It lists all 19 scenes and their narration,
  same as video 1.
- **Deliberate holds, marked `data-hold`:**
  - scene 6's four questions under one highlight;
  - scene 14's closing lines;
  - scene 16's content-author list;
  - the title card and the end card.

  Every other still stretch the check found (about a dozen) was filled with words or a move tied
  to the narration. The last check shows none.
