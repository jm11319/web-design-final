# Prompt Log

A record of every prompt I give the coding agent (Claude) while building my personal portfolio website, and what we got done after each one.

---

## Prompt 1: Review the course and set up the project

> I'm creating a personal portfolio website for my web design final project. Before we start, review my professor's course website (https://cims.nyu.edu/~olsen/) and identify the HTML, CSS, and JavaScript concepts we've covered.
>
> Create a PROMPT_LOG.md and FEATURES.md file. Follow my professor's instructions for updating both files after each prompt and completed feature.
>
> I want to build this using the techniques I've learned in class. Don't start coding yet. Help me plan the website first.

**What we achieved:**
- Read the course modules on the professor's site and listed the concepts covered: HTML (structure tags, links, images, tables, lists, forms, video/audio, iframe, meta tags, favicon), CSS (colors, centering, backgrounds, fonts, typography, shadow, animation), layouts (positioning, float, display, Flexbox, Grid, viewport, media queries), Bootstrap (grid and components), JavaScript basics (variables, arrays, if/else, loops, functions) and jQuery (selectors, styling, dynamic content, event listeners, effects).
- Created a new `portfolio` folder so my finished class portfolio in `final` stays untouched.
- Created this log and FEATURES.md. No code written yet; planning comes first, following the professor's "Planning" module.

---

## Prompt 2: Content and design direction

> I want my website to be an About Me portfolio introducing myself as an NYU student. I want to include my background, education, and class assignments.
> Help me organize the content into 1–2 pages. I want a clean, minimal, and sophisticated design. I don't want it to look like a generic portfolio template.
> Help me choose a color palette, fonts, spacing, and layout. Show me the proposed design before coding.

**What we achieved:**
- Organized the content into 2 pages: **About** (`index.html`: intro, background, education, experience, link to coursework) and **Coursework** (`coursework.html`: my six class assignments in order, each with a screenshot, skill tag, short description and link).
- Picked an editorial, "printed page" look instead of a card-grid template: lots of white space, thin divider lines, numbered sections, no shadows or rounded corners.
- **Colors:** paper `#F5F2EC`, ink `#1F1D1A`, graphite `#5E5A53`, stone `#D8D2C7` for lines, and one violet accent `#4A2C6E` for links and numbers.
- **Fonts:** Fraunces Light for headings and Instrument Sans for body text, both from Google Fonts.
- **Spacing:** one scale in multiples of 8 (8, 16, 24, 48, 120px).
- **Layout:** content max 1120px wide; each section is a CSS Grid row with a label column (1fr) and a content column (3fr); media queries at 1023px and 600px.
- Made a design mockup of both pages and a style guide to review before coding. No code written yet.

---

## Prompt 3: HTML structure with semantic elements

> Ok now lets start with the HTML. I want to use semantic elements like header, nav, main, section, and footer where appropriate.
> Help me organize the content and explain how the different elements and classes will work together.

**What we achieved:**
- Wrote `index.html` (About) and `coursework.html` (Coursework) with the content from the approved mockup. No CSS yet, so the pages look plain for now.
- Both pages share the same outline: `div.container` > `header` (logo + `nav`) > `main` (the sections) > `footer`.
- Used `section` for each themed block, `article` for each project (each one makes sense on its own), and one `h1` per page with `h2`/`h3` below it in order.
- Planned the classes the CSS will use: `.container` (centers the page), `.row` / `.label` / `.content` (the two-column sections), `.entry` / `.date` (name on the left, date on the right), `.project` (one coursework row), plus `.current`, `.eyebrow`, `.tag`, `.skills`, `.button` and `.statement`.
- Copied my project screenshots into `images/`. Checked that every tag is closed and every image has alt text.

---

## Prompt 4: Styling with an external CSS file

> Now let's style the website using an external CSS file. Use Flexbox and CSS Grid where needed and I want consistent spacing, alignment, typography, and image sizing. Keep the CSS organized and explain why you're using certain properties to help me understand.

**What we achieved:**
- Wrote `style.css`, linked from both pages, in the same order and style as my past homework: coolors.co link at the top, `/* IMPORTING FONTS */`, base styles, one commented block per part of the page, and media queries at the bottom.
- **Grid** for two-direction layouts: the About sections (`.row`: `1fr 3fr`) and the coursework rows (`.project`: number, image, text).
- **Flexbox** for one-direction layouts: header and nav, school/job lines (`.entry`), the call to action and the footer.
- **Consistency:** spacing only from the 8px scale, one 1120px container, one label style shared by `.eyebrow`, `.label` and `.tag`, and every project image the same size with `object-fit : cover`.
- **Responsive:** tablet (1023px) narrows columns and stacks the call to action; phone (600px) turns every grid into one column and stacks the header, school/job lines and footer.
- Tested at 1280px, 800px and 390px wide: nothing overflows sideways.

---

## Prompt 5: Ideas for JavaScript interactions

> I want to add some simple JavaScript interactions to make the website more engaging. What features would make sense for a personal portfolio? I was thinking about interactive navigation, buttons, or a contact form. Can you suggest a few ideas before implementing.

**What we achieved:** Compared six possible interactions against the jQuery covered in class (selectors, `.css()`, `.addClass()`/`.removeClass()`, `.html()`/`.text()`, click events, `.show()`/`.hide()`/`.fadeIn()`/`.fadeOut()`) and how well each fits the minimal design. Shortlisted three: coursework filter buttons, a screenshot lightbox, and a contact form that checks what you typed. Nothing built yet; waiting on my choice.

---

## Prompt 6: Filter buttons, lightbox and responsive check

> Yea that's fine. Also, can you make sure my website works on desktops, tablets, and phones? Use media queries and adjust the layout where needed. I want the mobile version to look just as good as the desktop version.

**What we achieved:**
- Added jQuery to `coursework.html` (same CDN script tag as my jQuery homework) and wrote `js/app.js` inside `$(document).ready()`.
- **Filter buttons:** ALL · HTML & CSS · DESIGN & LAYOUT · INTERACTIVE. One function, `showProjects(category, button)`, hides every project, fades in the matching ones and moves the underline to the clicked button.
- **Lightbox:** each screenshot is now a button. One function, `openLightbox(file, title)`, puts the full screenshot in the lightbox with `.html()` and shows it with `.css("display", "flex")`. CLOSE hides it again.
- Checked the professor's jQuery pages: `$(this)` and `.attr()` aren't taught, so the code uses functions with parameters instead (from the JavaScript Functions lesson).
- **Responsive check:** tested both pages at 1440, 1024, 1023, 800, 700, 601, 600, 390 and 320px. Nothing overflows sideways. Found that between 601 and about 760px the coursework text column shrank to 181px, so I added a **small tablet** media query at 800px that puts the screenshot above the text. Also made the phone nav links taller so they're easier to tap, and made the lightbox fill the phone screen.
- Tested the filters and lightbox in a browser: each filter shows the right projects, and the lightbox opens and closes with no errors.

---

## Prompt 7: Review against the grading rubric

> Can you review my website based on my professor's grading rubric? Check the design, colors, typography, content, layout, responsiveness, and code organization. Tell me what needs to be improved

**What we achieved:** Reviewed both pages against the final project criteria (color, layout, typography, real content, responsive design, polish, clean code, published online). Checks run: color contrast for every text color, every link target exists, heading order, unused CSS, fixed widths, and favicon/meta tags. Strong: colors (all text passes contrast), layout, responsive design, CSS organization. To fix: the placeholder email, publishing to i6 (and checking that the coursework links match the i6 folder names), the coursework page skipping from `h1` to `h3`, no favicon or meta description, the footer line "Built by hand in HTML & CSS" (the site also uses jQuery and was built with AI help), the missing README.md, and a thin Experience section. No changes made yet.

---

## Prompt 8: The official rubric and project rules

> Wait my bad I didn't give you the rubric. This is my project assignment rubric/requirements:
>
> (Pasted the full final project assignment: a 1 to 3 page original website using CSS Flex, CSS Grid or Bootstrap; vibe coding allowed with a coding agent; graded on 10 points: colors (1), layout (1), typography (2), real content (2), responsive design (1), polish (1), clean code (1), published online (1), plus a 2% bonus for committing to GitHub; submit the i6 link and a zip of all project files. It also includes the three required rules for the coding agent:)
>
> "Create a PROMPT_LOG.md file and after every prompt I give you, update that file with the prompt text and a brief explanation of what we achieved."
>
> "Create a FEATURES.md file. Every time we finish a component, update that file with a checkmark and a brief description of how it works."
>
> When you are done: "Based on all our work, generate a professional README.md. Include a 'Getting Started' section that includes a full feature list, and a summary of the project and keep updating it as we build out the game application."

**What we achieved:** Re-scored the site against the real point values. Estimated 7–8 of 10 right now: colors, layout, responsive design and clean code are in good shape. The point not earned yet is "published online." Real content (2 points) and typography (2 points) carry the most weight, so the placeholder email, the thin Experience section and the heading-order issue matter more than they first seemed. Also added to the to-do list: README.md (required), the GitHub bonus, and the zip file for submission. These three rules have been followed since Prompt 1 and are now written out word for word here.

---

## Prompt 9: Final documentation

> Now that the website is finished can you update my PROMPT_LOG.md and FEATURES.md and create a professional README.md? Make sure all the files are organized and then tell me how I can submit the project to Github. I already know how to upload it to i6 and brightspace using zip

**What we achieved:**
- Reorganized FEATURES.md into five clear groups (structure, visual design, layout, interactions, responsive design) and merged the two separate responsive sections into one.
- Brought this log up to date, so it covers all 9 prompts.
- Wrote README.md: a project summary, a 'Getting Started' section with how to view and publish the site and the full feature list, the folder structure, the design choices, the tools used, and credits.
- Checked the folder: only project files, nothing stray, and every image, link and script points to a file that exists.
- Wrote step-by-step instructions for putting the project on GitHub for the bonus.

---

## Prompt 10: Add my email

> My email is jm11319@nyu.edu. Can you add it in there?

**What we achieved:** Replaced the `[your.email]@nyu.edu` placeholder in the footer of both pages with `jm11319@nyu.edu`, written as a `mailto:` link so clicking it opens a new email. Added the contact link to FEATURES.md and to the README feature list.

---

## Prompt 11: Footer wording and heading order

> Yes, can you make those changes for me? Thanks.

**What we achieved:**
- Changed the footer on both pages from "Built by hand in HTML & CSS" to "Designed and built in HTML, CSS & jQuery · Web Design, NYU, Fall 2026", which is accurate now that the site uses jQuery and was built with a coding agent.
- Changed the six project titles on the Coursework page from `h3` to `h2`, so the headings go in order (`h1` → `h2`) with no skipped level. Renamed the CSS rule `.project h3` to `.project h2`, so the titles look exactly the same (30px Fraunces).
- Checked both pages in a browser: the heading order is correct, the footers show the new text, and there are no JavaScript errors.

---
