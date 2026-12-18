# LA County ADA Digital Accessibility Series
## Video 2 — Understanding WCAG 2.1 in Plain Language

**Script version:** Draft 1.0
**Track:** Core video (for all roles)
**Format:** Narration-only (single off-camera narrator, ElevenLabs voice), no music
**Build method:** HyperFrames (HTML-based animated graphics), with audio imported from ElevenLabs
**Estimated runtime:** about 11:11 (narration estimated from the Video 1 audio pace; replace with actual audio lengths as they are generated)
**Series context:** Follows Video 1 (Introduction). Leads into Video 3 (The Compliance Process) and the role guides.

This script uses the same format, style guide, treatments, asset tiers and shared asset library as Video 1 (see *ADA_Intro_Video_Script_v2.md*, Sections 0.2 to 0.6 and the Asset Library). Only what is new for Video 2 is defined here. Library IDs (ICO-, BG-, OBJ-, STK-, SC-, AIV-) refer to Video 1's library unless listed in "Video 2 library additions" below.

---

## 0. HOW TO READ THIS SCRIPT

| Element | Meaning |
|---|---|
| **NARRATOR** | Exact dialogue, to be recorded verbatim. |
| **BASE VISUAL (T1)** | The animated-graphics version of the scene: the standard and the fallback. Built from code-drawn shapes, text and library icons only. |
| **BEATS** | Lettered visual beats keyed to cue phrases from the dialogue, so animation can follow the audio. |
| **ON-SCREEN TEXT** | Exact text on screen. |
| **ALT TEXT** | Long description for diagrams (transcript and hosting page). |
| **OPTIONAL ASSETS** | Supplements and replacements from tiers T2 to T6, listed separately after the description, each tied to beat letters. |

**Timing note:** Scene timing is flexible. Durations here are estimates. Beats are keyed to dialog cues, and holds and transitions can be lengthened or shortened to fit each scene's ElevenLabs audio track.

### 0.1 Treatment E: the POUR rail (new, recurring)

A small rail of four letters (P, O, U, R) sits at the top-left of every principle scene (Scenes 6 to 13). The current principle is highlighted in gold with a bolder weight (not color alone) and its icon (ICO-EYE, ICO-HAND, ICO-LIGHTBULB, ICO-PLUG) appears beside the letter. Build it once as a reusable HyperFrames component.

### 0.2 Demo-graphics rules for this video

- Mark every "good" and "bad" example with **both an icon and a text label** (check or X plus 'Passes' or 'Fails'). Never rely on color alone, since the video teaches that rule.
- No example may flash or strobe, including the scene about flashing (Scene 11), which uses a static warning card.
- Sample content (chart data, messages) is illustrative; label charts "Example."
- Contrast demos must show the ratio as live text and must themselves meet AA contrast.

---

## VIDEO 2 OUTLINE

| Section | Scenes | Key points | Sources |
|---|---|---|---|
| Opening | 1-3 | Purpose, audience, agenda | Video 1 |
| What WCAG is | 4-5 | W3C, version 2.1, success criteria, Levels A/AA/AAA, what TD 24-03 requires | Deck slide 9; general WCAG |
| The four principles | 6 | POUR with building analogy | General WCAG |
| Perceivable | 7-9 | Alt text, structure, captions, audio description, transcripts, contrast, color, resize, reflow | General WCAG; Deck slides 7-8 |
| Operable | 10-11 | Keyboard, traps, focus, skip links, titles, link text, time, flashing, gestures | General WCAG; Deck slide 7 |
| Understandable | 12 | Language, predictability, labels, errors | General WCAG |
| Robust | 13 | Name/role/state, status messages | General WCAG; Deck slide 7 |
| Try it yourself | 14 | Five-step self-check | Original |
| Testing and roles | 15-16 | Automated vs manual, role signposting | Deck slide 11; Video 1 |
| Close | 17-19 | Recap, next steps | Video 1 |

---

# VIDEO 2 LIBRARY ADDITIONS

## New icons (T2, SVG)

Specs (same as the Video 1 icon set): *SVG, viewBox 0 0 48 48, outlined style, 2 px stroke (at 48 px), rounded caps and joins, stroke=currentColor, fill=none (small solid accents allowed), no text inside the icon, single-color so HyperFrames can recolor it (navy, white, or gold), consistent visual weight across the whole set.*

| ID | Description |
|---|---|
| ICO-EYE | open eye (perceivable) |
| ICO-HAND | open hand with a pointing finger (operable) |
| ICO-LIGHTBULB | light bulb (understandable) |
| ICO-PLUG | plug connecting to a socket (robust, works with other tools) |
| ICO-LAYERS | three stacked layers (levels) |
| ICO-CONTRAST | circle half filled, half outline (contrast) |
| ICO-IMAGE | picture frame with a mountain and sun and a small tag |
| ICO-HEADINGS | page outline with H1 and H2 markers |
| ICO-GLOBE | globe with meridian lines (language) |
| ICO-ERROR | triangle with an exclamation mark |
| ICO-CLOCK | clock face |
| ICO-BOLT | lightning bolt (flashing) |
| ICO-BOOK | open book (guidelines) |
| ICO-MOUSE-OFF | computer mouse with a diagonal slash |
| ICO-SKIP | arrow jumping over a short bar (skip link) |

## New transparent objects (T4)

Transparency instruction is included in the prompt; keep it when you paste.

| ID | Prompt |
|---|---|
| OBJ-BUILDING-FRONT | Flat vector illustration of a County civic building front: entrance steps with an accessible ramp, a clear sign above the door, an automatic door, and a service counter visible through the glass. Navy, gray and gold palette, friendly and modern. Render on a fully transparent background with a 0% alpha channel (true transparency; no checkerboard pattern, no white or gray background, no backdrop or ground shadow plate). The background must be 0% alpha. |

## New stock list entries (T5)

| ID | Search terms | What to look for | Likely scenes |
|---|---|---|---|
| STK-16 | video editing timeline captions subtitles | Caption text being edited on a video timeline. | Video 2 Scene 8 |

## New screen-capture entries (T6)

Use the same still-screenshots-plus-animated-cursor method as Video 1.

| ID | Screen | Capture list |
|---|---|---|
| SC-08 | A County web page used for the 'try it yourself' demo | Stills of: Tab-key focus moving across links, the page at 100% and at 200% zoom, and the page with video captions on. |

---

# OPENING

---

## SCENE 1 — Why This Video Exists
**Type:** Animated recap + question | **Est. narration:** ~28 sec (replace with actual audio length)

**NARRATOR:**
"In the introduction, we said that County websites, apps, and documents must meet W-C-A-G two-point-one, Levels A and A-A. You may have nodded along and thought: that sounds technical. What does it actually mean?

That's what this video is for. We'll take the standard apart in plain language, so that whether you manage a department, build web pages, write content, or buy technology, you'll know what "accessible" really looks like, and what it looks like when it breaks."

**BASE VISUAL (T1: animated graphics, the standard and fallback):**
Navy background. A chip reading 'WCAG 2.1, Level A + AA' appears, picks up a question mark, then breaks into four empty cards. Four role icons appear, then a 'works' page and a 'broken' page are shown side by side (code-drawn mock pages).

**BEATS (synced to dialog cues):**

| Beat | Cue in the dialog | What happens on screen |
|---|---|---|
| A | 'In the introduction, we said...' | Chip 'WCAG 2.1, Level A + AA' with ICO-BOOK slides in. |
| B | 'You may have nodded along and thought: that sounds technical.' | A question mark pops onto the chip. |
| C | 'We'll take the standard apart in plain language...' | Chip splits into four empty rounded cards. |
| D | '...whether you manage a department, build web pages, write content, or buy technology...' | Four role icons appear in turn: ICO-PODIUM, ICO-CODE, ICO-PENCIL-DOC, ICO-CONTRACT. |
| E | '...what "accessible" really looks like, and what it looks like when it breaks.' | Two mock pages slide in: a clean one with a gold check and a broken one (overlapping text, missing labels) with a warning icon. Status is shown by icon and label, not color alone. |

**ON-SCREEN TEXT:** WCAG 2.1, Level A and AA. What does it actually mean?

**LIBRARY ASSETS USED BY THE BASE VISUAL:** ICO-BOOK, ICO-PODIUM, ICO-CODE, ICO-PENCIL-DOC, ICO-CONTRACT, BG-NAVY-GRID

**OPTIONAL ASSETS (supplements and replacements):**

| Asset | Tier | Beat(s) | Role | Spec / prompt / search |
|---|---|---|---|---|
| OBJ-PERSON-1, OBJ-PERSON-5, OBJ-PERSON-4 | T4 | D | Replace: the role icons | Illustrated people for each role. |
| STK-04 | T5 | E | Supplement | Hands-on-keyboard clip behind the two mock pages. |

---

## SCENE 2 — Series Title Card
**Type:** Title card | **Est. narration:** ~16 sec (replace with actual audio length)

**NARRATOR:**
"Welcome to Video Two of the A-D-A Digital Accessibility Series: Understanding W-C-A-G two-point-one in plain language.

