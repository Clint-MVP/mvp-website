# MVP Property Services — website v1

Static v1 site for **MVP Property Services Pty Ltd**. One page: Home, Services, Areas, Contact.

Plain trades voice. Green + dark look carried from the May 2026 draft. Public number: **1300 24 36 24**. Quote form is mailto to `admin@mvppropertyservices.com.au` — no backend.

`draft-index.html` is the May 2026 source, kept for reference. It is not the published page.

## Logo swap

The live mark is the older green Mi logo.

1. Replace **`public/logo-mi.jpg`** with the new file.
2. Keep the same filename.
3. Header, hero, footer, favicon, and the CSS `--logo` token all point at that one file.

Do not drop in `mvp-logo-2026.png` or a paint-brush wordmark unless brand lock says so.

CSS token (optional, for a later background-image use):

```css
:root { --logo: url("public/logo-mi.jpg"); }
```

## Local preview

Open `index.html` in a browser, or from this folder:

```bash
python3 -m http.server 4173
```

Then visit `http://localhost:4173`.

## Vercel (static)

Publish this folder as the GitHub repo root (or set Vercel Root Directory to this folder).

| Setting | Value |
|---|---|
| Framework Preset | Other |
| Build Command | leave empty |
| Output Directory | `.` (site root) |
| Install Command | leave empty |
| Node version | not required |

No `package.json`. Vercel will serve `index.html` from the root. `public/logo-mi.jpg` is a normal file path, not a Vercel `/public` rewrite.

## What this v1 does not include

Blog, careers, about-the-founders, price list, licensed plumbing or electrical, insurance-work claims, suburb SEO dump, map pin / shopfront address.
