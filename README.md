# Julia Ma · Personal Portfolio

A two-page personal portfolio introducing me as an Economics student at New York University. The **About** page covers my background, education and experience. The **Coursework** page presents six assignments from Web Design & Computer Principles (Fall 2026), from my first plain HTML page to an interactive jQuery site.

**Live site:** https://i6.cims.nyu.edu/~jm11319/portfolio/

---

## Project Summary

| | |
|---|---|
| **Type** | Personal portfolio (final project, Web Design & Computer Principles, NYU) |
| **Pages** | 2: `index.html` (About) and `coursework.html` (Coursework) |
| **Layout** | CSS Grid for two-direction layouts, Flexbox for one-direction rows |
| **Built with** | HTML5, CSS3, jQuery 3.7.1 |
| **Responsive** | Media queries at 1023px, 800px and 600px |
| **Audience** | My professor and classmates, and anyone who wants to know who I am and how my web design skills grew this semester |
| **Approach** | Vibe coded with Claude as a coding agent. Every prompt is recorded in [PROMPT_LOG.md](PROMPT_LOG.md) and every finished component in [FEATURES.md](FEATURES.md) |

The design is deliberately minimal and editorial: a warm paper background, a serif display font, thin divider lines and generous white space, instead of the card grid most portfolio templates use.

---

## Getting Started

### View the site locally
1. Keep the `portfolio` folder inside the same `websites` folder as my other homework (`hw1`, `css`, `interest`, `cause`, `jquery`). The "Visit site" links on the Coursework page use relative paths such as `../interest/index.html`.
2. Open `index.html` in any browser. No build step or installs are needed. Fonts and jQuery load from the web, so an internet connection is needed for the full look and the interactions.

### Publish to i6
1. Open FileZilla and connect to i6.
2. Upload the whole `portfolio` folder into `public_html`, next to my other project folders. Folder names on i6 must match the paths in the "Visit site" links.
3. Visit the live site link above and click through both pages and every link.

### Full feature list

**Page structure**
- Semantic HTML on both pages: `header`, `nav`, `main`, `section`, `article`, `footer`
- Shared header and footer, with the current page marked in the nav
- Clickable email (`mailto:`) link in the footer, reached from CONTACT in the nav
- About page: intro, Background, Education, Experience, and a call to action
- Coursework page: six project rows with screenshot, tag, title, description, skills and live link
- Alt text on every image; real buttons for everything clickable

**Visual design**
- Five-color palette (paper, ink, graphite, stone, violet); every text color passes contrast checks
- Fraunces Light headings and Instrument Sans body text (Google Fonts)
- One spacing scale in multiples of 8px
- Thin divider lines instead of boxes, shadows or rounded corners; hover states on links and buttons

**Layout**
- Centered 1120px container
- CSS Grid: About sections (`1fr 3fr`) and coursework rows (`40px 280px 1fr`)
- Flexbox: header and nav, school and job lines, call to action, footer
- Every screenshot the same size with `object-fit : cover`

**Interactions (jQuery)**
- Filter buttons on the Coursework page: ALL · HTML & CSS · DESIGN & LAYOUT · INTERACTIVE
- Lightbox: click any screenshot to see it full size

**Responsive design**
- Desktop, tablet (≤1023px), small tablet (≤800px) and phone (≤600px) layouts
- On phones every grid becomes one column, with larger tap targets
- Tested from 320px to 1440px wide with no sideways scrolling

See [FEATURES.md](FEATURES.md) for how each component works.

---

## Folder Structure

```
portfolio/
├── index.html        About page: intro, background, education, experience
├── coursework.html   Coursework page: filters, six projects, lightbox
├── style.css         All styles for both pages, media queries at the bottom
├── js/
│   └── app.js        jQuery for the filter buttons and the lightbox
├── images/           Screenshots of my six class projects
├── README.md         This file
├── FEATURES.md       Every component and how it works
└── PROMPT_LOG.md     Every prompt given to the coding agent
```

---

## Design Choices

| | |
|---|---|
| **Colors** | Paper `#f5f2ec` · Ink `#1f1d1a` · Graphite `#5e5a53` · Stone `#d8d2c7` · Violet `#4a2c6e` (a quiet nod to NYU) |
| **Fonts** | Fraunces Light (headings) and Instrument Sans (body) |
| **Spacing** | 8 · 16 · 24 · 32 · 40 · 48 · 72 · 96 · 120px |
| **Breakpoints** | 1023px · 800px · 600px |

---

## Credits
- Fonts: [Fraunces](https://fonts.google.com/specimen/Fraunces) and [Instrument Sans](https://fonts.google.com/specimen/Instrument+Sans) from Google Fonts (Open Font License)
- jQuery 3.7.1 from the Google Hosted Libraries CDN
- All screenshots are of my own class projects
- Course: Web Design & Computer Principles, Prof. Al Olsen, New York University, Fall 2026
