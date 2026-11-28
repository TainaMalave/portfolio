<div align="center">

<img src="Cosmic%20T%20Orbit%20Logo.png" alt="Cosmic T Orbit logo: a lowercase t circled by an orbit ring with sparkles" width="120">

<h1>tainamalave.dev</h1>

My little corner of the internet.<br>
<sub>Built with Hugo and hosted on GitHub Pages.</sub>

<br>

<a href="https://gohugo.io"><img src="https://img.shields.io/badge/Hugo-b69cff?style=flat-square" alt="Hugo"></a>
<a href="https://pages.github.com"><img src="https://img.shields.io/badge/GitHub%20Pages-8fe6da?style=flat-square" alt="GitHub Pages"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/MIT%20License-a6e3a1?style=flat-square" alt="MIT License"></a>

<a href="https://tainamalave.dev">Explore the website ↗</a>

<br><br>

<img src="portfolio-hero.png" alt="The tainamalave.dev homepage in a browser window: the headline TAINA MALAVE, the tagline …and sometimes I build my ideas, and an illustrated avatar" width="100%">

</div>

## 🚀 Installation & Setup

### 1. Install the requirements

- **[Hugo](https://gohugo.io/installation/) v0.158.0 or newer** (the standard edition is enough; tested with v0.170.1)
- **[Git](https://git-scm.com/downloads)**

```sh
# Windows
winget install Hugo.Hugo.Extended

# macOS
brew install hugo

# Linux: see https://gohugo.io/installation/linux/
```

Check that it worked:

```sh
hugo version
```

### 2. Get the code

```sh
git clone https://github.com/TainaMalave/portfolio.git my-site
cd my-site
```

To start your own history and push to your own repository:

```sh
rm -rf .git
git init
```

### 3. Start the development server

```sh
hugo server -D
```

Open **http://localhost:1313**. The page reloads every time you save a file. `-D` also shows draft posts.

### 4. Make it yours

The site ships with my content. Replace it with yours:

| What | Where |
|---|---|
| Site URL, title, your name, email, GitHub, LinkedIn, résumé path | `hugo.toml` (`baseURL`, `title` and `[params]`) |
| Hero name, tagline and intro line | `layouts/home.html` |
| "About me" text | `content/_index.md` |
| Experience | `data/experience.yaml` |
| Projects | `data/projects.yaml` (images go in `assets/images/`) |
| "At a glance" card | `data/glance.yaml` |
| Avatar | `assets/images/avatar.webp` (circle, transparent background) and `assets/images/avatar-original.png` (square, used for social previews and icons) |
| Résumé PDF | `static/resume/` |
| Custom domain | `static/CNAME` (put your domain in it, or delete it if you don't use one) |
| 404 page wording | `layouts/404.html` |
| Sample blog posts | `content/blog/` (delete the sample folders) |

### 5. Write a blog post

```sh
hugo new content blog/my-first-post/index.md
```

Fill in the front matter (`title`, `date`, `category`, `tags`, `description`), write in Markdown below it, and set `draft: false` when it's ready to publish. Each post's `category` becomes a filter button on the blog page.

## 🏗️ Building and Running for Production

### Generate the production build

```sh
hugo --gc --minify
```

This builds the complete static site into the `public/` folder, with minified HTML, CSS and JS, and without draft or future-dated posts. Upload the contents of `public/` to any static host.

### Preview it as it will appear once deployed

```sh
hugo server --environment production
```

Open **http://localhost:1313**. This serves the site with production settings, so drafts are hidden, exactly as visitors will see it.

> **Deploying to GitHub Pages:** the included workflow (`.github/workflows/hugo.yml`) builds and deploys the site on every push to `main`. In your repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**.

## 🎨 Color Reference

All colors are CSS variables in `:root` at the top of `assets/css/main.css`. Change them there to restyle the whole site.

| Variable | Hex | Used for |
|---|---|---|
| `--bg` | `#0c0a18` | Page background |
| `--surface` | `#13112a` | Cards |
| `--surface-2` | `#0f0d22` | Image areas |
| `--surface-code` | `#100e22` | Code blocks and the 404 terminal |
| `--chip-bg` | `#15122a` | Floating chips around the avatar |
| `--border` | `#2a2547` | Card borders |
| `--border-strong` | `#2f2950` | Avatar ring, search underline, Copy button |
| `--border-subtle` | `#221d3d` | Dividers, nav and footer borders |
| `--border-faint` | `#1b1733` | Blog list rows, inline code background |
| `--border-hover` | `#4a3f7a` | Card border on hover |
| `--heading` | `#f4f1ff` | Headings |
| `--text` | `#ece9f7` | Body text |
| `--prose` | `#cfcae6` | Blog post text |
| `--nav` | `#c9c4e3` | Navigation links |
| `--muted` | `#b3aed0` | Paragraphs |
| `--soft` | `#a39fbf` | Secondary text, filter buttons |
| `--dim` | `#8f8aae` | Dates, labels, meta info |
| `--lilac` | `#e4dbff` | Hero tagline, inline code text |
| `--accent` | `#b69cff` | Links, buttons, outlined headings, tags |
| `--pink` | `#ff9ccf` | Sparkles, error text |
| `--yellow` | `#ffe08a` | Sparkles, numbers in code |
| `--teal` | `#8fe6da` | Sparkles, strings in code, terminal prompt |

The accent is also used at 10% and 14% opacity (`--accent-10`, `--accent-14`) for tag and active-link backgrounds.