This video is for everyone, no matter your role. The role-specific videos build on it, so it's a good one to watch before you jump ahead to your own."

**BASE VISUAL (T1: animated graphics, the standard and fallback):**
Treatment A title card on navy, matching Video 1: County seal, headline 'ADA Digital Accessibility Series' (white), 'Video 2: Understanding WCAG 2.1 in Plain Language' (gold), 'For all roles' (white).

**BEATS (synced to dialog cues):**

| Beat | Cue in the dialog | What happens on screen |
|---|---|---|
| A | 'Welcome to Video Two...' | Seal, headline and underline animate in. |
| B | 'This video is for everyone, no matter your role.' | Sub-line 'For all roles' appears with ICO-PEOPLE. |
| C | '...a good one to watch before you jump ahead to your own.' | Hold, then fade. |

**ON-SCREEN TEXT:** ADA Digital Accessibility Series | Video 2: Understanding WCAG 2.1 in Plain Language | For all roles

**LIBRARY ASSETS USED BY THE BASE VISUAL:** BG-NAVY-GRID, ICO-PEOPLE

**OPTIONAL ASSETS (supplements and replacements):**

| Asset | Tier | Beat(s) | Role | Spec / prompt / search |
|---|---|---|---|---|
| BG-SKYLINE-OPEN | T3 | A-C | Replace: plain navy background | Same skyline title background as Video 1. |
| County seal (provided file) | Provided | A | Required | Official seal file. |

---

## SCENE 3 — What We'll Cover
**Type:** Animated agenda list | **Est. narration:** ~16 sec (replace with actual audio length)

**NARRATOR:**
"Here's what we'll cover. What W-C-A-G is, and who writes it. The levels, and which ones the County requires. The four principles that organize everything. A quick self-check you can try today. How compliance is tested. And where to go next for your role."

**BASE VISUAL (T1: animated graphics, the standard and fallback):**
Light background, title 'In this video'. Six numbered cards appear one by one as each item is named; the current card gets a gold outline.

**BEATS (synced to dialog cues):**

| Beat | Cue in the dialog | What happens on screen |
|---|---|---|
| A | 'What W-C-A-G is, and who writes it.' | Card 1 (ICO-BOOK). |
| B | 'The levels, and which ones the County requires.' | Card 2 (ICO-LAYERS). |
| C | 'The four principles that organize everything.' | Card 3 (ICO-GRID). |
| D | 'A quick self-check you can try today.' | Card 4 (ICO-CHECKLIST). |
| E | 'How compliance is tested.' | Card 5 (ICO-RADAR). |
| F | 'And where to go next for your role.' | Card 6 (ICO-PEOPLE). |

**ON-SCREEN TEXT:** In this video

**LIBRARY ASSETS USED BY THE BASE VISUAL:** ICO-BOOK, ICO-LAYERS, ICO-GRID, ICO-CHECKLIST, ICO-RADAR, ICO-PEOPLE, BG-LIGHT-SOFT

**OPTIONAL ASSETS (supplements and replacements):**

| Asset | Tier | Beat(s) | Role | Spec / prompt / search |
|---|---|---|---|---|
| BG-LIGHT-SOFT | T3 | A-F | Supplement | Shared light background. |

---

# SECTION 1: WHAT IS WCAG?

---

## SCENE 4 — What Is WCAG?
**Type:** Explainer with timeline | **Est. narration:** ~37 sec (replace with actual audio length)

**NARRATOR:**
"W-C-A-G stands for the Web Content Accessibility Guidelines. It's published by the World Wide Web Consortium, the international group that sets the standards the web runs on. Version two point one was released in two thousand eighteen. It builds on the earlier version, two point zero, and adds requirements for mobile devices, for people with low vision, and for people with cognitive and learning disabilities.

Think of W-C-A-G as a shared yardstick. Instead of arguing about whether a page is "accessible enough," everyone measures against the same list of testable requirements, whether you're a developer, an auditor, or a resident reporting a problem."

**BASE VISUAL (T1: animated graphics, the standard and fallback):**
Light background. The letters W-C-A-G expand into the full name. A small timeline shows version 2.0 (2008) then 2.1 (2018) with three added-focus chips. A ruler graphic measures three sample items (page, form, video) at the end.

**BEATS (synced to dialog cues):**

| Beat | Cue in the dialog | What happens on screen |
|---|---|---|
| A | 'W-C-A-G stands for the Web Content Accessibility Guidelines.' | Letters expand into the full name. |
| B | 'It's published by the World Wide Web Consortium...' | Chip 'W3C' and ICO-GLOBE appear. |
| C | 'Version two point one was released in two thousand eighteen... adds requirements for mobile devices, for people with low vision, and for people with cognitive and learning disabilities.' | Timeline draws from 2.0 to 2.1; three chips pop up: Mobile (ICO-PHONE), Low vision (ICO-MAGNIFIER), Cognitive and learning (ICO-LIGHTBULB). |
| D | 'Think of W-C-A-G as a shared yardstick.' | Ruler graphic slides in. |
| E | '...whether you're a developer, an auditor, or a resident reporting a problem.' | Three people icons line up along the ruler, each holding the same ruler. |

**ON-SCREEN TEXT:** Web Content Accessibility Guidelines (WCAG) | Published by the W3C | 2.0 (2008) to 2.1 (2018): mobile, low vision, cognitive

**ALT TEXT (for transcript and hosting page):** A timeline from WCAG 2.0 in 2008 to WCAG 2.1 in 2018, with three added areas: mobile, low vision, and cognitive and learning disabilities, followed by a ruler used by three different people.

**LIBRARY ASSETS USED BY THE BASE VISUAL:** ICO-GLOBE, ICO-PHONE, ICO-MAGNIFIER, ICO-LIGHTBULB, ICO-BOOK, BG-LIGHT-SOFT

**OPTIONAL ASSETS (supplements and replacements):**

| Asset | Tier | Beat(s) | Role | Spec / prompt / search |
|---|---|---|---|---|
| V2-S4-1 | T2 | D, E | Supplement | Ruler/yardstick SVG with tick marks and a movable pointer. |
| OBJ-PERSON-5, OBJ-PERSON-4, OBJ-PERSON-1 | T4 | E | Replace: the people icons | Developer, auditor and resident illustrations. |

---

## SCENE 5 — Success Criteria and the Three Levels
**Type:** Nested levels diagram | **Est. narration:** ~45 sec (replace with actual audio length)

**NARRATOR:**
"Each requirement in W-C-A-G is called a success criterion. A success criterion is written so it can be tested: a page either meets it or it doesn't. Version two point one has seventy-eight of them, sorted into three levels.

Level A is the essentials: the barriers that would completely block some people. Level A-A builds on those, and covers barriers that make a page hard to use, such as low color contrast. Level triple-A is the highest level. It's valuable, but it's not realistic to require every page on every site to meet it.

The County's directive, T-D twenty-four dash oh-three, requires Level A and Level A-A. Together, that's fifty success criteria. That's the list your websites and mobile apps are measured against."

**BASE VISUAL (T1: animated graphics, the standard and fallback):**
Light background. A single card labeled 'Success criterion' flips between 'Pass' and 'Fail' icons. Then three nested rounded rectangles build: A innermost, AA around it, AAA outermost, with counts. A gold bracket around A and AA reads 'Required by TD 24-03: 50 success criteria'. AAA dims.

**BEATS (synced to dialog cues):**

| Beat | Cue in the dialog | What happens on screen |
|---|---|---|
| A | 'Each requirement in W-C-A-G is called a success criterion... either meets it or it doesn't.' | Card flips between a check (Pass) and an X (Fail), each with a text label. |
| B | 'Version two point one has seventy-eight of them, sorted into three levels.' | Nested diagram builds with counts: 30, 20, 28 and a total of 78. |
| C | 'Level A is the essentials...' | Inner block highlights with ICO-SHIELD-CHECK and the tag 'Essentials'. |
| D | 'Level A-A builds on those... such as low color contrast.' | Middle ring highlights with ICO-CONTRAST and the tag 'Usable'. |
| E | 'Level triple-A is the highest level... not realistic to require every page...' | Outer ring highlights lightly, then dims; tag 'Highest level, not required for all pages'. |
| F | '...requires Level A and Level A-A. Together, that's fifty success criteria...' | Gold bracket around A and AA with 'TD 24-03: 50 success criteria'; websites and mobile apps icons (ICO-BROWSER, ICO-PHONE) appear beside it. |

**ON-SCREEN TEXT:** Success criterion: testable, pass or fail | Level A (30), Level AA (20), Level AAA (28) = 78 | TD 24-03 requires A + AA = 50

**ALT TEXT (for transcript and hosting page):** Three nested layers: Level A with 30 success criteria inside Level AA with 20 inside Level AAA with 28, for a total of 78. A bracket around Level A and Level AA marks the 50 criteria required by TD 24-03.

**LIBRARY ASSETS USED BY THE BASE VISUAL:** ICO-CHECK, ICO-SHIELD-CHECK, ICO-CONTRAST, ICO-LAYERS, ICO-BROWSER, ICO-PHONE, BG-LIGHT-SOFT

