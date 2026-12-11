# Poornima College of Engineering — Website

Public website for PCE, built with **Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4**.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (all pages prerender as static HTML)
npm run lint
```

## Project structure

```
src/
├─ app/                     Routes only — pages compose sections and pass content in
│  ├─ page.tsx              Home
│  ├─ about/ academics/ admissions/ contact/
│  ├─ academics/[slug]/     One static page per programme (generateStaticParams)
│  └─ api/contact/route.ts  Enquiry endpoint (validated with zod)
├─ components/
│  ├─ ui/                   Component library: generic, content-agnostic primitives
│  ├─ layout/               Site chrome: Header, TopBar, nav, Footer, PageHero, FloatingActions
│  └─ sections/             Page sections built from ui/ and driven by props
├─ content/                 All copy and data (typed). Edit text here, not in components
├─ config/site.ts           Name, contact details, socials, logo paths
├─ lib/                     cn(), placeholder images, validation schemas
└─ types/content.ts         Content models shared by content/ and components
```

### Layers and the rules they follow

| Layer | Knows about | Never does |
| --- | --- | --- |
| `ui/` | props only | import from `content/` or `config/` (except `Logo`) |
| `sections/` | `ui/`, types | hard-code copy; it all comes from props |
| `layout/` | `ui/`, `content/navigation`, `config/site` | contain page-specific markup |
| `app/` | everything | define new UI; it only composes |

### Before you add a component

1. Look in `components/ui/index.ts` and `components/sections/index.ts` first.
2. If something is close, add a **prop or variant** to it. That is how these grew:
   - `Button`: `variant` (primary / secondary / outline / light / outlineLight / link), `size`, `href` (renders a link)
   - `FeatureCard`: `layout="stacked" | "row"` covers features, values, eligibility and the quick-task links
   - `TestimonialCard`: `tone="dark" | "light"` covers student testimonials and leadership messages
   - `Carousel`: one scroll-snap carousel for both the hero (full width) and the testimonial row (3 per view), with a pause button whenever it autoplays
   - `SplitSection`: text beside an image (college intro, graduate-attributes wheel); stats, badge and extra content are optional
   - `FeatureGrid`, `MediaGrid`: one section each, reused across Home, About, Academics and Admissions
3. Create a new component only for a genuinely new UI pattern, and export it from the folder's `index.ts`.

### Design tokens

Colours, fonts, shadows and animations live in the `@theme` block of `src/app/globals.css`.
The palette is sampled from the PCE emblem: indigo `primary` #3E4095, red `accent` #D3222A
(the logo's #ED3237 is `brand-red`, decorative only), and the globe's yellow `highlight` #FFF212,
reserved for "you are here" (active nav item, focus on dark backgrounds). Headings use Source Serif 4
(echoing the serif wordmark), body text Public Sans. Use the token classes, never raw hex values.

Visual rules:
- The homepage hero has a controlled height (460–600px, about two-thirds of the screen) so the
  next section is always in view. Photos cross-fade behind the headline, which sits on a soft fade.
  Hero photos live in `public/images/hero/` as 1920×1080 masters; give each slide a `focus`
  (object-position) in `content/home.ts` so the buildings, not the sky, stay in frame.
- Content is held to a 1280px column (`Container`): wide enough to feel full, narrow enough to read.
- Page banners put the title on solid indigo next to the photo, never on top of it.
- Cards are flat with a hairline border; only clickable cards react to hover.
- Sentence case everywhere; no all-caps labels, no one-word colour accents in headings.
- Arrows only on links that go to another page inside a card.

### Wayfinding

Every inner page starts with `PageHero`, which renders the sticky `PageBar`: breadcrumb on the
left and "On this page" section links on the right (they highlight as you scroll). Pass the page's
sections to `PageHero` and give each section the matching `id`. The main nav marks the current
section (`isNavItemActive` in `lib/navigation.ts`). Sticky heights are published as `--header-h`
and `--pagebar-h` (`ReportHeight`) so anchors never land under the bars.

### Icons

Content refers to icons **by name** (`icon: "graduation"`), resolved by `components/ui/Icon.tsx`.
That keeps content plain JSON-like data, so it can be passed to client components or come from a
database later. To use a new lucide icon, add it to the registry.

### Site search

`SearchBox` (ui) searches a local index built from the content files in `content/search.ts`;
programmes are added automatically. To make a page or section findable, add an entry there with
`keywords` for words people might type ("fees", "hostel", "jee"). Press `/` anywhere to focus search.
For a much larger site, swap the index for a hosted search (Pagefind, Algolia or a MongoDB text index).

## Before launch (TODO)

- [ ] Replace the remaining PIET images (programme and facility photos) in `lib/images.ts` with PCE photos in `public/images/`
- [ ] Check the phone number, emails and social URLs in `config/site.ts`
- [ ] Replace placeholder stats, recruiters, testimonials and leadership names in `content/home.ts` and `content/about.ts`
- [ ] Connect `api/contact` to storage (MongoDB) or email. It currently validates and logs only
- [ ] Remove the PIET host from `images.remotePatterns` in `next.config.ts` once no remote image is left
