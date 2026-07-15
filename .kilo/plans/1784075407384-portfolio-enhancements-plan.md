# Portfolio Enhancement Plan — Services, Blog, Working Contact Form, SEO & A11y

## Goal
Enhance the existing static portfolio (vanilla HTML/CSS/JS, no framework or build step) with:
1. A **Services** section
2. A **Blog/Articles** section
3. A **working contact form** via Formspree
4. **SEO** improvements
5. **Accessibility** improvements

Target hosting: **Netlify/Vercel** (static). Keep the site framework-free and buildless.

## Current State (verified)
Files in workspace: `index.html`, `styles.css`, `script.js`.
- Sections: Hero (`#home`), About (`#about`), Projects (`#projects`), Contact (`#contact`), Footer.
- Existing JS features: theme toggle (localStorage), mobile hamburger menu, navbar scroll shadow, typing effect, `projects` data array + render + category filters, `IntersectionObserver` scroll reveal (`.reveal`/`.visible`), animated stat counters, contact form client-side validation (no delivery).
- CSS uses CSS variables, `.reveal` animation, card styles, responsive breakpoints at 800px/500px, dark theme via `[data-theme="dark"]`.
- Contact form (`#contactForm`) currently only validates and shows a fake success message.

## Constraints & Decisions
- No backend, no framework, no bundler — plain files served statically.
- Contact delivery via **Formspree** (`fetch` POST to a form endpoint; form ID is a placeholder to fill in).
- New sections use placeholder content the user edits later.
- Follow existing code patterns: data arrays rendered by JS (like `projects`), `.reveal` for scroll animation, existing `.btn`/card/section styles.

## Implementation Tasks (ordered)

### 1. Services section
- [ ] In `index.html`, add nav link `Services` (`#services`) in `#navLinks` (place after About).
- [ ] Add `<section class="section" id="services">` with `.section-head` (eyebrow numbering: renumber eyebrows so About=01, Services=02, Projects=03, Blog=04, Contact=05) and a services grid.
- [ ] Add 3–6 service cards (icon/emoji, title, description). Use static HTML or a small JS data array + render (prefer static HTML for simplicity unless dynamic filtering is wanted).
- [ ] In `styles.css`, add `.services-grid` (reuse `repeat(auto-fill, minmax(...))` pattern) and `.service-card` styles consistent with `.project-card`/`.stat`.
- [ ] Add `.reveal` class to animated elements.

### 2. Blog/Articles section
- [ ] In `index.html`, add nav link `Blog` (`#blog`) and a `<section class="section" id="blog">`.
- [ ] In `script.js`, add an `articles` data array (title, excerpt, date, tag, url, color) mirroring the `projects` pattern, and a `renderArticles()` function injecting cards into a `#blogGrid` container.
- [ ] Each article card links out (`target="_blank" rel="noopener noreferrer"`).
- [ ] In `styles.css`, add `.blog-grid` / `.article-card` styles (reuse card conventions).
- [ ] Apply `.reveal` for scroll-in animation (note: JS-injected cards should get `reveal visible` like existing projects, OR be observed after injection — match existing project behavior which adds `reveal visible` directly).

### 3. Working contact form (Formspree)
- [ ] Set `<form action="https://formspree.io/f/PLACEHOLDER_ID" method="POST">` on `#contactForm` (document where to get the ID).
- [ ] In `script.js`, keep existing validation; on valid submit, `e.preventDefault()` then `fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })`.
- [ ] On success: show existing success message, reset form. On failure/network error: show an error message (add an error element / reuse `#formSuccess` styling with an error variant).
- [ ] Add loading state on the submit button (disable + "Sending…") during the request.
- [ ] Ensure `name`, `email`, `message` inputs have `name` attributes (they do) so Formspree receives fields.

### 4. SEO
- [ ] In `index.html` `<head>`: add `<meta name="description">`, `<meta name="author">`, `<meta name="keywords">` (optional).
- [ ] Add Open Graph tags: `og:title`, `og:description`, `og:type`, `og:url`, `og:image`.
- [ ] Add Twitter Card tags: `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`.
- [ ] Add `<link rel="canonical" href="PLACEHOLDER_DEPLOY_URL">`.
- [ ] Add a favicon (`<link rel="icon">`) — provide/generate a simple icon.
- [ ] Create `robots.txt` (allow all, reference sitemap).
- [ ] Create `sitemap.xml` listing the single page (with placeholder deploy URL).
- [ ] Provide/placeholder a social share image (`og:image`, ~1200x630) hosted at deploy URL.

### 5. Accessibility
- [ ] Add a skip-to-content link (`<a class="skip-link" href="#home">Skip to content</a>`) as first body element + styles (visible on focus).
- [ ] Verify heading order is logical with new sections (single `h1` in hero; sections use `h2`; cards use `h3`).
- [ ] Add `aria` attributes: `aria-expanded` on hamburger (toggled in JS), `aria-current` handling optional, `role`/labels on nav.
- [ ] Add `aria-live="polite"` to form error containers and success/error message so screen readers announce them.
- [ ] Add visible `:focus-visible` outline styles for links, buttons, inputs, filter/theme/hamburger controls.
- [ ] Ensure all interactive elements are keyboard reachable; test tab order including mobile menu.
- [ ] Add `@media (prefers-reduced-motion: reduce)` to disable/reduce blob morph, typing cursor motion, reveal transforms, and counter animation (JS: skip animation if reduced motion preferred).
- [ ] Check color contrast for `--text-soft` on backgrounds in both themes; adjust variables if below WCAG AA.
- [ ] Ensure the avatar/blob has appropriate `aria-hidden` if decorative.

## Affected / New Files
- `index.html` — new nav links, Services + Blog sections, form `action`, head meta/OG/Twitter/canonical/favicon, skip link, aria attributes.
- `styles.css` — services/blog/article card styles, skip-link, focus-visible, reduced-motion, contrast tweaks, form error/loading states.
- `script.js` — `articles` array + `renderArticles()`, Formspree `fetch` submit with loading/success/error, `aria-expanded` toggle, reduced-motion guards.
- New: `robots.txt`, `sitemap.xml`, favicon asset, social `og:image` asset.

## Validation
- [ ] Open `index.html` in a browser; confirm Services and Blog render and are reachable from nav (desktop + mobile menu).
- [ ] Submit the contact form against a real Formspree endpoint: verify success path, then simulate failure (offline) and verify error state; confirm validation still blocks invalid input.
- [ ] Run Lighthouse; target high SEO and Accessibility scores. Fix flagged issues.
- [ ] Keyboard-only pass: skip link works, all controls focusable with visible focus, mobile menu operable, form errors announced.
- [ ] Verify OG/Twitter tags with a preview validator once deployed.
- [ ] Confirm `prefers-reduced-motion` disables heavy animations.

## Placeholders to Fill Before/After Implementation
- Formspree form ID (`PLACEHOLDER_ID`).
- Final Netlify/Vercel deploy URL (canonical, OG `og:url`, sitemap, robots).
- Real Services copy and Blog article entries (+ external URLs).
- Social share image and favicon assets.

## Notes for Implementer
- This is a static, buildless site — do not introduce a framework or bundler.
- Reuse existing CSS variables and component classes for visual consistency.
- Match the existing JS style (single `DOMContentLoaded` handler, data-array render pattern).
- Requires source-file edits — implement with an implementation-capable agent.