**OPTIONAL ASSETS (supplements and replacements):**

| Asset | Tier | Beat(s) | Role | Spec / prompt / search |
|---|---|---|---|---|
| V2-S5-1 ★ | T2 | B-F | Replace: the code-drawn nested rectangles | Nested levels SVG (A inside AA inside AAA), each level a separate group so it can be highlighted individually. |

---

# SECTION 2: THE FOUR PRINCIPLES (POUR)

---

## SCENE 6 — The Four Principles: POUR
**Type:** Four-card diagram + analogy | **Est. narration:** ~34 sec (replace with actual audio length)

**NARRATOR:**
"W-C-A-G organizes those requirements under four principles. They spell P-O-U-R: perceivable, operable, understandable, and robust.

Here's a way to remember them. Imagine a resident arriving at a County building. Can they perceive the signs and directions? Can they operate the doors, ramps, and elevators? Can they understand what's being asked of them at the counter? And does the building work with whatever each visitor brings, such as a wheelchair, a cane, or a service animal?

A website is the same kind of building, and every requirement in W-C-A-G fits one of those four questions."

**BASE VISUAL (T1: animated graphics, the standard and fallback):**
Navy background. Four large cards appear: P (ICO-EYE), O (ICO-HAND), U (ICO-LIGHTBULB), R (ICO-PLUG). Then a County building illustration with four highlighted hotspots: sign, door/ramp, counter, whole building. The recurring 'POUR rail' (small P-O-U-R letters at top-left; see Treatment E) first appears here.

**BEATS (synced to dialog cues):**

| Beat | Cue in the dialog | What happens on screen |
|---|---|---|
| A | 'W-C-A-G organizes those requirements under four principles. They spell P-O-U-R...' | Four cards appear one letter at a time with their words. |
| B | 'Imagine a resident arriving at a County building. Can they perceive the signs and directions?' | Cards shrink into a rail; building appears; the sign glows (ICO-EYE tag). |
| C | 'Can they operate the doors, ramps, and elevators?' | Door and ramp glow (ICO-HAND tag). |
| D | 'Can they understand what's being asked of them at the counter?' | Counter glows (ICO-LIGHTBULB tag). |
| E | '...does the building work with whatever each visitor brings, such as a wheelchair, a cane, or a service animal?' | Whole building outlines (ICO-PLUG tag). |
| F | 'A website is the same kind of building...' | Building morphs into a browser window; the four tags stay along the edge. |

**ON-SCREEN TEXT:** POUR: Perceivable, Operable, Understandable, Robust

**ALT TEXT (for transcript and hosting page):** Four cards labeled Perceivable, Operable, Understandable and Robust, then a County building with a sign, a door and ramp, a service counter, and the whole building each mapped to one principle.

**LIBRARY ASSETS USED BY THE BASE VISUAL:** ICO-EYE, ICO-HAND, ICO-LIGHTBULB, ICO-PLUG, ICO-BUILDING, ICO-BROWSER, BG-NAVY-GRID

**OPTIONAL ASSETS (supplements and replacements):**

| Asset | Tier | Beat(s) | Role | Spec / prompt / search |
|---|---|---|---|---|
| OBJ-BUILDING-FRONT | T4 | B-E | Replace: the code-drawn building | Illustrated County building front with sign, ramp, door and counter. |
| V2-S6-1 ★ | T2 | A | Supplement | Four-card POUR layout SVG with each card as a separate group. |
| STK-09 | T5 | B-E | Supplement | Real civic building exterior, dimmed, behind the illustration. |

---

# SECTION 3: PERCEIVABLE

---

## SCENE 7 — Perceivable: Text Alternatives and Structure
**Type:** Principle explainer with demos | **Est. narration:** ~53 sec (replace with actual audio length)

**NARRATOR:**
"First: perceivable. Information has to be presented in a way every resident can take in, whether they see it, hear it, or read it through braille or speech.

The most familiar example is text alternatives. Every meaningful image needs a short text description, called alt text, so a screen reader can tell the user what the image shows. A chart of permit wait times, for instance, needs alt text that conveys what the chart shows, not just the words "bar chart." Decorative images, on the other hand, should be marked so screen readers skip them.

Structure is part of this, too. When a page uses real headings, lists, and table headers, assistive technology can announce that structure. When someone just makes text big and bold to look like a heading, the page looks right, but a screen reader user hears one long, flat wall of text."

**BASE VISUAL (T1: animated graphics, the standard and fallback):**
Light background with the POUR rail highlighting P. Left demo: a code-drawn chart with two alt-text speech bubbles: 'Bar chart.' marked with an X icon and 'Chart of permit wait times by month, falling steadily.' marked with a check icon (sample content, labeled 'Example'). A decorative flourish image tagged 'skip'. Right demo: two heading examples, each with a 'What a screen reader announces' panel.

**BEATS (synced to dialog cues):**

| Beat | Cue in the dialog | What happens on screen |
|---|---|---|
| A | 'First: perceivable. Information has to be presented in a way every resident can take in...' | P highlights on the rail; ICO-EYE and a row of three small icons (see, hear, braille/speech). |
| B | 'The most familiar example is text alternatives... alt text...' | Chart appears; a speech bubble with the weak alt text, then the strong one replaces it. |
| C | 'Decorative images, on the other hand, should be marked so screen readers skip them.' | A decorative flourish shows a small 'skip' tag. |
| D | 'When a page uses real headings, lists, and table headers, assistive technology can announce that structure.' | Panel: 'Heading level 1: Permit fees' with a check. |
| E | '...just makes text big and bold... one long, flat wall of text.' | Panel: styled text announced as plain 'Permit fees', followed by an X and the label 'No structure'. |

**ON-SCREEN TEXT:** P: Perceivable | Alt text says what the image shows | Real headings vs. styled text

**LIBRARY ASSETS USED BY THE BASE VISUAL:** ICO-EYE, ICO-IMAGE, ICO-HEADINGS, ICO-SCREENREADER, ICO-CHECK, BG-LIGHT-SOFT

**OPTIONAL ASSETS (supplements and replacements):**

| Asset | Tier | Beat(s) | Role | Spec / prompt / search |
|---|---|---|---|---|
| V2-S7-1 | T2 | B, C | Supplement | Page mockup SVG with an image, an alt-text tag and a decorative-image tag. |
| STK-06 | T5 | A | Supplement | Screen-reader user clip in the corner. |
| OBJ-LAPTOP | T4 | D, E | Replace: the code-drawn page frame | Transparent laptop with the heading demos on its screen. |

---

## SCENE 8 — Perceivable: Audio and Video
**Type:** Principle explainer with demos | **Est. narration:** ~19 sec (replace with actual audio length)

**NARRATOR:**
"Audio and video need alternatives as well. Prerecorded videos need accurate captions, and live events need live captions. Videos where important things happen only on screen also need audio description, a narrated track that describes what's being shown. And audio-only content, like a podcast or a recorded message, needs a transcript."

**BASE VISUAL (T1: animated graphics, the standard and fallback):**
Light background, POUR rail on P. Four short demos appear in turn in a 2x2 grid: a video player with a caption bar; a live-meeting window with a 'Live captions' bar; a video with a 'Description track' waveform labeled 'A narrator describes the screen'; an audio file with a 'Transcript' page beside it.

**BEATS (synced to dialog cues):**

| Beat | Cue in the dialog | What happens on screen |
|---|---|---|
| A | 'Prerecorded videos need accurate captions...' | Cell 1: caption bar types in under a play bar (ICO-CAPTIONS). |
| B | '...and live events need live captions.' | Cell 2: live-meeting window with a 'Live captions' bar updating. |
| C | 'Videos where important things happen only on screen also need audio description...' | Cell 3: a second audio track appears with a speech bubble 'A woman hands a form across the counter.' (sample). |
| D | 'And audio-only content... needs a transcript.' | Cell 4: audio wave turns into a transcript page (ICO-DOC). |

**ON-SCREEN TEXT:** Captions (recorded and live) | Audio description | Transcripts for audio-only

**LIBRARY ASSETS USED BY THE BASE VISUAL:** ICO-CAPTIONS, ICO-PLAY-CC, ICO-MIC, ICO-DOC, ICO-EYE, BG-LIGHT-SOFT

**OPTIONAL ASSETS (supplements and replacements):**

| Asset | Tier | Beat(s) | Role | Spec / prompt / search |
|---|---|---|---|---|
| STK-08 | T5 | A | Replace: the code-drawn player | Captions-on-screen clip. |
| STK-16 | T5 | A | Supplement | Caption-editing timeline clip. |
| STK-07 | T5 | D | Supplement | Person speaking into a microphone, for the audio-only cell. |

---

## SCENE 9 — Perceivable: Color, Contrast, and Magnification
**Type:** Principle explainer with demos | **Est. narration:** ~45 sec (replace with actual audio length)

**NARRATOR:**
"Then there's how things look. Text must have enough contrast against its background: at least four-point-five to one for regular text, and three to one for large text. Buttons, form borders, and icons that carry meaning need at least three to one as well.

