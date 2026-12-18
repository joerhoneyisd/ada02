/* ==========================================================================
   focus-kit.js: shared motion and icon helpers for the "Focus" look
   Loaded once by index.html, right after GSAP. Every scene file in
   compositions/ calls these as ADA.something(...).

   The rules this file encodes (see ~/.claude/CLAUDE.md and docs/PROGRESS.md):
   - Things slide on and off screen, usually out from behind an invisible
     edge (a "mask"). No fades.
   - One move at a time. Boxes and lines only grow in length OR height.
   - Easing is exaggerated (expo) or linear, never bouncy.
   - Icons build themselves part by part: lines draw along their length,
     then attached parts slide out from behind an edge.
   - The keyboard-focus highlight (blue -> green "lozenge") grows across an
     item when it is named, then shrinks away when the next one is named.

   To change the feel of the whole video, change D or EASE below.
   ========================================================================== */
(function () {
  "use strict";

  var D = 0.5; // length of one move, in seconds
  var EASE = "expo.inOut"; // "expo.inOut" = exaggerated; "none" = linear
  var DRAW = 0.26; // one icon part drawing itself
  var NEXT_PART = 0.3; // gap between icon parts starting
  // how far text waits below its mask (percent of its own height): far enough
  // that no part of a glyph box is still inside the mask when it is hidden
  var HIDE = 135;

  // Colours come from the tokens in styles.css (fallback = value when written)
  function token(name, fallback) {
    var v = getComputedStyle(document.documentElement).getPropertyValue(name);
    return (v && v.trim()) || fallback;
  }
  var INK = token("--f-ink", "#1a1f36");
  var ON = token("--f-on", "#ffffff"); // text on the focus highlight

  // ---- Clip length --------------------------------------------------------
  // Read a clip's length from its host <div> in index.html, so exits follow
  // the clip end when you trim or extend it in the Studio. (In the preview,
  // HyperFrames moves data-duration into data-hf-authored-duration.)
  function clipLength(id, fallback) {
    var host = document.querySelector('[data-composition-id="' + id + '"]');
    var v =
      host &&
      parseFloat(
        host.getAttribute("data-duration") ||
          host.getAttribute("data-hf-authored-duration"),
      );
    return v || fallback;
  }

  // ---- Moves ----------------------------------------------------------------
  // Text: rise up out from behind its mask's bottom edge, or sink back down.
  function rise(tl, el, at, d) {
    tl.fromTo(el, { yPercent: HIDE }, { yPercent: 0, duration: d || D, ease: EASE }, at);
    return at + (d || D);
  }
  function sink(tl, el, at, d) {
    tl.to(el, { yPercent: HIDE, duration: d || D, ease: EASE }, at);
    return at + (d || D);
  }
  // Text: slide right out from behind its mask's left edge, or back behind it.
  function slideOut(tl, el, at) {
    tl.fromTo(el, { xPercent: -105 }, { xPercent: 0, duration: D, ease: EASE }, at);
    return at + D;
  }
  function slideBack(tl, el, at) {
    tl.to(el, { xPercent: -105, duration: D, ease: EASE }, at);
    return at + D;
  }
  // Lines and boxes: grow in length (X) or height (Y); shrink away the same way.
  function growX(tl, el, at, origin) {
    tl.fromTo(el, { scaleX: 0, transformOrigin: origin || "0% 50%" },
      { scaleX: 1, duration: D, ease: EASE }, at);
    return at + D;
  }
  function shrinkX(tl, el, at, origin) {
    tl.to(el, { scaleX: 0, transformOrigin: origin || "100% 50%", duration: D, ease: EASE }, at);
    return at + D;
  }
  function growY(tl, el, at, origin) {
    tl.fromTo(el, { scaleY: 0, transformOrigin: origin || "50% 100%" },
      { scaleY: 1, duration: D, ease: EASE }, at);
    return at + D;
  }
  function shrinkY(tl, el, at, origin) {
    tl.to(el, { scaleY: 0, transformOrigin: origin || "50% 100%", duration: D, ease: EASE }, at);
    return at + D;
  }
  // Anything: arrive from an offset (px) along one axis, or leave to one.
  function arrive(tl, el, at, from, d) {
    var to = { duration: d || D, ease: EASE };
    Object.keys(from).forEach(function (k) { to[k] = 0; });
    tl.fromTo(el, from, to, at);
    return at + (d || D);
  }
  function leave(tl, el, at, to, d) {
    var v = { duration: d || D, ease: EASE };
    Object.keys(to).forEach(function (k) { v[k] = to[k]; });
    tl.to(el, v, at);
    return at + (d || D);
  }

  // Headings: slide up hanging on end (turned 90°, reading downward) from
  // below the frame, then swing up level on the bottom-left corner. Two moves,
  // one after the other. Keep the line short; nothing may sit in the quarter
  // circle below-right of its bottom-left corner while it swings.
  function swingIn(tl, el, at, drop) {
    tl.fromTo(el, { rotation: 90, y: drop || 1000, transformOrigin: "0% 100%" },
      { y: 0, duration: D, ease: EASE }, at);
    tl.to(el, { rotation: 0, duration: D, ease: EASE }, at + D);
    return at + 2 * D;
  }

  // ---- Keyboard focus highlight -------------------------------------------
  // item = an element that holds a .f-lozenge (the highlight) behind its
  // content. Its text and icons use currentColor, so they turn white on it.
  function focus(tl, item, at) {
    var loz = item.querySelector(".f-lozenge");
    growX(tl, loz, at);
    // text turns white once the highlight is (almost) fully under it
    tl.to(item, { color: ON, duration: 0.15, ease: "none" }, at + 0.3);
    return at + D;
  }
  // Same, but the item arrives already focused: the highlight grows UP with
  // the card, and the text starts white.
  function arriveFocused(tl, item, at) {
    var loz = item.querySelector(".f-lozenge");
    growY(tl, loz, at);
    tl.fromTo(item, { color: ON }, { color: ON, duration: 0.01 }, 0);
    return at + D;
  }
  // Focus moves on: the highlight shrinks away to the right; text turns ink.
  function blur(tl, item, at) {
    var loz = item.querySelector(".f-lozenge");
    shrinkX(tl, loz, at);
    tl.to(item, { color: INK, duration: 0.15, ease: "none" }, at + 0.2); // as it leaves the text
    return at + D;
  }

  /* ---- The moving highlight (one per group of items) -------------------------
     In a list of items (service cards, assist cards, title lines, roadmap
     rows), ONE highlight glides from item to item, like keyboard focus. It
     lives in its own clip (a "focus" layer under the items). Nothing here is
     typed in by hand: every time is read from the timeline in index.html, so
     when you move or trim a clip in the Studio, the highlight follows
     (refresh the Studio, Cmd+R, after a change).

     Each kind of group has two settings:
       after     focus lands this many seconds after the item's clip starts
       lastHold  how long focus stays on the last item (Infinity = until the
                 group leaves)                                               */
  var MOVE = 0.45; // the highlight gliding from one item to the next
  var KINDS = {
    card: { after: 0, lastHold: Infinity, first: "y" }, // cards arrive already focused
    road: { after: 0.3, lastHold: Infinity, first: "x" }, // after the row slides out
    title: { after: 0.8, lastHold: Infinity, first: "x" } // after the line has risen; the last line keeps focus until the group leaves
  };

  function clipStart(id) {
    var host = document.querySelector('[data-composition-id="' + id + '"]');
    // (no host = NaN, not 0: a missing clip must not read as "starts at 0")
    var v = host ? parseFloat(host.getAttribute("data-start")) : NaN;
    return isFinite(v) ? v : NaN;
  }
  function clipEnd(id, fallbackLength) {
    return clipStart(id) + clipLength(id, fallbackLength || 0);
  }

  // When the highlight is on this item, in seconds from the item's own start.
  // self = this item's clip id; next = the next item's clip id (null for the
  // last); layer = the focus layer's clip id.
  function focusWindow(kind, self, next, layer) {
    var k = KINDS[kind], s = clipStart(self);
    var on = k.after, off;
    if (next) {
      off = clipStart(next) + k.after - s; // the highlight starts moving away
    } else if (k.first === "y") {
      off = Infinity; // the last card keeps focus and leaves with it
    } else {
      // the last list item lets go of focus just before the group leaves
      off = Math.min(on + k.lastHold, clipEnd(layer) - 2 * D - s);
    }
    return { on: on, off: off };
  }
  // An item's text and icons turn white while the highlight is under them.
  // (Cards arrive white, so pass whiteFromStart = true.)
  function followFocus(tl, item, win, whiteFromStart) {
    if (whiteFromStart) tl.fromTo(item, { color: ON }, { color: ON, duration: 0.01 }, 0);
    else tl.to(item, { color: ON, duration: 0.15, ease: "none" }, win.on + 0.3);
    if (isFinite(win.off)) tl.to(item, { color: INK, duration: 0.15, ease: "none" }, win.off + 0.15);
  }

  // Where an item sits on the frame: measured from the item itself when its
  // scene is loaded, otherwise the rect written in the layer's list.
  function measure(stop) {
    var host = document.querySelector('[data-composition-id="' + stop.clip + '"]');
    var el = host && host.querySelector(stop.item);
    if (el && el.offsetWidth) {
      return { x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight };
    }
    return { x: stop.rect[0], y: stop.rect[1], w: stop.rect[2], h: stop.rect[3] };
  }

  // Build the highlight's whole journey in the focus layer's timeline.
  // stops = [{ clip: "s3-card-1", item: ".f-road", rect: [x, y, w, h] }, ...]
  function glide(tl, glider, kind, layer, stops) {
    var k = KINDS[kind], base = clipStart(layer);
    var dur = clipLength(layer, 0), out = dur - D;
    var at = stops.map(function (s) { return clipStart(s.clip) + k.after - base; });
    var r = stops.map(measure);
    // first stop: the highlight appears by growing (across, or up with a card)
    var grow = k.first === "y"
      ? { scaleY: 0, transformOrigin: "50% 100%" } : { scaleX: 0, transformOrigin: "0% 50%" };
    var from = { x: r[0].x, y: r[0].y, width: r[0].w, height: r[0].h };
    Object.keys(grow).forEach(function (p) { from[p] = grow[p]; });
    tl.fromTo(glider, from,
      { scaleX: 1, scaleY: 1, duration: D, ease: EASE }, Math.max(0, at[0]));
    // then it glides to each next item, moving and resizing in one go
    for (var i = 1; i < stops.length; i++) {
      tl.to(glider, { x: r[i].x, y: r[i].y, width: r[i].w, height: r[i].h,
        duration: MOVE, ease: EASE }, at[i]);
    }
    // after the last item: lists let go of focus before they leave; cards
    // keep it, and the highlight sinks away with the card
    var last = at[at.length - 1];
    if (k.first === "y") {
      tl.to(glider, { scaleY: 0, transformOrigin: "50% 100%", duration: D, ease: EASE },
        Math.max(last + D, out));
    } else {
      var release = k.lastHold === Infinity ? out - D : Math.min(last + k.lastHold, out - D);
      tl.to(glider, { scaleX: 0, transformOrigin: "100% 50%", duration: D, ease: EASE },
        Math.max(last + D, release));
    }
  }

  // ---- Typing and clicking ----------------------------------------------------
  // chars = the .f-char spans of a typed word; each appears in turn.
  function type(tl, chars, at, step) {
    var s = step || 0.14;
    Array.prototype.forEach.call(chars, function (c, i) {
      tl.set(c, { visibility: "visible" }, at + i * s);
    });
    return at + chars.length * s;
  }
  // ticks = the .f-ticks svg: three short lines grow out from the pointer
  // tip, then leave outward.
  function click(tl, ticks, at) {
    var lines = ticks.querySelectorAll("path");
    tl.fromTo(lines, { attr: { "stroke-dashoffset": 1.05 } },
      { attr: { "stroke-dashoffset": 0 }, duration: 0.16, ease: "none" }, at);
    tl.to(lines, { attr: { "stroke-dashoffset": -1.05 }, duration: 0.16, ease: "none" }, at + 0.22);
    return at + 0.4;
  }
  // a key being pressed: down a little, then back up
  function press(tl, key, at) {
    tl.to(key, { y: 6, duration: 0.08, ease: "none" }, at);
    tl.to(key, { y: 0, duration: 0.08, ease: "none" }, at + 0.1);
    return at + 0.2;
  }

  /* ---- Icons -----------------------------------------------------------------
     Write <svg class="f-icon" data-icon="name"></svg> in a scene; the parts
     below are filled in when the scene builds its timeline. 48-unit grid.
     ["d", svg]                 a line that draws itself along its length
     ["s", svg, clip, dx, dy]   a part that slides out from behind an invisible
                                edge (clip = x, y, w, h of the visible window),
                                like a flag's cloth from behind its pole
     No two lines cross or touch: where they would meet, one stops short.   */
  var ICONS = {
    heart: [["d", '<path d="M22.5 38C13.5 31.5 7 25.5 7 18.5 7 13 11 9 16 9c3 0 5.6 1.5 7 3.6"/>'],
            ["d", '<path d="M25.5 38C34.5 31.5 41 25.5 41 18.5 41 13 37 9 32 9c-3 0-5.6 1.5-7 3.6"/>']],
    clinic: [["d", '<path d="M12 8h24a4 4 0 0 1 4 4v24a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4V12a4 4 0 0 1 4-4Z"/>'],
             ["d", '<path d="M24 15.5v17"/>'], ["d", '<path d="M14.5 24h5.5"/>'], ["d", '<path d="M28 24h5.5"/>']],
    payment: [["d", '<path d="M9 12h30a4 4 0 0 1 4 4v16a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4Z"/>'],
              ["d", '<path d="M10 19.5h28"/>'], ["d", '<path d="M10.5 28.5h8"/>']],
    permit: [["d", '<path d="M14 6h20a3 3 0 0 1 3 3v30a3 3 0 0 1-3 3H14a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3Z"/>'],
             ["d", '<path d="M17 13.5h14"/>'], ["d", '<path d="M17 19.5h14"/>'], ["d", '<path d="M17 25.5h7"/>'],
             ["d", '<circle cx="29.5" cy="33" r="3.5"/>']],
    alert: [["d", '<path d="M15 31V22a9 9 0 0 1 18 0v9"/>'], ["d", '<path d="M11.5 35h25"/>'],
            ["s", '<path d="M21.5 40h5"/>', [10, 37.2, 28, 10.8], 0, -6],
            ["d", '<path d="M9.5 16 6.5 13"/>'], ["d", '<path d="M38.5 16l3-3"/>']],
    calendar: [["d", '<path d="M8 17a4 4 0 0 1 4-4h24a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4Z"/>'],
               ["d", '<path d="M17 6.5v3"/>'], ["d", '<path d="M31 6.5v3"/>'],
               ["d", '<path d="M13.5 21h21"/>'],
               ["s", '<path d="M16 28h.5M23.75 28h.5M31.5 28h.5M16 34h.5M23.75 34h.5"/>', [10, 22.6, 28, 15], 0, -14]],
    grid: [["d", '<rect x="8" y="8" width="13" height="13" rx="3"/>'], ["d", '<rect x="27" y="8" width="13" height="13" rx="3"/>'],
           ["d", '<rect x="8" y="27" width="13" height="13" rx="3"/>'], ["d", '<rect x="27" y="27" width="13" height="13" rx="3"/>']],
    people: [["d", '<circle cx="24" cy="14" r="5"/>'], ["d", '<path d="M15 39c0-6 4-10.5 9-10.5s9 4.5 9 10.5"/>'],
             ["s", '<circle cx="10" cy="18.5" r="3.5"/><path d="M3.5 35c0-4.5 2.8-7.5 6.5-7.5"/>', [0, 0, 14.6, 48], 15, 0],
             ["s", '<circle cx="38" cy="18.5" r="3.5"/><path d="M44.5 35c0-4.5-2.8-7.5-6.5-7.5"/>', [33.4, 0, 14.6, 48], -15, 0]],
    cycle: [["d", '<path d="M10.84 19.21A14 14 0 0 1 34.72 15"/>'],
            ["s", '<path class="solid" d="M38.2 21.5 33.8 18.6 38.6 15.6Z"/>', [30, 15.3, 14, 10], 0, -8],
            ["d", '<path d="M37.16 28.79A14 14 0 0 1 13.28 33"/>'],
            ["s", '<path class="solid" d="M9.8 26.5 14.2 29.4 9.4 32.4Z"/>', [4, 22, 14, 10.7], 0, 8]],
    toolbox: [["d", '<path d="M7 19a3 3 0 0 1 3-3h28a3 3 0 0 1 3 3v17a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3Z"/>'],
              ["s", '<path d="M18 12.5v-2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2"/>', [12, 0, 24, 14.6], 0, 8],
              ["d", '<path d="M12 26.5h7.5"/>'], ["d", '<path d="M36 26.5H28.5"/>'], ["d", '<path d="M24 24.5v4"/>']],
    bars: [["d", '<path d="M7 41h34"/>'],
           ["s", '<rect x="10" y="26" width="6" height="10" rx="1.5"/>', [0, 0, 48, 39.4], 0, 16],
           ["s", '<rect x="21" y="18" width="6" height="18" rx="1.5"/>', [0, 0, 48, 39.4], 0, 24],
           ["s", '<rect x="32" y="10" width="6" height="26" rx="1.5"/>', [0, 0, 48, 39.4], 0, 32]],
    checklist: [["d", '<path d="m8 12.5 3 3 6-6"/>'], ["d", '<path d="M22 12.5h18"/>'],
                ["d", '<path d="m8 24.5 3 3 6-6"/>'], ["d", '<path d="M22 24.5h18"/>'],
                ["d", '<path d="m8 36.5 3 3 6-6"/>'], ["d", '<path d="M22 36.5h18"/>']],
    check: [["d", '<circle cx="24" cy="24" r="17"/>'], ["d", '<path d="m16.5 24.5 5 5 10-11"/>']],
    speaker: [["d", '<path d="M7 19h6.5L23 11.5v25L13.5 29H7Z"/>'],
              ["s", '<path d="M28.5 18a8.5 8.5 0 0 1 0 12"/>', [25.5, 0, 22.5, 48], -17, 0],
              ["s", '<path d="M33.5 13a15 15 0 0 1 0 22"/>', [25.5, 0, 22.5, 48], -17, 0]],
    keyboard: [["d", '<rect x="5" y="13" width="38" height="22" rx="3"/>'],
               ["s", '<path d="M11 19.5h.5M17.5 19.5h.5M24 19.5h.5M30.5 19.5h.5M37 19.5h.5M11 24.5h.5M17.5 24.5h.5M24 24.5h.5M30.5 24.5h.5M37 24.5h.5"/>', [7, 15, 34, 18], 0, -12],
               ["d", '<path d="M16 29.5h16"/>']],
    captions: [["d", '<rect x="5" y="10" width="38" height="28" rx="4"/>'],
               ["d", '<path d="M11 24h12"/>'], ["d", '<path d="M27 24h10"/>'],
               ["d", '<path d="M11 30h18"/>'], ["d", '<path d="M33 30h4"/>']],
    cc: [["d", '<rect x="5" y="11" width="38" height="26" rx="4"/>'],
         ["d", '<path d="M21.5 20a5.5 5.5 0 1 0 0 8"/>'], ["d", '<path d="M35.5 20a5.5 5.5 0 1 0 0 8"/>']],
    magnifier: [["d", '<circle cx="20" cy="20" r="12"/>'], ["d", '<path d="M31.5 31.5 41 41"/>']],
    mic: [["d", '<rect x="18" y="5" width="12" height="21" rx="6"/>'],
          ["d", '<path d="M11 21a13 13 0 0 0 26 0"/>'],
          ["s", '<path d="M24 37v3.5"/>', [20, 35.6, 8, 12], 0, -8],
          ["d", '<path d="M18 44.5h12"/>']],
    tick: [["d", '<path d="m10 25 9 9 19-20"/>']],
    image: [["d", '<rect x="5" y="9" width="38" height="30" rx="3"/>'],
            ["d", '<path d="M11 33.5 20 23l6 6.5 4.5-4.5 6.5 8"/>'],
            ["d", '<circle cx="33.5" cy="16.5" r="3"/>']],
    stop: [["d", '<circle cx="24" cy="24" r="17"/>'], ["d", '<path d="M16 24h16"/>']],
    // a civic building: pediment, base, then the columns rise from behind the base
    building: [["d", '<path d="M7 17 24 8.5 41 17Z"/>'], ["d", '<path d="M7 40h34"/>'],
               ["s", '<path d="M12 22v12M20 22v12M28 22v12M36 22v12"/>', [0, 19.5, 48, 17], 0, 16]],
    // scales of justice: post grows up, base, beam, then each pan drops from behind the beam
    justice: [["d", '<path d="M24 36.5V17.5"/>'], ["d", '<path d="M15 41h18"/>'], ["d", '<path d="M9 13h30"/>'],
              ["s", '<path d="M11 16.5v7"/><path d="M5 27.5a6 6 0 0 0 12 0"/>', [2, 15.4, 20, 22], 0, -20],
              ["s", '<path d="M37 16.5v7"/><path d="M31 27.5a6 6 0 0 0 12 0"/>', [26, 15.4, 20, 22], 0, -20]],
    // a chain link: two open hooks and the bar between them (none touching)
    link: [["d", '<path d="M21 15.5l3-3a7 7 0 0 1 10 10l-3 3"/>'], ["d", '<path d="M27 32.5l-3 3a7 7 0 0 1-10-10l3-3"/>'],
           ["d", '<path d="M19.5 28.5l9-9"/>']],
    // a browser window: frame, toolbar line, then its three dots slide in
    browser: [["d", '<rect x="5" y="9" width="38" height="30" rx="3"/>'], ["d", '<path d="M9 17.5h30"/>'],
              ["s", '<path d="M10.5 13.25h.5M15 13.25h.5M19.5 13.25h.5"/>', [7, 10.6, 34, 5.4], -16, 0]],
    // a phone: body, speaker slot, home bar
    phone: [["d", '<rect x="14" y="5" width="20" height="38" rx="4"/>'], ["d", '<path d="M21.5 10h5"/>'],
            ["d", '<path d="M21.5 37.5h5"/>']],
    // a form: two fields, then the button slides out from behind its own edge
    form: [["d", '<rect x="7" y="7" width="34" height="9" rx="2.5"/>'], ["d", '<rect x="7" y="20.5" width="34" height="9" rx="2.5"/>'],
           ["s", '<rect x="25" y="34" width="16" height="8" rx="2.5"/>', [23, 32, 20, 12], 0, -12]],
    // roles (Scenes 14-17)
    // podium: microphone, desk top, then the stand rises from behind the desk top
    podium: [["d", '<path d="M24 13V6"/>'], ["d", '<path d="M9 17h30"/>'],
             ["s", '<path d="M13 21.5h22l-3 19H16Z"/>', [0, 19.4, 48, 28.6], 0, -24]],
    // house: roof, walls, window
    house: [["d", '<path d="M6 22 24 8l18 14"/>'], ["d", '<path d="M11 26v15h26V26"/>'],
            ["d", '<rect x="20" y="29" width="8" height="7" rx="1"/>']],
    // clipboard: board, clip, then three lines
    clipboard: [["d", '<rect x="10" y="9.5" width="28" height="33" rx="3"/>'], ["d", '<rect x="18" y="3.5" width="12" height="3" rx="1.5"/>'],
                ["d", '<path d="M16 19.5h16"/>'], ["d", '<path d="M16 26.5h16"/>'], ["d", '<path d="M16 33.5h9"/>']],
    // code: two angle brackets, then the slash between them
    code: [["d", '<path d="M16 15 7 24l9 9"/>'], ["d", '<path d="M32 15l9 9-9 9"/>'], ["d", '<path d="M27 12l-6 24"/>']],
    // a page and a pencil writing on it
    pencildoc: [["d", '<rect x="5" y="6" width="23" height="36" rx="3"/>'], ["d", '<path d="M10.5 15h12"/>'], ["d", '<path d="M10.5 22h12"/>'],
                ["d", '<path d="M43 15 34 24"/>'], ["d", '<path d="M31.5 27.5h.5"/>']],
    // a graduation cap: board, then the crown, then the tassel
    cap: [["d", '<path d="M24 9 42 17 24 25 6 17Z"/>'], ["d", '<path d="M14 24.5v5.5c0 3 4.5 5 10 5s10-2 10-5v-5.5"/>'],
          ["d", '<path d="M42 21.5v8"/>']],
    // a speech bubble, then two lines of text
    chat: [["d", '<path d="M8 9h32a3 3 0 0 1 3 3v17a3 3 0 0 1-3 3H22l-8 7v-7H8a3 3 0 0 1-3-3V12a3 3 0 0 1 3-3Z"/>'],
           ["d", '<path d="M13 17.5h22"/>'], ["d", '<path d="M13 24h14"/>']],
    // a flag: the pole grows up, then the cloth slides out from behind it
    flag: [["d", '<path d="M13 43V6"/>'],
           ["s", '<path d="M17 8h21l-5 7.5 5 7.5H17Z"/>', [16.4, 0, 31.6, 48], -24, 0]],

    // ---- Video 2 additions --------------------------------------------------
    // the four principles: eye (perceivable), hand (operable), bulb
    // (understandable), plug (robust)
    eye: [["d", '<path d="M4.5 24C9 16 16 11.5 24 11.5S39 16 43.5 24C39 32 32 36.5 24 36.5S9 32 4.5 24Z"/>'],
          ["d", '<circle cx="24" cy="24" r="6.5"/>'], ["d", '<path d="M24 24h.5"/>']],
    hand: [["d", '<path d="M17 43v-6l-6.5-7.5a3 3 0 0 1 4.5-4L19 29.5V11a3 3 0 0 1 6 0v10.5a3 3 0 0 1 6 0v2a3 3 0 0 1 6 0V32c0 5-2 8.5-5 11"/>'],
           ["d", '<path d="M15.5 7.5l-2.5-2.5"/>'], ["d", '<path d="M28.5 7.5l2.5-2.5"/>']],
    bulb: [["d", '<path d="M19 32c0-4.5-7-7.5-7-14.5a12 12 0 0 1 24 0c0 7-7 10-7 14.5Z"/>'],
           ["d", '<path d="M19.5 37h9"/>'], ["d", '<path d="M21.5 42h5"/>']],
    plug: [["d", '<path d="M14 15h20v6a10 10 0 0 1-20 0Z"/>'],
           ["s", '<path d="M19 5.5v6M29 5.5v6"/>', [10, 0, 28, 13.4], 0, 11],
           ["d", '<path d="M24 34v9"/>']],
    // three stacked layers (the levels)
    layers: [["d", '<path d="M24 7 41 15.5 24 24 7 15.5Z"/>'],
             ["s", '<path d="M7 23.5 24 32l17-8.5"/>', [0, 22, 48, 12], 0, -12],
             ["s", '<path d="M7 31.5 24 40l17-8.5"/>', [0, 30, 48, 12], 0, -12]],
    // a circle, then its right half fills in from behind the centre line
    contrast: [["d", '<circle cx="24" cy="24" r="17"/>'],
               ["s", '<path class="solid" d="M24 7a17 17 0 0 1 0 34Z"/>', [24, 0, 24, 48], -17, 0]],
    // a globe: outline, meridian, then the equator stops short of the meridian
    globe: [["d", '<circle cx="24" cy="24" r="17"/>'], ["d", '<ellipse cx="24" cy="24" rx="7.5" ry="17"/>'],
            ["d", '<path d="M7 24h7M34 24h7"/>']],
    error: [["d", '<path d="M24 7 42 39H6Z"/>'], ["d", '<path d="M24 18v10"/>'], ["d", '<path d="M24 33.5v.5"/>']],
    // a cross in a circle: the second stroke passes behind the first
    cross: [["d", '<circle cx="24" cy="24" r="17"/>'], ["d", '<path d="M17.5 17.5l13 13"/>'],
            ["d", '<path d="M30.5 17.5 26 22M22 26l-4.5 4.5"/>']],
    clock: [["d", '<circle cx="24" cy="24" r="17"/>'], ["d", '<path d="M24 14v10l7 4"/>']],
    bolt: [["d", '<path d="M27 5 12 27h11l-3 16 16-23H25Z"/>']],
    book: [["d", '<path d="M24 12c-4-3-10-4-17-3v28c7-1 13 0 17 3"/>'],
           ["d", '<path d="M24 12c4-3 10-4 17-3v28c-7-1-13 0-17 3"/>']],
    // a mouse with a slash in front of it (the mouse outline stops short of it)
    mouseoff: [["d", '<path d="M16.39 13.54A8 8 0 0 1 32 16v12a8 8 0 0 1-.05.89"/>'],
               ["d", '<path d="M29.93 33.37A8 8 0 0 1 16 28v-9.5"/>'], ["d", '<path d="M24 12.5v4"/>'],
               ["d", '<path d="M9.5 9.5l29 29"/>']],
    // an arrow jumping over a short bar
    skip: [["d", '<path d="M24 26v14"/>'], ["d", '<path d="M7 38C9 24 16 17 24 17s15 7 17 19"/>'],
           ["d", '<path d="m36 32 5 4.5 3.5-5.5"/>']],
    shield: [["d", '<path d="M24 6 39 11.5v11c0 9.5-6.5 16-15 19.5C15.5 38.5 9 32 9 22.5v-11Z"/>'],
             ["d", '<path d="m17.5 24 4.5 4.5 9-9.5"/>']],
    gauge: [["d", '<path d="M8 33a16 16 0 0 1 32 0"/>'], ["d", '<path d="M24 33l7-9"/>'], ["d", '<path d="M19 39.5h10"/>']],
    ruler: [["d", '<rect x="4" y="17" width="40" height="14" rx="2"/>'],
            ["s", '<path d="M10 17v5M16 17v3.5M22 17v5M28 17v3.5M34 17v5M40 17v3.5"/>', [4, 17, 40, 14], 0, -8]],
    // a contract: page, two lines, then a signature
    contract: [["d", '<rect x="9" y="5" width="30" height="38" rx="3"/>'], ["d", '<path d="M15 13h18"/>'],
               ["d", '<path d="M15 20h18"/>'], ["d", '<path d="M15 33c2-3.5 4-3.5 5 0s3 3.5 5 0 3-3.5 4 0"/>']],
    play: [["d", '<path d="M17 11.5v25l19.5-12.5Z"/>']],
    // a pinch: two fingertips, then each one's arrow slides outward
    pinch: [["d", '<circle cx="19" cy="29" r="3.5"/>'], ["d", '<circle cx="29" cy="19" r="3.5"/>'],
            ["s", '<path d="M15.5 32.5 8 40M8 34v6h6"/>', [0, 33.4, 48, 14.6], 0, -10],
            ["s", '<path d="M32.5 15.5 40 8M34 8h6v6"/>', [0, 0, 48, 14.6], 0, 10]]
  };
  var clipCount = 0;
  // fill an <svg data-icon="name"> with its parts (once)
  function buildIcon(svg) {
    if (svg.querySelector("[data-part]")) return svg;
    var parts = ICONS[svg.getAttribute("data-icon")];
    if (!parts) return svg;
    var defs = "", body = "";
    svg.setAttribute("viewBox", "0 0 48 48");
    svg.setAttribute("aria-hidden", "true");
    parts.forEach(function (p) {
      if (p[0] === "d") {
        body += p[1].replace(/^<(\w+)/, '<$1 data-part="draw" pathLength="1" style="stroke-dasharray:1 3"');
      } else {
        var id = "ada-icon-clip-" + (++clipCount), c = p[2];
        defs += '<clipPath id="' + id + '"><rect x="' + c[0] + '" y="' + c[1] + '" width="' + c[2] + '" height="' + c[3] + '"/></clipPath>';
        body += '<g clip-path="url(#' + id + ')"><g data-part="slide" data-dx="' + p[3] + '" data-dy="' + p[4] + '">' + p[1] + "</g></g>";
      }
    });
    svg.innerHTML = "<defs>" + defs + "</defs>" + body;
    return svg;
  }
  // build an icon part by part, one move each; returns the time it finishes
  function assemble(tl, svg, at) {
    buildIcon(svg);
    var t = at;
    svg.querySelectorAll("[data-part]").forEach(function (p) {
      if (p.getAttribute("data-part") === "draw") {
        tl.fromTo(p, { attr: { "stroke-dashoffset": 1.05 } },
          { attr: { "stroke-dashoffset": 0 }, duration: DRAW, ease: EASE }, t);
      } else {
        tl.fromTo(p, { x: +p.getAttribute("data-dx"), y: +p.getAttribute("data-dy") },
          { x: 0, y: 0, duration: DRAW, ease: EASE }, t);
      }
      t += NEXT_PART;
    });
    return t;
  }

  /* ---- A highlight that hops between items inside ONE scene ----------------
     steps = [{ at, el, rect: [x, y, w, h] }, ...]; el = the item(s) whose text
     turns white while the highlight is under them. The first step grows the
     highlight across; each next step moves and resizes it in one go.
     release = when it shrinks away (null = it stays and leaves with the scene). */
  function hops(tl, glider, steps, release) {
    function list(s) { return s ? [].concat(s.el || []) : []; }
    steps.forEach(function (s, i) {
      var r = s.rect;
      if (i === 0) {
        tl.fromTo(glider, { x: r[0], y: r[1], width: r[2], height: r[3], scaleX: 0, transformOrigin: "0% 50%" },
          { scaleX: 1, duration: D, ease: EASE }, s.at);
      } else {
        tl.to(glider, { x: r[0], y: r[1], width: r[2], height: r[3], duration: MOVE, ease: EASE }, s.at);
        var now = list(s);
        list(steps[i - 1]).forEach(function (e) {
          if (now.indexOf(e) < 0) paint(e, ON, INK, s.at + 0.15);
        });
      }
      var before = i > 0 ? list(steps[i - 1]) : [];
      list(s).forEach(function (e) { if (before.indexOf(e) < 0) paint(e, INK, ON, s.at + 0.3); });
    });
    if (release != null) {
      tl.to(glider, { scaleX: 0, transformOrigin: "100% 50%", duration: D, ease: EASE }, release);
      list(steps[steps.length - 1]).forEach(function (e) { paint(e, ON, INK, release + 0.2); });
    }
    // colour changes state both ends, so jumping anywhere on the timeline
    // (Studio scrubbing, the checker) always lands on the right colour
    function paint(e, from, to, at) {
      tl.fromTo(e, { color: from }, { color: to, duration: 0.15, ease: "none", immediateRender: false }, at);
    }
  }

  /* ---- Video 2 helpers ------------------------------------------------------
     box(el): where an element sits, as [x, y, w, h] inside the box the
       highlight lives in (its offsetParent chain up to `upto`, default the
       nearest #root). Reads layout only, so transforms don't throw it off.
       Give highlight targets a fixed width and height in CSS.
     buildAll(scope): fill every <svg class="f-icon"> in a scene, so icons that
       arrive with their row (not built part by part) still show; and mark
       every mask as a deliberate clip for the layout check.
     clear(tl, scope, at): the scene's exit, one move for everything: text in a
       mask sinks behind its edge, fields (.v-field, .v-grow-y) shrink down,
       lines (.v-grow-x) shrink away to the right. Mark anything to leave alone
       with data-stay.                                                        */
  function box(el, upto) {
    if (typeof el === "string") el = document.querySelector(el);
    var x = 0, y = 0, e = el;
    var stop = upto || (el.closest("[data-composition-id]") || document.body);
    while (e && e !== stop) {
      x += e.offsetLeft; y += e.offsetTop;
      e = e.offsetParent;
    }
    return [x, y, el.offsetWidth, el.offsetHeight];
  }
  function buildAll(scope) {
    var root = typeof scope === "string" ? document.querySelector(scope) : scope;
    root.querySelectorAll("svg.f-icon[data-icon]").forEach(buildIcon);
    // a mask hides its text on purpose (text waits below its edge), so tell
    // the layout check that overflow inside a mask is intended
    root.querySelectorAll(".f-mask").forEach(function (m) {
      m.setAttribute("data-layout-allow-overflow", "");
    });
  }
  function clear(tl, scope, at) {
    var root = typeof scope === "string" ? document.querySelector(scope) : scope;
    function q(s) {
      return Array.prototype.filter.call(root.querySelectorAll(s), function (e) {
        return !e.hasAttribute("data-stay");
      });
    }
    var text = q(".f-mask > *");
    if (text.length) tl.to(text, { yPercent: HIDE, duration: D, ease: EASE }, at);
    var fy = q(".v-field, .v-grow-y");
    if (fy.length) tl.to(fy, { scaleY: 0, transformOrigin: "50% 100%", duration: D, ease: EASE }, at);
    var fx = q(".v-grow-x");
    if (fx.length) tl.to(fx, { scaleX: 0, transformOrigin: "100% 50%", duration: D, ease: EASE }, at);
    return at + D;
  }

  window.ADA = {
    box: box, buildAll: buildAll, clear: clear,
    D: D, EASE: EASE,
    clipLength: clipLength, clipStart: clipStart, clipEnd: clipEnd,
    focusWindow: focusWindow, followFocus: followFocus, glide: glide,
    rise: rise, sink: sink, slideOut: slideOut, slideBack: slideBack,
    growX: growX, shrinkX: shrinkX, growY: growY, shrinkY: shrinkY,
    arrive: arrive, leave: leave, swingIn: swingIn,
    focus: focus, arriveFocused: arriveFocused, blur: blur,
    type: type, click: click, press: press,
    assemble: assemble, buildIcon: buildIcon, hops: hops
  };
})();
