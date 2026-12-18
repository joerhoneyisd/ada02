# LA County ADA Digital Accessibility Series
## Video 2 — Understanding WCAG 2.1 in Plain Language

**Full narration**, taken word for word from `ADA_Video2_WCAG_Plain_Language_Script.md` (Draft 1.0).
`tools/narrate.py N` reads the text under each `### Scene N — Title` heading.

### Scene 1 — Why This Video Exists

In the introduction, we said that County websites, apps, and documents must meet W-C-A-G two-point-one, Levels A and A-A. You may have nodded along and thought: that sounds technical. What does it actually mean?

That's what this video is for. We'll take the standard apart in plain language, so that whether you manage a department, build web pages, write content, or buy technology, you'll know what "accessible" really looks like, and what it looks like when it breaks.

### Scene 2 — Series Title Card

Welcome to Video Two of the A-D-A Digital Accessibility Series: Understanding W-C-A-G two-point-one in plain language.

This video is for everyone, no matter your role. The role-specific videos build on it, so it's a good one to watch before you jump ahead to your own.

### Scene 3 — What We'll Cover

Here's what we'll cover. What W-C-A-G is, and who writes it. The levels, and which ones the County requires. The four principles that organize everything. A quick self-check you can try today. How compliance is tested. And where to go next for your role.

### Scene 4 — What Is WCAG?

W-C-A-G stands for the Web Content Accessibility Guidelines. It's published by the World Wide Web Consortium, the international group that sets the standards the web runs on. Version two point one was released in two thousand eighteen. It builds on the earlier version, two point zero, and adds requirements for mobile devices, for people with low vision, and for people with cognitive and learning disabilities.

Think of W-C-A-G as a shared yardstick. Instead of arguing about whether a page is "accessible enough," everyone measures against the same list of testable requirements, whether you're a developer, an auditor, or a resident reporting a problem.

### Scene 5 — Success Criteria and the Three Levels

Each requirement in W-C-A-G is called a success criterion. A success criterion is written so it can be tested: a page either meets it or it doesn't. Version two point one has seventy-eight of them, sorted into three levels.

Level A is the essentials: the barriers that would completely block some people. Level A-A builds on those, and covers barriers that make a page hard to use, such as low color contrast. Level triple-A is the highest level. It's valuable, but it's not realistic to require every page on every site to meet it.

The County's directive, T-D twenty-four dash oh-three, requires Level A and Level A-A. Together, that's fifty success criteria. That's the list your websites and mobile apps are measured against.

### Scene 6 — The Four Principles: POUR

W-C-A-G organizes those requirements under four principles. They spell P-O-U-R: perceivable, operable, understandable, and robust.

Here's a way to remember them. Imagine a resident arriving at a County building. Can they perceive the signs and directions? Can they operate the doors, ramps, and elevators? Can they understand what's being asked of them at the counter? And does the building work with whatever each visitor brings, such as a wheelchair, a cane, or a service animal?

A website is the same kind of building, and every requirement in W-C-A-G fits one of those four questions.

### Scene 7 — Perceivable: Text Alternatives and Structure

First: perceivable. Information has to be presented in a way every resident can take in, whether they see it, hear it, or read it through braille or speech.

The most familiar example is text alternatives. Every meaningful image needs a short text description, called alt text, so a screen reader can tell the user what the image shows. A chart of permit wait times, for instance, needs alt text that conveys what the chart shows, not just the words "bar chart." Decorative images, on the other hand, should be marked so screen readers skip them.

Structure is part of this, too. When a page uses real headings, lists, and table headers, assistive technology can announce that structure. When someone just makes text big and bold to look like a heading, the page looks right, but a screen reader user hears one long, flat wall of text.

### Scene 8 — Perceivable: Audio and Video

Audio and video need alternatives as well. Prerecorded videos need accurate captions, and live events need live captions. Videos where important things happen only on screen also need audio description, a narrated track that describes what's being shown. And audio-only content, like a podcast or a recorded message, needs a transcript.

### Scene 9 — Perceivable: Color, Contrast, and Magnification

Then there's how things look. Text must have enough contrast against its background: at least four-point-five to one for regular text, and three to one for large text. Buttons, form borders, and icons that carry meaning need at least three to one as well.

Color can't be the only way to show something, like marking required fields only in red, or showing an error only by turning a border red.

And the page has to survive magnification. Text must be able to enlarge to two hundred percent without losing content, and when a page is zoomed way in, or viewed on a narrow phone screen, it has to reflow into a single column instead of forcing people to scroll sideways to read every line.

### Scene 10 — Operable: Keyboard Access and Focus

Second: operable. Every function on a page has to work for people who don't use a mouse. That includes people who use a keyboard, a switch, voice control, or a screen reader.