Color can't be the only way to show something, like marking required fields only in red, or showing an error only by turning a border red.

And the page has to survive magnification. Text must be able to enlarge to two hundred percent without losing content, and when a page is zoomed way in, or viewed on a narrow phone screen, it has to reflow into a single column instead of forcing people to scroll sideways to read every line."

**BASE VISUAL (T1: animated graphics, the standard and fallback):**
Light background, POUR rail on P. Demo 1: two text swatches, one faint gray on white labeled 'Too low', one dark on white labeled '4.5:1 or more', each with an X or check icon. Demo 2: two form fields, one with only a red border, one with a red border plus an error icon and text 'Required'. Demo 3: a page at 100%, then at 200%, then reflowing into one narrow column.

**BEATS (synced to dialog cues):**

| Beat | Cue in the dialog | What happens on screen |
|---|---|---|
| A | 'Text must have enough contrast... four-point-five to one... three to one for large text.' | Two swatches with ratios shown as live text and icons. |
| B | 'Buttons, form borders, and icons that carry meaning need at least three to one as well.' | A button outline and an icon are highlighted with a '3:1' tag. |
| C | 'Color can't be the only way to show something...' | Form field example: color-only (X) versus color plus icon and text (check). |
| D | 'Text must be able to enlarge to two hundred percent without losing content...' | Page scales to 200% with ICO-MAGNIFIER; nothing gets cut off. |
| E | '...reflow into a single column instead of forcing people to scroll sideways...' | The wide page collapses into a narrow phone-width column. |

**ON-SCREEN TEXT:** Contrast: 4.5:1 text, 3:1 large text and controls | Don't rely on color alone | 200% zoom and reflow

**LIBRARY ASSETS USED BY THE BASE VISUAL:** ICO-CONTRAST, ICO-MAGNIFIER, ICO-PHONE, ICO-ERROR, ICO-CHECK, BG-LIGHT-SOFT

**OPTIONAL ASSETS (supplements and replacements):**

| Asset | Tier | Beat(s) | Role | Spec / prompt / search |
|---|---|---|---|---|
| V2-S9-1 | T2 | A, B | Replace: the code-drawn swatches | Contrast swatch SVGs (several text/background pairs with live-text ratio labels). |
| V2-S9-2 ★ | T2 | D, E | Supplement | Wide-to-narrow reflow SVG animation frames (page at 100%, 200%, and mobile column). |
| STK-02 | T5 | D | Supplement | Person using magnified text on a tablet. |
| STK-15 | T5 | E | Supplement | Hands using a smartphone. |

---

# SECTION 4: OPERABLE

---

## SCENE 10 — Operable: Keyboard Access and Focus
**Type:** Principle explainer with demos | **Est. narration:** ~48 sec (replace with actual audio length)

**NARRATOR:**
"Second: operable. Every function on a page has to work for people who don't use a mouse. That includes people who use a keyboard, a switch, voice control, or a screen reader.

The test is simple: can you do everything with the Tab, Enter, Space, and arrow keys? Menus, buttons, forms, pop-ups, and video players all have to be reachable and usable. And nothing can trap you. If the Tab key takes you into a pop-up or a video player, you must be able to get back out.

Equally important, you have to be able to see where you are. A visible focus indicator, usually an outline, shows which button or link is currently selected. When developers remove that outline to make the page look cleaner, keyboard users lose their place entirely."

**BASE VISUAL (T1: animated graphics, the standard and fallback):**
Light background, POUR rail on O. A code-drawn mini page with a nav bar, three buttons, a form, and a pop-up. A gold focus ring hops across elements via Tab. A key row (Tab, Enter, Space, arrows) sits at the bottom. A pop-up demo shows a trap (X) and an exit (check). Final demo: a button with a visible outline versus the same button with no outline.

**BEATS (synced to dialog cues):**

| Beat | Cue in the dialog | What happens on screen |
|---|---|---|
| A | 'Second: operable. Every function on a page has to work for people who don't use a mouse...' | O highlights; ICO-MOUSE-OFF; icons for keyboard, switch (ICO-KEYBOARD), voice (ICO-MIC), screen reader (ICO-SCREENREADER). |
| B | '...can you do everything with the Tab, Enter, Space, and arrow keys?' | Key row appears; focus ring hops across the page elements. |
| C | 'And nothing can trap you...' | Focus enters a pop-up and loops (X, 'Trapped'); then a version with an exit key (check, 'Escape works'). |
| D | 'A visible focus indicator... shows which button or link is currently selected.' | Button with a gold outline. |
| E | 'When developers remove that outline... keyboard users lose their place entirely.' | Same button without the outline; focus ring fades away; question mark appears (a single fade, no flashing). |

**ON-SCREEN TEXT:** O: Operable | Tab, Enter, Space, arrow keys | No keyboard traps | Visible focus

**LIBRARY ASSETS USED BY THE BASE VISUAL:** ICO-HAND, ICO-MOUSE-OFF, ICO-KEYBOARD, ICO-MIC, ICO-SCREENREADER, BG-LIGHT-SOFT

**OPTIONAL ASSETS (supplements and replacements):**

| Asset | Tier | Beat(s) | Role | Spec / prompt / search |
|---|---|---|---|---|
| OBJ-KEYBOARD | T4 | B | Replace: the code-drawn key row | Illustrated keyboard with the Tab key highlighted. |
| OBJ-SWITCH | T4 | A | Supplement | Adaptive switch graphic. |
| STK-04 | T5 | B | Supplement | Hands on a keyboard. |
| SC-08 | T6 | B, D, E | Replace: the code-drawn mini page | Real screenshots showing Tab focus moving across a County page, with an animated cursor and focus-ring highlight. |

---

## SCENE 11 — Operable: Navigation, Time, Flashing, and Gestures
**Type:** Principle explainer with demos | **Est. narration:** ~46 sec (replace with actual audio length)

**NARRATOR:**
"Operable also covers how people find their way. A skip link lets keyboard and screen reader users jump past the navigation menu to the main content, instead of tabbing through the same twenty links on every page. Pages need clear titles, headings that describe their sections, and links that make sense out of context, so "Read more" becomes "Read more about permit fees."

People also need enough time. If a session is going to time out, users should be warned and able to extend it. Nothing may flash more than three times in any one second, because flashing can trigger seizures. And functions that depend on complex gestures, like pinching or swiping, need a simple alternative, such as a button, for people who can't perform those gestures."

**BASE VISUAL (T1: animated graphics, the standard and fallback):**
Light background, POUR rail on O. Five calm demos in sequence: a 'Skip to main content' link jumping over a nav bar; two link examples ('Read more' with X, 'Read more about permit fees' with a check); a session time-out dialog with an 'Extend my session' button; a static warning card with ICO-BOLT and the text 'No more than 3 flashes per second' (nothing on screen flashes); a pinch gesture shown next to a '+' button alternative.

**BEATS (synced to dialog cues):**

| Beat | Cue in the dialog | What happens on screen |
|---|---|---|
| A | 'A skip link lets keyboard and screen reader users jump past the navigation menu...' | Skip-link demo (ICO-SKIP). |
| B | '...links that make sense out of context...' | Two link examples. |
| C | 'People also need enough time...' | Time-out dialog with an 'Extend my session' button (ICO-CLOCK). |
| D | 'Nothing may flash more than three times in any one second...' | Static warning card (no animation flicker). |
| E | '...complex gestures, like pinching or swiping, need a simple alternative...' | Pinch hand icon beside a '+' button. |

**ON-SCREEN TEXT:** Skip links | Clear titles, headings, link text | Time-out warnings | No more than 3 flashes per second | Gesture alternatives

**LIBRARY ASSETS USED BY THE BASE VISUAL:** ICO-HAND, ICO-SKIP, ICO-LINK, ICO-CLOCK, ICO-BOLT, ICO-CHECK, BG-LIGHT-SOFT

**OPTIONAL ASSETS (supplements and replacements):**

| Asset | Tier | Beat(s) | Role | Spec / prompt / search |
|---|---|---|---|---|
| OBJ-PHONE | T4 | E | Supplement | Phone graphic for the gesture demo. |
| STK-15 | T5 | E | Supplement | Hand pinching a phone screen. |

---

# SECTION 5: UNDERSTANDABLE

---

## SCENE 12 — Understandable: Language, Predictability, and Forms
**Type:** Principle explainer with demos | **Est. narration:** ~60 sec (replace with actual audio length)

**NARRATOR:**
"Third: understandable. People have to be able to read the content, make sense of it, and predict how a page will behave.

That starts with language. Each page declares its language in its code, so screen readers pronounce the words correctly. Clear, plain writing helps everyone, and at the highest level it's part of the standard.

Navigation and behavior should be predictable. Menus appear in the same place on every page. Nothing unexpected happens when someone simply tabs to a field or selects an option, like a form submitting itself or a new window opening without warning.

And forms need to help. Every field needs a visible label. When someone makes a mistake, the error has to be identified in text, say what went wrong, and suggest how to fix it. "Invalid input" doesn't meet that test. "Enter the date as month, day, year" does. For forms involving legal or financial commitments, people also need a chance to review and correct their answers before they submit."

