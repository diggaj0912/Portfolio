# Diggaj Sharma: Portfolio

A cinematic, single-page personal site built with **React 18, Vite 5, TypeScript, Tailwind CSS 3, Framer Motion and Lenis**.

All content lives in **one file**: [`src/config/profile.ts`](src/config/profile.ts).
What's verified and what still needs you is listed in [`CONTENT_INVENTORY.md`](CONTENT_INVENTORY.md).

---

## Run locally

Requires Node 18+ (tested on Node 24).

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build → dist/
npm run preview    # serve dist/ at http://localhost:4173
```

## Update your content

Open `src/config/profile.ts`. Every section reads from it:

| To change… | Edit |
|---|---|
| Name, headline, hero copy | `hero`, `roles`, `headline` |
| Social links, email, résumé | `socials`, `email`, `resumeUrl` |
| Jobs | `experience[]` |
| Skills | `skills[]` |
| Projects | `projects[]` (`hidden: true` hides one; `featured: true` makes it a large card) |
| Wins / mentoring / judging / events | `achievements` |
| Community roles | `community[]` |
| Event photos, ecosystems | `gallery[]`, `ecosystems[]` |
| Education, certifications | `education[]`, `certifications[]` |
| SEO description | `seo`, plus the meta tags in `index.html` |

**Rules the components follow:** empty strings and empty arrays are never rendered. If a URL is blank, the button doesn't appear, so the site never shows a placeholder or dead link.

### Feature checklist on projects
`features: [{ label, done }]`. Items with `done: false` render as **"in development"** with an amber marker.

### Contact form
Without configuration, the form opens the visitor's email app with the message pre-filled, so it works with no backend.
To receive messages directly, create a free form at [Formspree](https://formspree.io) and paste its endpoint into `contactFormEndpoint`.

## Images

Source photos live in `assets/source/`. Optimized versions are generated into `public/images/`:

```bash
npm run images
```

This produces the following, all from `scripts/optimize-images.mjs`:
- Hero portrait in AVIF + WebP at 640 / 1080 / 1600 / 2200 px, with a blurred inline placeholder.
- A head-and-shoulders crop for the About section.
- Event photos at 800 / 1600 px.
- The **Open Graph card** `public/og-image.jpg` (1200×630, the LinkedIn preview).
- The app icons.

- **Change the hero photo:** replace `assets/source/portrait.jpg`, adjust `HERO_CROP` in the script, and run `npm run images`.
- **Add event photos:** drop `my-event.jpg` into `assets/source/`, add `'my-event'` to `EVENT_IMAGES`, run the script, then add `{ src: '/images/my-event', alt, caption, date }` to `gallery` in the profile.
- **Add a project screenshot:** put a WebP in `public/images/` and set `image: '/images/name.webp'` on the project.

## Deploy

### Vercel (recommended)
1. Push this folder to a GitHub repo.
2. In Vercel, choose **Add New → Project** and import the repo. Settings are picked up from `vercel.json`.
3. Under **Environment Variables**, add `VITE_SITE_URL = https://your-domain` (no trailing slash).
4. Deploy. Then check the preview with LinkedIn's [Post Inspector](https://www.linkedin.com/post-inspector/).

### Netlify
Build command `npm run build`, publish directory `dist`, and the same `VITE_SITE_URL` env var.

> **Why `VITE_SITE_URL` matters:** LinkedIn, X and WhatsApp need an *absolute* image URL for the preview card. It's also used for the canonical URL, `sitemap.xml` and `robots.txt`. The build prints a warning while it's still the placeholder.

## Under the hood

- **Performance:** below-the-fold sections are code-split. The hero image is preloaded with `fetchpriority="high"` and served as AVIF/WebP with responsive `srcset`. Other images are lazy-loaded. Fonts are self-hosted (no third-party requests). The initial JS is about 105 KB gzipped.
- **Accessibility:**
  - semantic landmarks and a skip link
  - visible focus rings and labelled icon buttons
  - `aria-current` on the active nav item
  - screen-reader text for split-text headlines
  - full `prefers-reduced-motion` support (disables the loader, smooth scroll, cursor and animations)
- **SEO:** title and description, Open Graph and Twitter cards, `Person` JSON-LD, canonical URL, a generated sitemap and robots.txt, and a `<noscript>` fallback.
- **Interactions:**
  - intro loader (once per session)
  - Lenis smooth scroll on desktop
  - scroll progress bar and active-section nav pill
  - word-reveal headlines and a scroll-lit manifesto
  - magnetic CTAs, pointer spotlight cards, 3D tilt on featured projects
  - animated counters and a timeline that fills as you scroll
  - parallax hero and a desktop-only cursor halo

## Project structure

```
src/
  config/profile.ts     ← all content
  sections/             ← one file per page section
  components/           ← Reveal, Magnetic, Counter, SpotlightCard, Nav, Loader, Cursor…
  hooks/                ← media queries, active-section tracking
  lib/                  ← smooth-scroll helper, generated hero placeholder
scripts/optimize-images.mjs
assets/source/          ← original photos (not served)
public/                 ← served as-is: images, og-image, resume, icons
```