The test is simple: can you do everything with the Tab, Enter, Space, and arrow keys? Menus, buttons, forms, pop-ups, and video players all have to be reachable and usable. And nothing can trap you. If the Tab key takes you into a pop-up or a video player, you must be able to get back out.

Equally important, you have to be able to see where you are. A visible focus indicator, usually an outline, shows which button or link is currently selected. When developers remove that outline to make the page look cleaner, keyboard users lose their place entirely.

### Scene 11 — Operable: Navigation, Time, Flashing, and Gestures

Operable also covers how people find their way. A skip link lets keyboard and screen reader users jump past the navigation menu to the main content, instead of tabbing through the same twenty links on every page. Pages need clear titles, headings that describe their sections, and links that make sense out of context, so "Read more" becomes "Read more about permit fees."

People also need enough time. If a session is going to time out, users should be warned and able to extend it. Nothing may flash more than three times in any one second, because flashing can trigger seizures. And functions that depend on complex gestures, like pinching or swiping, need a simple alternative, such as a button, for people who can't perform those gestures.

### Scene 12 — Understandable: Language, Predictability, and Forms

Third: understandable. People have to be able to read the content, make sense of it, and predict how a page will behave.

That starts with language. Each page declares its language in its code, so screen readers pronounce the words correctly. Clear, plain writing helps everyone, and at the highest level it's part of the standard.

Navigation and behavior should be predictable. Menus appear in the same place on every page. Nothing unexpected happens when someone simply tabs to a field or selects an option, like a form submitting itself or a new window opening without warning.

And forms need to help. Every field needs a visible label. When someone makes a mistake, the error has to be identified in text, say what went wrong, and suggest how to fix it. "Invalid input" doesn't meet that test. "Enter the date as month, day, year" does. For forms involving legal or financial commitments, people also need a chance to review and correct their answers before they submit.

### Scene 13 — Robust: Works With Real Tools

Fourth: robust. Pages have to work reliably with today's browsers and with the assistive technologies people use, and keep working as those tools change.

Behind the scenes, this means every interactive element, like a button, a menu, or a checkbox, tells assistive technology its name, what it is, and its current state, such as expanded, selected, or checked. Standard, well-formed code does most of this automatically. Custom-built components need extra work to get it right.

Version two point one also added a requirement for status messages. When something changes on screen without moving focus, like "Item added to cart" or "Your form was submitted," a screen reader user has to be told about it, too. Otherwise, only sighted users know it happened.

### Scene 14 — Try It Yourself: A Five-Step Check

You don't need special tools to start spotting these issues. Here's a five-step check you can try on any County page today.

One: put your mouse aside and press the Tab key. Can you reach every link, button, and menu? Can you always see where you are?

Two: zoom your browser to two hundred percent. Does everything still fit and work?

Three: look at the text and buttons. Is anything faint, or reliant on color alone?

Four: think about the images. If they disappeared, would the page still tell you what you need to know?

And five: play any video with the sound off and the captions turned on. Do accurate captions appear?

If a page fails any of these, you've found a real barrier, and you've done what an accessibility tester does, on a small scale.

### Scene 15 — How Compliance Is Tested

How do we know whether a page meets W-C-A-G two-point-one? Through two kinds of testing, which Video Three covers in detail.

Automated scanning tools, like Siteimprove, are fast and consistent, and they catch many problems, such as missing alt text or low contrast. But according to the County's remediation guidance, a scan covers only about thirty percent of the standard. A tool can tell you an image has alt text. It can't tell you whether the alt text is any good.

The rest depends on manual testing: real people using a keyboard, a screen reader, and good judgment. So a passing score is a good sign, but not a guarantee.

### Scene 16 — What This Means for Your Role

So what does this mean for your role?

Executives need to know the four principles exist, and ask for evidence that each is being addressed. Website owners need to know which pages and assets carry the most weight for residents. Web Accessibility Coordinators track results across all four principles. Designers and developers carry much of the load for operable and robust requirements: keyboard access, focus, code, and contrast. And content authors are on the front line for perceivable and understandable: alt text, headings, captions, document structure, and clear writing.

Each of these roles has its own video in this series. Find yours, and you'll see these same principles applied to your daily work.

### Scene 17 — Recap

Let's recap. W-C-A-G two-point-one is the shared yardstick for web accessibility. The County requires Level A and Level A-A: fifty testable requirements. They're organized under four principles. Perceivable: people can take in the information. Operable: people can use every function, with or without a mouse. Understandable: people can follow the content and predict how it behaves. And robust: it works with the tools people actually use.

Keep those four words in mind, and you can evaluate almost any page, form, or document.

### Scene 18 — What's Next

Next up is Video Three, which explains how compliance is measured, from the Siteimprove score to manual testing and the remediation lifecycle. After that, jump to the guide for your role, or keep watching in order. Either way, you now have the vocabulary to follow along.

### Scene 19 — End Card

Thank you for helping make Los Angeles County accessible to everyone.