**BASE VISUAL (T1: animated graphics, the standard and fallback):**
Light background, POUR rail on U. Demos in sequence: a page with a language tag chip ('lang: English') and a screen-reader pronunciation bubble; two page layouts with identical menu position; a form that auto-submits (X) versus one that waits for the button (check); a form with a visible label, an unhelpful error ('Invalid input', X) and a helpful one ('Enter the date as month, day, year', check); a review-your-answers summary screen.

**BEATS (synced to dialog cues):**

| Beat | Cue in the dialog | What happens on screen |
|---|---|---|
| A | 'Third: understandable...' | U highlights; ICO-LIGHTBULB. |
| B | 'Each page declares its language in its code...' | Language chip and ICO-GLOBE with a pronunciation bubble. |
| C | 'Navigation and behavior should be predictable.' | Two pages with the same menu position overlaid, then an auto-submit example with X. |
| D | 'Every field needs a visible label.' | Form with labels highlighted. |
| E | '"Invalid input" doesn't meet that test. "Enter the date as month, day, year" does.' | Error message pair with X and check. |
| F | 'For forms involving legal or financial commitments... review and correct...' | Summary screen with an 'Edit' link and a Submit button (ICO-FORM). |

**ON-SCREEN TEXT:** U: Understandable | Language declared | Predictable navigation | Labels | Helpful error messages | Review before submitting

**LIBRARY ASSETS USED BY THE BASE VISUAL:** ICO-LIGHTBULB, ICO-GLOBE, ICO-FORM, ICO-ERROR, ICO-CHECK, BG-LIGHT-SOFT

**OPTIONAL ASSETS (supplements and replacements):**

| Asset | Tier | Beat(s) | Role | Spec / prompt / search |
|---|---|---|---|---|
| OBJ-LAPTOP | T4 | C-F | Replace: the code-drawn page frame | Transparent laptop with the form demo on its screen. |
| OBJ-PERSON-2 | T4 | E | Supplement | Resident illustration reacting to the confusing error message. |

---

# SECTION 6: ROBUST

---

## SCENE 13 — Robust: Works With Real Tools
**Type:** Principle explainer with demos | **Est. narration:** ~44 sec (replace with actual audio length)

**NARRATOR:**
"Fourth: robust. Pages have to work reliably with today's browsers and with the assistive technologies people use, and keep working as those tools change.

Behind the scenes, this means every interactive element, like a button, a menu, or a checkbox, tells assistive technology its name, what it is, and its current state, such as expanded, selected, or checked. Standard, well-formed code does most of this automatically. Custom-built components need extra work to get it right.

Version two point one also added a requirement for status messages. When something changes on screen without moving focus, like "Item added to cart" or "Your form was submitted," a screen reader user has to be told about it, too. Otherwise, only sighted users know it happened."

**BASE VISUAL (T1: animated graphics, the standard and fallback):**
Light background, POUR rail on R. A button, a menu and a checkbox each get a small 'speech' tag showing name, role and state (e.g., 'Menu, button, collapsed'). A custom widget shows a missing-tag warning, then a corrected tag. Last demo: a confirmation message appears ('Your form was submitted') with a screen-reader speech bubble reading it aloud, versus an identical message with a muted bubble and an X.

**BEATS (synced to dialog cues):**

| Beat | Cue in the dialog | What happens on screen |
|---|---|---|
| A | 'Fourth: robust. Pages have to work reliably with today's browsers and... assistive technologies...' | R highlights; ICO-PLUG; browser and assistive-tech icons plug into a page. |
| B | '...every interactive element... tells assistive technology its name, what it is, and its current state...' | Three controls each get a tag (name, role, state). |
| C | 'Standard, well-formed code does most of this automatically. Custom-built components need extra work...' | A custom widget shows a missing tag, then a corrected tag. |
| D | '...status messages... a screen reader user has to be told about it, too.' | Confirmation toast appears with a speech bubble; the muted version shows an X. |

**ON-SCREEN TEXT:** R: Robust | Name, role, and state for every control | Status messages

**LIBRARY ASSETS USED BY THE BASE VISUAL:** ICO-PLUG, ICO-BROWSER, ICO-SCREENREADER, ICO-ERROR, ICO-CHECK, BG-LIGHT-SOFT

**OPTIONAL ASSETS (supplements and replacements):**

| Asset | Tier | Beat(s) | Role | Spec / prompt / search |
|---|---|---|---|---|
| OBJ-BRAILLE-DISPLAY, OBJ-HEADPHONES | T4 | A | Supplement | Assistive-tech devices plugging into the page. |
| V2-S13-1 ★ | T2 | B, C | Supplement | Annotated UI-control SVG set (button, menu, checkbox) with an optional tag overlay. |

---

# SECTION 7: TRY IT, TEST IT, AND YOUR ROLE

---

## SCENE 14 — Try It Yourself: A Five-Step Check
**Type:** Animated checklist | **Est. narration:** ~48 sec (replace with actual audio length)

**NARRATOR:**
"You don't need special tools to start spotting these issues. Here's a five-step check you can try on any County page today.

One: put your mouse aside and press the Tab key. Can you reach every link, button, and menu? Can you always see where you are?

Two: zoom your browser to two hundred percent. Does everything still fit and work?

Three: look at the text and buttons. Is anything faint, or reliant on color alone?

Four: think about the images. If they disappeared, would the page still tell you what you need to know?

And five: play any video with the sound off and the captions turned on. Do accurate captions appear?

If a page fails any of these, you've found a real barrier, and you've done what an accessibility tester does, on a small scale."

**BASE VISUAL (T1: animated graphics, the standard and fallback):**
Navy background. Title 'Try it yourself: five steps'. Five rows, each with a number, a short label, a principle tag (O, P, P, P, P) and an icon, building one at a time. Each row plays a 2-second mini demo (focus ring hopping; page zooming; contrast swatch; image placeholder; caption bar). The last line 'Found a barrier? You've found a real one.' fades in.

**BEATS (synced to dialog cues):**

| Beat | Cue in the dialog | What happens on screen |
|---|---|---|
| A | 'You don't need special tools to start spotting these issues...' | Title and empty checklist appear. |
| B | 'One: put your mouse aside and press the Tab key...' | Row 1 (ICO-KEYBOARD) with the focus-ring demo. |
| C | 'Two: zoom your browser to two hundred percent...' | Row 2 (ICO-MAGNIFIER) with the zoom demo. |
| D | 'Three: look at the text and buttons...' | Row 3 (ICO-CONTRAST) with the swatch demo. |
| E | 'Four: think about the images...' | Row 4 (ICO-IMAGE) with the image-removed demo. |
| F | 'And five: play any video with the sound off...' | Row 5 (ICO-CAPTIONS) with the caption-bar demo. |
| G | 'If a page fails any of these, you've found a real barrier...' | Last line fades in; all five check boxes pulse once. |

**ON-SCREEN TEXT:** Try it: 1 Tab key | 2 Zoom to 200% | 3 Check contrast and color | 4 Images without pictures | 5 Video with the sound off

**LIBRARY ASSETS USED BY THE BASE VISUAL:** ICO-KEYBOARD, ICO-MAGNIFIER, ICO-CONTRAST, ICO-IMAGE, ICO-CAPTIONS, ICO-CHECKLIST, BG-NAVY-GRID

**OPTIONAL ASSETS (supplements and replacements):**

| Asset | Tier | Beat(s) | Role | Spec / prompt / search |
|---|---|---|---|---|
| SC-08 | T6 | B, C, F | Supplement | Real stills of a County page for the Tab, zoom and caption demos. |
| OBJ-CLIPBOARD | T4 | A-G | Supplement | Clipboard graphic beside the list. |
| STK-04, STK-02, STK-08 | T5 | B, C, F | Supplement | Keyboard, magnification and captions clips behind rows 1, 2 and 5. |

---

## SCENE 15 — How Compliance Is Tested
**Type:** Split diagram | **Est. narration:** ~40 sec (replace with actual audio length)

**NARRATOR:**
"How do we know whether a page meets W-C-A-G two-point-one? Through two kinds of testing, which Video Three covers in detail.

Automated scanning tools, like Siteimprove, are fast and consistent, and they catch many problems, such as missing alt text or low contrast. But according to the County's remediation guidance, a scan covers only about thirty percent of the standard. A tool can tell you an image has alt text. It can't tell you whether the alt text is any good.

The rest depends on manual testing: real people using a keyboard, a screen reader, and good judgment. So a passing score is a good sign, but not a guarantee."

**BASE VISUAL (T1: animated graphics, the standard and fallback):**
Light background. A two-part diagram. Left 'Automated scanning': a radar/scan icon and a bar filled to about 30% labeled 'About 30% of the standard (County guidance)'. Right 'Manual testing': a keyboard and a screen-reader icon. A sample image shows alt text 'IMG_4021.jpg' with a gold 'Present, but is it useful?' callout. A final banner reads 'A passing score is a good sign, not a guarantee.'

**BEATS (synced to dialog cues):**

