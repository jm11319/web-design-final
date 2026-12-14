# Features

Every finished component of the site, with a short note on how it works. Each item got its ✅ when it was completed.

---

## 1. Page structure (HTML)
- ✅ **Semantic outline:** both pages use `header`, `nav`, `main`, `section`, `article` and `footer` inside one `div.container`. The header and footer are the same on both pages, so the site feels like one piece.
- ✅ **About page (`index.html`):** an intro, three numbered sections (01 Background, 02 Education, 03 Experience), then a call to action linking to the coursework.
- ✅ **Coursework page (`coursework.html`):** six `article class="project"` rows, in the order I made them. Each has a number, screenshot, tag, title, description, skills and a link to the live project.
- ✅ **Navigation:** links to both pages, plus CONTACT, which jumps to the footer with `#contact`. The link for the page you're on has `class="current"`.
- ✅ **Contact link:** the footer on both pages has my email as a `mailto:` link, so clicking it opens a new email to me. The CONTACT link in the nav jumps straight to it.
- ✅ **Accessibility basics:** alt text on every image, one `h1` per page with headings in order (no skipped levels), and real `<button>` elements for everything clickable, so the site also works with a keyboard.

## 2. Visual design (style.css)
- ✅ **Color palette:** paper `#f5f2ec`, ink `#1f1d1a`, graphite `#5e5a53`, stone `#d8d2c7` (lines only) and violet `#4a2c6e` (links and numbers). Every text color passes contrast against the background: ink 15:1, violet 10:1, graphite 6.1:1.
- ✅ **Typography:** Fraunces Light for headings and big statements, and Instrument Sans for body text and labels, both loaded with `@import` from Google Fonts. Body text is 17px with `line-height : 1.6` for easy reading. One shared rule styles every small capitals label (`.eyebrow`, `.label`, `.tag`).
- ✅ **Spacing:** every margin, padding and gap comes from one scale of multiples of 8 (8, 16, 24, 32, 40, 48, 72, 96, 120px).
- ✅ **Details:** thin divider lines instead of boxes, shadows or rounded corners. The outlined button fills in dark on hover, and project links have a thin violet underline.

## 3. Layout
- ✅ **Page container:** `.container` has `max-width : 1120px` and `margin : 0px auto`, so the content stays centered and never gets too wide to read.
- ✅ **Header and nav (Flexbox):** `justify-content : space-between` puts the logo on the left and the links on the right. The `.current` link gets an underline from `border-bottom`.
- ✅ **About sections (CSS Grid):** each `.row` is a grid with `1fr 3fr` columns, so every label lines up in one column and every paragraph in the other.
- ✅ **School and job lines (Flexbox):** `.entry` pushes the date to the right edge.
- ✅ **Coursework rows (CSS Grid):** each `.project` is a grid of `40px 280px 1fr` (number, screenshot, text).
- ✅ **Image sizing:** every screenshot is 175px tall and uses `object-fit : cover` with `object-position : top`, so all six are the same size and show the top of each site.

## 4. Interactions (js/app.js, jQuery)
- ✅ **Coursework filter buttons:** ALL · HTML & CSS · DESIGN & LAYOUT · INTERACTIVE. Each project has a category class (`html`, `layout` or `interactive`). Clicking a filter calls `showProjects()`, which runs `$(".project").hide()`, then `.fadeIn(600)` on the matching class, and moves the `.active` underline with `.removeClass()` / `.addClass()`.
- ✅ **Screenshot lightbox:** every screenshot sits inside a `button class="zoom"`. Clicking one calls `openLightbox(file, title)`, which writes the full image and its title into `#lb_content` with `.html()` and shows `#lightbox` with `.css("display", "flex")`. The CLOSE button sets it back to `none`. The dark backdrop is `position : fixed` with `100vw` × `100vh`, so it covers the whole screen.

## 5. Responsive design
- ✅ **Four screen sizes:** desktop (default), tablet (`max-width:1023px`), small tablet (`max-width:800px`) and phone (`max-width:600px`).
- ✅ **Tablet:** narrower columns, smaller page titles, and the call to action stacks.
- ✅ **Small tablet:** each coursework row becomes number + one wide column, with the screenshot above the text (`.project-text` uses `grid-column : 2/-1`), so the text never gets squeezed.
- ✅ **Phone:** every grid becomes one column; the header, dates and footer stack; nav links get extra padding so they're easy to tap; filter buttons wrap; the lightbox fills the screen width.
- ✅ **Tested** at 1440, 1024, 1023, 800, 700, 601, 600, 390 and 320px wide, with no sideways scrolling at any size.
