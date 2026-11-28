# Taina Malave: portfolio + blog design handoff

This folder is the approved design for my personal site. Please build the real site from it so it matches these pages as closely as possible.

## What's in here

| File | What it is |
|---|---|
| `pages/home.html` | Homepage: hero, About, Experience, Projects, Contact |
| `pages/blog.html` | Blog index ("Field Notes"), with tag filters, search and posts grouped by year |
| `pages/post.html` | Single blog post template |
| `assets/avatar.webp` | My illustrated avatar, cropped to a circle with a transparent background |
| `assets/avatar-original.png` | The original square avatar |
| `assets/nab-logo.webp` | nab app icon (rounded square, transparent background) |
| `assets/gold-goblin.webp` | Gold Goblin website screenshot, cropped to the project card's 17:10 ratio |
| `assets/gold-goblin-full.png` | The uncropped Gold Goblin screenshot |

### How to read the page files

The pages were made in a design tool, so they are mockups, not production code:

- All styling is **inline `style="…"`**. A small `<style>` block at the top holds the hover states, animations and the starfield background.
- `{{accent}}` everywhere means the accent color **`#b69cff`**.
- `<sc-for list="{{…}}" as="item">` is a loop and `<sc-if>` is a conditional. The `<script type="text/x-dc">` at the bottom of each file (`renderVals()`) shows the data and the logic, for example the blog's filter and search and its year grouping.
- Ignore `<x-dc>`, `<helmet>` and the `support.js` script tag: they belong to the design tool.
- Links between the pages are `home.html`, `blog.html` and `post.html`. Map them to real routes (`/`, `/blog`, `/blog/<slug>`).

## Design tokens

**Colors (dark theme only)**

| Token | Value | Use |
|---|---|---|
| bg | `#0c0a18` | Page background |
| surface | `#13112a` | Cards |
| surface-2 | `#0f0d22` | Image areas, code blocks |
| border | `#2a2547` | Card borders |
| border-subtle | `#221d3d` / `#1b1733` | Dividers, nav border, list rows |
| text | `#ece9f7` | Body text |
| heading | `#f4f1ff` | Headings |
| muted | `#b3aed0` | Paragraphs |
| dim | `#8f8aae` | Dates, labels, meta |
| accent | `#b69cff` | Links, outlines, tags, primary button (with `#0c0a18` text) |
| pink / yellow / teal | `#ff9ccf` / `#ffe08a` / `#8fe6da` | Small decorative accents only (sparkles, icons). They come from my avatar's background. |

**Fonts** (Google Fonts):
`https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@500;600;700&display=swap`

- **Space Grotesk:** headings, my name and big numbers
- **Inter:** body text
- **JetBrains Mono:** the code-style details: the `>` intro lines, dates, labels, tags, "01." section numbers and the Résumé button

**Signature style:** big uppercase headlines where the second word is outlined in the accent color (`color: transparent; -webkit-text-stroke: 2px #b69cff`), for example TAINA / **MALAVE** and FIELD / **NOTES**.

**Shape and spacing:** cards use a 16px radius, buttons 10px and tags 6px. The content max-width is 1200px; the blog list and posts are narrower (860px and 760px). Side padding is `clamp(16px, 4vw, 40px)`.

## Shared pieces

- **Top nav:** sticky, translucent `rgba(12,10,24,.85)` with a backdrop blur. Avatar plus name on the left. On the right: About, Experience, Projects, Blog, Contact, and an outlined **Résumé** button. The current page's link gets a soft accent background.
- **Footer:** © 2026 Taina Malave, plus links to GitHub, LinkedIn, Home and RSS.
- **Starfield:** a subtle dotted star background behind the hero areas that fades out toward the bottom.
- **Motion:** the sparkles and chips around the avatar float gently, and cards lift 4px on hover. All motion turns off under `prefers-reduced-motion`.

## Page notes

### Home (`home.html`)
1. **Hero:** "Hi, my name is" in mono accent, then TAINA / outlined MALAVE, then "…and sometimes I **build my ideas**", then the intro line, then two buttons ("View my work" and "Read the blog"), then GitHub, LinkedIn and Email icon buttons. On the right is the avatar with a soft glow, a dashed orbit ring and floating sparkles. There are also two small chips: `</>` and `~$ go-live --ready`.
2. **01. About me:** four paragraphs on the left. On the right, an **At a glance** card with a "Now playing" section (World of Warcraft; Retail Main: Balance Druid; Forever Main: Beast Mastery Hunter) and a "Currently into" list with icons (reading books, speciality coffee, photography, video games).
3. **02. Experience:** three roles, each with a date column, a title, bullets with accent bullet markers and tags. Below them is a "View full résumé" link.
4. **03. Things I've built:** two project cards. **Gold Goblin** links to its live site and repo. **nab** shows the app icon centered on a soft purple glow and links to its repo. The image areas use a 17:10 aspect ratio.
5. **04. What's next?:** a centered contact block with "Got an idea? Let's **build it.**" and two buttons: "Say hello" and "Download résumé".

### Blog (`blog.html`)
- A `~/blog` label, then FIELD / outlined NOTES, then the intro line.
- Text-button tag filters (All, Implementation, Side projects, Homelab) and an underlined search field.
- Posts grouped by year. Each year has a heading, a thin line and a count ("3 notes"). Each row shows just the **date** and the **title**. On hover the title turns accent and an arrow slides in. Rows don't show tags.
- An empty state for when filters match nothing.

### Post (`post.html`)
- A "cd ../blog" back link, tags, the title, then a meta row (avatar, name, date, read time).
- A 16:9 cover image, then the article body: 18px with a 1.8 line height, h2s with an accent `#` prefix, and a code block with a filename bar and a Copy button.
- Previous and next post cards at the bottom, under a thin divider. There's no author bio box.

## Still to fill in

- Real URLs for GitHub, LinkedIn, email (the "Say hello" button), the Résumé PDF and the RSS feed. They're `href="#"` for now.
- The blog posts, dates and read times are **sample content**. The real posts should come from my own content (Markdown files, for example).
- The post cover image and the previous/next post titles are placeholders.

## Suggested first prompt for Claude Code

> Build my personal portfolio + blog from the design in this folder. Read README.md first, then match `pages/home.html`, `pages/blog.html` and `pages/post.html` as closely as possible, using the assets in `assets/`. Blog posts should come from Markdown files so I can add new ones easily. Make it responsive, accessible and deployable as a static site. Ask me before choosing a framework or hosting.