| Beat | Cue in the dialog | What happens on screen |
|---|---|---|
| A | 'How do we know whether a page meets W-C-A-G two-point-one? Through two kinds of testing...' | Two empty panels appear. |
| B | 'Automated scanning tools... are fast and consistent, and they catch many problems...' | Left panel: scan animation; two sample findings pop up (missing alt text; low contrast). |
| C | '...a scan covers only about thirty percent of the standard.' | A bar fills to about 30%; the remainder is shown hatched. |
| D | 'A tool can tell you an image has alt text. It can't tell you whether the alt text is any good.' | Alt-text callout on 'IMG_4021.jpg'. |
| E | 'The rest depends on manual testing...' | Right panel: keyboard and screen-reader icons animate. |
| F | 'So a passing score is a good sign, but not a guarantee.' | Banner appears. |

**ON-SCREEN TEXT:** Automated scanning: fast, consistent, partial coverage (about 30%) | Manual testing: people, keyboard, screen reader | Video 3 covers both

**ALT TEXT (for transcript and hosting page):** A two-part diagram: automated scanning, covering about thirty percent of the standard, and manual testing with a keyboard and screen reader for the rest.

**LIBRARY ASSETS USED BY THE BASE VISUAL:** ICO-RADAR, ICO-KEYBOARD, ICO-SCREENREADER, ICO-GAUGE, ICO-IMAGE, BG-LIGHT-SOFT

**OPTIONAL ASSETS (supplements and replacements):**

| Asset | Tier | Beat(s) | Role | Spec / prompt / search |
|---|---|---|---|---|
| V2-S15-1 | T2 | C | Replace: the code-drawn bar | Coverage-bar SVG (filled and hatched segments with live-text label). |
| SC-05 | T6 | B | Supplement | Siteimprove screenshot with an animated cursor. |
| STK-04, STK-06 | T5 | E | Supplement | Keyboard and screen-reader clips in the right panel. |

---

## SCENE 16 — What This Means for Your Role
**Type:** Role map | **Est. narration:** ~41 sec (replace with actual audio length)

**NARRATOR:**
"So what does this mean for your role?

Executives need to know the four principles exist, and ask for evidence that each is being addressed. Website owners need to know which pages and assets carry the most weight for residents. Web Accessibility Coordinators track results across all four principles. Designers and developers carry much of the load for operable and robust requirements: keyboard access, focus, code, and contrast. And content authors are on the front line for perceivable and understandable: alt text, headings, captions, document structure, and clear writing.

Each of these roles has its own video in this series. Find yours, and you'll see these same principles applied to your daily work."

**BASE VISUAL (T1: animated graphics, the standard and fallback):**
Light background. Title 'What this means for your role'. Five role badges (same as Video 1) in a row, each with a POUR tag strip beneath: Executive 'Ask for evidence on all four'; Website Owner 'Know what matters most'; WAC 'Track all four'; Designer/Developer 'O and R, plus design contrast'; Content Author 'P and U'. Tags animate in as each role is named.

**BEATS (synced to dialog cues):**

| Beat | Cue in the dialog | What happens on screen |
|---|---|---|
| A | 'So what does this mean for your role?' | Title appears. |
| B | 'Executives need to know the four principles exist, and ask for evidence...' | Badge 1 (ICO-PODIUM) with a four-letter POUR tag. |
| C | 'Website owners need to know which pages and assets carry the most weight for residents.' | Badge 2 (ICO-HOUSE). |
| D | 'Web Accessibility Coordinators track results across all four principles.' | Badge 3 (ICO-CLIPBOARD) with a four-letter POUR tag. |
| E | 'Designers and developers carry much of the load for operable and robust requirements...' | Badge 4 (ICO-CODE) with O and R highlighted. |
| F | 'And content authors are on the front line for perceivable and understandable...' | Badge 5 (ICO-PENCIL-DOC) with P and U highlighted. |
| G | 'Each of these roles has its own video in this series.' | All badges pulse once, then a small 'Find your guide' chip appears. |

**ON-SCREEN TEXT:** Executive | Website Owner | Web Accessibility Coordinator | Designer/Developer | Content Author

**LIBRARY ASSETS USED BY THE BASE VISUAL:** ICO-PODIUM, ICO-HOUSE, ICO-CLIPBOARD, ICO-CODE, ICO-PENCIL-DOC, BG-LIGHT-SOFT

**OPTIONAL ASSETS (supplements and replacements):**

| Asset | Tier | Beat(s) | Role | Spec / prompt / search |
|---|---|---|---|---|
| OBJ-PERSON-1, OBJ-PERSON-2, OBJ-PERSON-4, OBJ-PERSON-5, OBJ-PERSON-3 | T4 | B-F | Replace: the icon in each badge | The same role avatars used in Video 1's role overview (reuse the identical assets). |

---

# CLOSING

---

## SCENE 17 — Recap
**Type:** Animated recap | **Est. narration:** ~30 sec (replace with actual audio length)

**NARRATOR:**
"Let's recap. W-C-A-G two-point-one is the shared yardstick for web accessibility. The County requires Level A and Level A-A: fifty testable requirements. They're organized under four principles. Perceivable: people can take in the information. Operable: people can use every function, with or without a mouse. Understandable: people can follow the content and predict how it behaves. And robust: it works with the tools people actually use.

Keep those four words in mind, and you can evaluate almost any page, form, or document."

**BASE VISUAL (T1: animated graphics, the standard and fallback):**
Navy background. Left: the nested levels diagram in miniature with the A+AA bracket. Right: four POUR cards stacked, each lighting up with a one-line definition as it is named. Final frame holds with all four lit.

**BEATS (synced to dialog cues):**

| Beat | Cue in the dialog | What happens on screen |
|---|---|---|
| A | 'W-C-A-G two-point-one is the shared yardstick... Level A and Level A-A: fifty testable requirements.' | Mini levels diagram with the bracket and '50'. |
| B | 'Perceivable: people can take in the information.' | Card P lights (ICO-EYE). |
| C | 'Operable: people can use every function, with or without a mouse.' | Card O lights (ICO-HAND). |
| D | 'Understandable: people can follow the content and predict how it behaves.' | Card U lights (ICO-LIGHTBULB). |
| E | 'And robust: it works with the tools people actually use.' | Card R lights (ICO-PLUG). |
| F | 'Keep those four words in mind...' | All four cards glow once; hold. |

**ON-SCREEN TEXT:** WCAG 2.1 | Level A + AA = 50 criteria | Perceivable, Operable, Understandable, Robust

**LIBRARY ASSETS USED BY THE BASE VISUAL:** ICO-LAYERS, ICO-EYE, ICO-HAND, ICO-LIGHTBULB, ICO-PLUG, BG-NAVY-GRID

**OPTIONAL ASSETS (supplements and replacements):**

| Asset | Tier | Beat(s) | Role | Spec / prompt / search |
|---|---|---|---|---|
| V2-S5-1 ★ | T2 | A | Replace: the code-drawn miniature | Reuse the nested levels SVG from Scene 5. |
| V2-S6-1 ★ | T2 | B-F | Replace: the code-drawn cards | Reuse the POUR card SVG from Scene 6. |

---

## SCENE 18 — What's Next
**Type:** Series preview strip | **Est. narration:** ~17 sec (replace with actual audio length)

**NARRATOR:**
"Next up is Video Three, which explains how compliance is measured, from the Siteimprove score to manual testing and the remediation lifecycle. After that, jump to the guide for your role, or keep watching in order. Either way, you now have the vocabulary to follow along."

**BASE VISUAL (T1: animated graphics, the standard and fallback):**
Light background. A horizontal series strip: Video 1 (done), Video 2 (you are here), Video 3 (next) highlighted with a gold marker, then a group of role-guide cards labeled Executive Guide, Website Owner Guide, WAC Guide, Designer/Developer Guide, Content Author Guide. The Video 3 card slides forward slightly.

**BEATS (synced to dialog cues):**

| Beat | Cue in the dialog | What happens on screen |
|---|---|---|
| A | 'Next up is Video Three...' | Video 3 card slides forward with ICO-GAUGE and ICO-CYCLE. |
| B | 'After that, jump to the guide for your role...' | Role-guide cards light up in turn with their icons. |
| C | 'Either way, you now have the vocabulary to follow along.' | Strip pulses once; hold. |

**ON-SCREEN TEXT:** Next: Video 3, The Compliance Process | Then: Executive, Website Owner, WAC, Designer/Developer, Content Author guides

**LIBRARY ASSETS USED BY THE BASE VISUAL:** ICO-GAUGE, ICO-CYCLE, ICO-PODIUM, ICO-HOUSE, ICO-CLIPBOARD, ICO-CODE, ICO-PENCIL-DOC, BG-LIGHT-SOFT

**OPTIONAL ASSETS (supplements and replacements):**

| Asset | Tier | Beat(s) | Role | Spec / prompt / search |
|---|---|---|---|---|
| S42-1 | T3 | A-C | Supplement | Reuse the thumbnail template still from Video 1 for every card. |

---

## SCENE 19 — End Card
**Type:** End card | **Est. narration:** ~4 sec (replace with actual audio length)

**NARRATOR:**
"Thank you for helping make Los Angeles County accessible to everyone."

**BASE VISUAL (T1: animated graphics, the standard and fallback):**
Treatment A end card on navy, identical to Video 1: County seal centered, series line 'ADA Digital Accessibility Series | Video 2: Understanding WCAG 2.1 in Plain Language', 'Thank you.' in gold, resource page URL at the bottom; fade to black over about 2 seconds.

**BEATS (synced to dialog cues):**

| Beat | Cue in the dialog | What happens on screen |
|---|---|---|
| A | 'Thank you for helping make Los Angeles County accessible to everyone.' | Seal and series line appear; 'Thank you.' fades in; fade to black. |

**ON-SCREEN TEXT:** Thank you. | Resource page URL (to be inserted)

**LIBRARY ASSETS USED BY THE BASE VISUAL:** BG-NAVY-GRID

**OPTIONAL ASSETS (supplements and replacements):**

| Asset | Tier | Beat(s) | Role | Spec / prompt / search |
|---|---|---|---|---|
| BG-SKYLINE-OPEN | T3 | A | Replace: plain navy background | Same skyline background as the title card. |
| County seal (provided file) | Provided | A | Required | Official seal file. |

---

# APPENDIX A — FULL NARRATION (CLEAN READ FOR RECORDING / CAPTIONS)

**[Scene 1]** In the introduction, we said that County websites, apps, and documents must meet W-C-A-G two-point-one, Levels A and A-A. You may have nodded along and thought: that sounds technical. What does it actually mean? That's what this video is for. We'll take the standard apart in plain language, so that whether you manage a department, build web pages, write content, or buy technology, you'll know what "accessible" really looks like, and what it looks like when it breaks.

**[Scene 2]** Welcome to Video Two of the A-D-A Digital Accessibility Series: Understanding W-C-A-G two-point-one in plain language. This video is for everyone, no matter your role. The role-specific videos build on it, so it's a good one to watch before you jump ahead to your own.

**[Scene 3]** Here's what we'll cover. What W-C-A-G is, and who writes it. The levels, and which ones the County requires. The four principles that organize everything. A quick self-check you can try today. How compliance is tested. And where to go next for your role.

**[Scene 4]** W-C-A-G stands for the Web Content Accessibility Guidelines. It's published by the World Wide Web Consortium, the international group that sets the standards the web runs on. Version two point one was released in two thousand eighteen. It builds on the earlier version, two point zero, and adds requirements for mobile devices, for people with low vision, and for people with cognitive and learning disabilities. Think of W-C-A-G as a shared yardstick. Instead of arguing about whether a page is "accessible enough," everyone measures against the same list of testable requirements, whether you're a developer, an auditor, or a resident reporting a problem.

**[Scene 5]** Each requirement in W-C-A-G is called a success criterion. A success criterion is written so it can be tested: a page either meets it or it doesn't. Version two point one has seventy-eight of them, sorted into three levels. Level A is the essentials: the barriers that would completely block some people. Level A-A builds on those, and covers barriers that make a page hard to use, such as low color contrast. Level triple-A is the highest level. It's valuable, but it's not realistic to require every page on every site to meet it. The County's directive, T-D twenty-four dash oh-three, requires Level A and Level A-A. Together, that's fifty success criteria. That's the list your websites and mobile apps are measured against.

**[Scene 6]** W-C-A-G organizes those requirements under four principles. They spell P-O-U-R: perceivable, operable, understandable, and robust. Here's a way to remember them. Imagine a resident arriving at a County building. Can they perceive the signs and directions? Can they operate the doors, ramps, and elevators? Can they understand what's being asked of them at the counter? And does the building work with whatever each visitor brings, such as a wheelchair, a cane, or a service animal? A website is the same kind of building, and every requirement in W-C-A-G fits one of those four questions.

**[Scene 7]** First: perceivable. Information has to be presented in a way every resident can take in, whether they see it, hear it, or read it through braille or speech. The most familiar example is text alternatives. Every meaningful image needs a short text description, called alt text, so a screen reader can tell the user what the image shows. A chart of permit wait times, for instance, needs alt text that conveys what the chart shows, not just the words "bar chart." Decorative images, on the other hand, should be marked so screen readers skip them. Structure is part of this, too. When a page uses real headings, lists, and table headers, assistive technology can announce that structure. When someone just makes text big and bold to look like a heading, the page looks right, but a screen reader user hears one long, flat wall of text.

**[Scene 8]** Audio and video need alternatives as well. Prerecorded videos need accurate captions, and live events need live captions. Videos where important things happen only on screen also need audio description, a narrated track that describes what's being shown. And audio-only content, like a podcast or a recorded message, needs a transcript.

**[Scene 9]** Then there's how things look. Text must have enough contrast against its background: at least four-point-five to one for regular text, and three to one for large text. Buttons, form borders, and icons that carry meaning need at least three to one as well. Color can't be the only way to show something, like marking required fields only in red, or showing an error only by turning a border red. And the page has to survive magnification. Text must be able to enlarge to two hundred percent without losing content, and when a page is zoomed way in, or viewed on a narrow phone screen, it has to reflow into a single column instead of forcing people to scroll sideways to read every line.

**[Scene 10]** Second: operable. Every function on a page has to work for people who don't use a mouse. That includes people who use a keyboard, a switch, voice control, or a screen reader. The test is simple: can you do everything with the Tab, Enter, Space, and arrow keys? Menus, buttons, forms, pop-ups, and video players all have to be reachable and usable. And nothing can trap you. If the Tab key takes you into a pop-up or a video player, you must be able to get back out. Equally important, you have to be able to see where you are. A visible focus indicator, usually an outline, shows which button or link is currently selected. When developers remove that outline to make the page look cleaner, keyboard users lose their place entirely.

**[Scene 11]** Operable also covers how people find their way. A skip link lets keyboard and screen reader users jump past the navigation menu to the main content, instead of tabbing through the same twenty links on every page. Pages need clear titles, headings that describe their sections, and links that make sense out of context, so "Read more" becomes "Read more about permit fees." People also need enough time. If a session is going to time out, users should be warned and able to extend it. Nothing may flash more than three times in any one second, because flashing can trigger seizures. And functions that depend on complex gestures, like pinching or swiping, need a simple alternative, such as a button, for people who can't perform those gestures.

**[Scene 12]** Third: understandable. People have to be able to read the content, make sense of it, and predict how a page will behave. That starts with language. Each page declares its language in its code, so screen readers pronounce the words correctly. Clear, plain writing helps everyone, and at the highest level it's part of the standard. Navigation and behavior should be predictable. Menus appear in the same place on every page. Nothing unexpected happens when someone simply tabs to a field or selects an option, like a form submitting itself or a new window opening without warning. And forms need to help. Every field needs a visible label. When someone makes a mistake, the error has to be identified in text, say what went wrong, and suggest how to fix it. "Invalid input" doesn't meet that test. "Enter the date as month, day, year" does. For forms involving legal or financial commitments, people also need a chance to review and correct their answers before they submit.

**[Scene 13]** Fourth: robust. Pages have to work reliably with today's browsers and with the assistive technologies people use, and keep working as those tools change. Behind the scenes, this means every interactive element, like a button, a menu, or a checkbox, tells assistive technology its name, what it is, and its current state, such as expanded, selected, or checked. Standard, well-formed code does most of this automatically. Custom-built components need extra work to get it right. Version two point one also added a requirement for status messages. When something changes on screen without moving focus, like "Item added to cart" or "Your form was submitted," a screen reader user has to be told about it, too. Otherwise, only sighted users know it happened.

**[Scene 14]** You don't need special tools to start spotting these issues. Here's a five-step check you can try on any County page today. One: put your mouse aside and press the Tab key. Can you reach every link, button, and menu? Can you always see where you are? Two: zoom your browser to two hundred percent. Does everything still fit and work? Three: look at the text and buttons. Is anything faint, or reliant on color alone? Four: think about the images. If they disappeared, would the page still tell you what you need to know? And five: play any video with the sound off and the captions turned on. Do accurate captions appear? If a page fails any of these, you've found a real barrier, and you've done what an accessibility tester does, on a small scale.

**[Scene 15]** How do we know whether a page meets W-C-A-G two-point-one? Through two kinds of testing, which Video Three covers in detail. Automated scanning tools, like Siteimprove, are fast and consistent, and they catch many problems, such as missing alt text or low contrast. But according to the County's remediation guidance, a scan covers only about thirty percent of the standard. A tool can tell you an image has alt text. It can't tell you whether the alt text is any good. The rest depends on manual testing: real people using a keyboard, a screen reader, and good judgment. So a passing score is a good sign, but not a guarantee.

**[Scene 16]** So what does this mean for your role? Executives need to know the four principles exist, and ask for evidence that each is being addressed. Website owners need to know which pages and assets carry the most weight for residents. Web Accessibility Coordinators track results across all four principles. Designers and developers carry much of the load for operable and robust requirements: keyboard access, focus, code, and contrast. And content authors are on the front line for perceivable and understandable: alt text, headings, captions, document structure, and clear writing. Each of these roles has its own video in this series. Find yours, and you'll see these same principles applied to your daily work.

**[Scene 17]** Let's recap. W-C-A-G two-point-one is the shared yardstick for web accessibility. The County requires Level A and Level A-A: fifty testable requirements. They're organized under four principles. Perceivable: people can take in the information. Operable: people can use every function, with or without a mouse. Understandable: people can follow the content and predict how it behaves. And robust: it works with the tools people actually use. Keep those four words in mind, and you can evaluate almost any page, form, or document.

**[Scene 18]** Next up is Video Three, which explains how compliance is measured, from the Siteimprove score to manual testing and the remediation lifecycle. After that, jump to the guide for your role, or keep watching in order. Either way, you now have the vocabulary to follow along.

**[Scene 19]** Thank you for helping make Los Angeles County accessible to everyone.

---

# APPENDIX B — WCAG 2.1 CRITERIA MENTIONED (for the video description / show notes)

Criterion numbers are not read aloud; this table keeps the on-screen and spoken material traceable to the standard. Verify against the W3C specification before publishing.

| Criterion | Number | Level | What the video says |
|---|---|---|---|
| Non-text Content | 1.1.1 | A | Alt text for meaningful images; decorative images marked |
| Info and Relationships | 1.3.1 | A | Real headings, lists, table headers |
| Audio-only and Video-only (Prerecorded) | 1.2.1 | A | Transcripts and alternatives |
| Captions (Prerecorded) | 1.2.2 | A | Captions on recorded video |
| Audio Description or Media Alternative (Prerecorded) | 1.2.3 | A | Description or text alternative |
| Captions (Live) | 1.2.4 | AA | Live captions |
| Audio Description (Prerecorded) | 1.2.5 | AA | Audio description |
| Use of Color | 1.4.1 | A | Color not the only cue |
| Contrast (Minimum) | 1.4.3 | AA | 4.5:1 text, 3:1 large text |
| Resize Text | 1.4.4 | AA | 200% without losing content |
| Reflow | 1.4.10 | AA (new in 2.1) | Single column at narrow widths |
| Non-text Contrast | 1.4.11 | AA (new in 2.1) | 3:1 for controls and meaningful icons |
| Keyboard | 2.1.1 | A | All functions by keyboard |
| No Keyboard Trap | 2.1.2 | A | Can always move away |
| Bypass Blocks | 2.4.1 | A | Skip links |
| Page Titled | 2.4.2 | A | Descriptive titles |
| Link Purpose (In Context) | 2.4.4 | A | Links make sense |
| Headings and Labels | 2.4.6 | AA | Descriptive headings and labels |
| Focus Visible | 2.4.7 | AA | Visible focus indicator |
| Timing Adjustable | 2.2.1 | A | Time-out warnings and extensions |
| Three Flashes or Below Threshold | 2.3.1 | A | No more than 3 flashes per second |
| Pointer Gestures | 2.5.1 | A (new in 2.1) | Single-pointer alternative to complex gestures |
| Language of Page | 3.1.1 | A | Page language declared |
| On Focus / On Input | 3.2.1 / 3.2.2 | A | No unexpected changes |
| Consistent Navigation | 3.2.3 | AA | Same menu placement |
| Error Identification | 3.3.1 | A | Errors described in text |
| Labels or Instructions | 3.3.2 | A | Visible labels |
| Error Suggestion | 3.3.3 | AA | Suggest how to fix |
| Error Prevention (Legal, Financial, Data) | 3.3.4 | AA | Review and correct before submitting |
| Reading Level | 3.1.5 | AAA | Clear writing at the highest level |
| Name, Role, Value | 4.1.2 | A | Controls expose name, role, state |
| Status Messages | 4.1.3 | AA (new in 2.1) | Screen readers told about status changes |

---

# APPENDIX C — FACTS TO VERIFY BEFORE RECORDING OR RELEASE

| Claim in the script | Source | Verification needed |
|---|---|---|
| WCAG 2.1 released in 2018; builds on 2.0; adds mobile, low-vision and cognitive/learning criteria (Scene 4) | W3C | Confirm against the W3C WCAG 2.1 Recommendation |
| 78 success criteria: 30 at Level A, 20 at AA, 28 at AAA; A + AA = 50 (Scene 5) | W3C | Confirm counts against the W3C specification |
| TD 24-03 requires WCAG 2.1 Level A and AA (Scenes 5, 17) | Deck slide 9; Video 1 | Confirm against the current TD 24-03 text |
| Automated scan covers about 30% of the standard (Scene 15) | Deck slide 11 ("Siteimprove report covers 30% of standard") | Confirm that figure is still County guidance; if not, revise the sentence and re-generate Scene 15 audio |
| Contrast ratios, 200% resize, reflow, flashing limit (Scenes 9, 11) | W3C | Confirm against the W3C specification |
| "Clear, plain writing... part of the standard at the highest level" (Scene 12) | W3C (reading level is a Level AAA criterion) | Confirm wording is acceptable |
| Mention of Siteimprove by name (Scene 15) | Deck; Video 1 | Confirm the County is comfortable naming the product on screen |

---

# APPENDIX D — SCENE-AT-A-GLANCE

| # | Scene | Est. narration | Base visual (T1) | Optional assets |
|---|---|---|---|---|
| 1 | Why This Video Exists | ~28 s | Animated recap + question | OBJ-PERSON-1, OBJ-PERSON-5, OBJ-PERSON-4; STK-04 |
| 2 | Series Title Card | ~16 s | Title card | BG-SKYLINE-OPEN; County seal (provided file) |
| 3 | What We'll Cover | ~16 s | Animated agenda list | BG-LIGHT-SOFT |
| 4 | What Is WCAG? | ~37 s | Explainer with timeline | V2-S4-1; OBJ-PERSON-5, OBJ-PERSON-4, OBJ-PERSON-1 |
| 5 | Success Criteria and the Three Levels | ~45 s | Nested levels diagram | V2-S5-1 ★ |
| 6 | The Four Principles: POUR | ~34 s | Four-card diagram + analogy | OBJ-BUILDING-FRONT; V2-S6-1 ★; STK-09 |
| 7 | Perceivable: Text Alternatives and Structure | ~53 s | Principle explainer with demos | V2-S7-1; STK-06; OBJ-LAPTOP |
| 8 | Perceivable: Audio and Video | ~19 s | Principle explainer with demos | STK-08; STK-16; STK-07 |
| 9 | Perceivable: Color, Contrast, and Magnification | ~45 s | Principle explainer with demos | V2-S9-1; V2-S9-2 ★; STK-02; STK-15 |
| 10 | Operable: Keyboard Access and Focus | ~48 s | Principle explainer with demos | OBJ-KEYBOARD; OBJ-SWITCH; STK-04; SC-08 |
| 11 | Operable: Navigation, Time, Flashing, and Gestures | ~46 s | Principle explainer with demos | OBJ-PHONE; STK-15 |
| 12 | Understandable: Language, Predictability, and Forms | ~60 s | Principle explainer with demos | OBJ-LAPTOP; OBJ-PERSON-2 |
| 13 | Robust: Works With Real Tools | ~44 s | Principle explainer with demos | OBJ-BRAILLE-DISPLAY, OBJ-HEADPHONES; V2-S13-1 ★ |
| 14 | Try It Yourself: A Five-Step Check | ~48 s | Animated checklist | SC-08; OBJ-CLIPBOARD; STK-04, STK-02, STK-08 |
| 15 | How Compliance Is Tested | ~40 s | Split diagram | V2-S15-1; SC-05; STK-04, STK-06 |
| 16 | What This Means for Your Role | ~41 s | Role map | OBJ-PERSON-1, OBJ-PERSON-2, OBJ-PERSON-4, OBJ-PERSON-5, OBJ-PERSON-3 |
| 17 | Recap | ~30 s | Animated recap | V2-S5-1 ★; V2-S6-1 ★ |
| 18 | What's Next | ~17 s | Series preview strip | S42-1 |
| 19 | End Card | ~4 s | End card | BG-SKYLINE-OPEN; County seal (provided file) |

**Estimated total: about 11:11.**

---

# APPENDIX E — TRIMMING OPTIONS

| If you want... | Cut or shorten |
|---|---|
| ~10 min | Combine Scenes 10 and 11 (keyboard, focus, skip links) into one scene; shorten Scene 4 to the first paragraph; drop Scene 3 |
| ~8 min | Also cut Scene 8 (audio/video) down to captions only and Scene 15 to two sentences, and fold the role signposting into Scene 17 |

---

# APPENDIX F — POST-PRODUCTION CHECKLIST

Use the Video 1 checklist (ADA_Intro_Video_Script_v2.md, Appendix D), plus:

- [ ] Every good/bad example is marked by icon and text, not color alone.
- [ ] No animation in Scene 11 or elsewhere flashes more than three times per second.
- [ ] Contrast ratios shown on screen are correct and the demo swatches meet their stated ratios.
- [ ] WCAG counts, levels and numbers verified against the W3C specification (Appendix C).
- [ ] Role avatars and icons match those used in Video 1.
