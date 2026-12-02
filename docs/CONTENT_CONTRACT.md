# Content contract (data files consumed by page templates)

All content lives in `src/data/`. Files are plain ES modules (`export default {...}`), JavaScript only.

## Inline formatting allowed in any text string
- Internal link: `[anchor text](/services/terrace-waterproofing/)` — always absolute path with trailing slash.
- Bold: `**text**`
Nothing else (no HTML, no headings inside strings).

## Site-wide URLs (use only these for internal links)
Services (`/services/<slug>/`):
terrace-waterproofing, roof-waterproofing, bathroom-waterproofing, basement-waterproofing,
water-tank-waterproofing, pu-injection-grouting, epoxy-flooring, thermal-insulation,
crack-filling, expansion-joint-treatment, anti-corrosive-treatment, concrete-spalling-repair

Locations (`/locations/<slug>/`): coimbatore, pollachi, udumalpet, tiruppur

Blog (`/blog/<slug>/`):
terrace-leakage-causes-coimbatore, how-to-identify-bathroom-leakage,
how-pu-injection-grouting-stops-leakage, waterproofing-methods-residential-buildings,
why-exterior-walls-develop-damp-patches, epoxy-flooring-benefits-industrial-buildings,
prepare-terrace-before-monsoon, waterproofing-cost-factors-residential

Other: `/contact/`, `/about/`, `/services/`, `/locations/`, `/blog/`

## Service file: `src/data/services/<slug>.js`
```js
const service = {
  slug: 'roof-waterproofing',
  name: 'Roof Waterproofing',            // full service name
  shortName: 'Roof',                     // for compact nav
  icon: 'roof',                          // one of: terrace roof bathroom basement tank injection epoxy thermal crack joint shield spalling
  keyword: 'roof waterproofing Coimbatore', // primary keyword (for docs only)
  metaTitle: '...',                      // 50–60 chars, unique, includes primary keyword; brand suffix is added automatically – do NOT add it
  metaDescription: '...',                // 140–158 chars, unique, includes a call to action
  h1: '...',                             // the only H1, natural phrasing, includes keyword
  tagline: '...',                        // 1–2 sentence hero sub-heading
  summary: '...',                        // ~25 words, used on service cards
  image: null,                           // leave null – assigned by the lead developer
  intro: ['para', 'para'],               // 2–3 paragraphs
  problems: { heading: '...', items: [{ title, text }] },   // 4–6 symptoms/problems the owner sees
  causes:   { heading: '...', items: [{ title, text }] },   // 4–6 root causes
  methods:  { heading: '...', intro: '...', items: [{ title, text }] }, // 3–6 treatment systems
  process: [{ title, text }],            // 4–6 application steps specific to THIS service
  benefits: [{ title, text }],           // 4–6
  propertyTypes: [{ title, text }],      // 3–5 suitable property types
  extra: null | { heading: '...', paragraphs: ['...'] },  // optional special topic
  faqs: [{ q, a }],                      // 5–6, specific to this service
  related: ['slug', 'slug', 'slug'],     // 3 related service slugs
  relatedPosts: ['blog-slug'],           // 0–2 blog slugs
};
export default service;
```

## Location file: `src/data/locations/<slug>.js`
```js
const location = {
  slug: 'pollachi',
  city: 'Pollachi',
  district: 'Coimbatore',
  metaTitle, metaDescription, h1, tagline,
  intro: ['para', 'para', 'para'],
  considerations: { heading, intro, items: [{ title, text }] }, // local building/climate factors (accurate, non-exaggerated)
  services: [{ slug, note }],          // 5–7 most relevant services with a location-specific 1–2 sentence note
  areas: { heading, text, list: ['locality', ...] },  // localities served
  faqs: [{ q, a }],                    // 4–6, specific to the location
  nearby: ['slug'],                    // other location slugs
};
export default location;
```

## Blog post file: `src/data/posts/<slug>.js`
```js
const post = {
  slug, title,                // title = H1
  metaTitle, metaDescription, // same rules as services (no brand suffix)
  excerpt: '...',             // ~30 words, for cards
  intent: 'informational',    // search intent (docs only)
  category: 'Terrace & Roof', // one of: 'Terrace & Roof', 'Bathroom & Interiors', 'Repair Techniques', 'Industrial', 'Planning & Cost', 'Walls & Damp'
  datePublished: '2026-11-19',
  dateModified: '2026-11-19',
  readingMinutes: 7,
  relatedServices: ['slug', 'slug'],
  cta: { service: 'slug', heading: '...', text: '...' },
  body: [
    { type: 'p', text: '...' },
    { type: 'h2', text: '...' },
    { type: 'h3', text: '...' },
    { type: 'ul', items: ['...'] },
    { type: 'ol', items: ['...'] },
    { type: 'callout', text: '...' },
  ],
};
export default post;
```

## Editorial rules (mandatory)
- Natural professional Indian-English. No keyword stuffing; the primary keyword appears in the H1, meta title, first paragraph and ~1–2 more times naturally.
- NEVER invent: prices, statistics, years of experience, number of projects, warranties/guarantee periods, certifications, awards, client names, testimonials, material brand names, response times ("same day", "within 2 hours"), or ratings.
- Generic material/system types are fine (acrylic elastomeric coating, PU coating, cementitious, crystalline, bituminous/APP membrane, epoxy, PU foam injection, polysulphide sealant, etc.).
- The company's own facts: Coimbatore Waterproofing Experts, operating since 2021, office in Pollachi, serves Coimbatore district, Pollachi, Udumalpet, Tiruppur, Anaimalai, Kinathukadavu. Phone/WhatsApp +91 84894 68823. Do not put the phone number inside content strings (templates render CTAs).
- Be honest about limits (e.g. "a site inspection is needed to confirm the cause"; "no coating fixes a structural defect").
- Climate facts must be accurate and modest: Coimbatore region gets rain from both the south-west monsoon (Jun–Sep) and the north-east monsoon (Oct–Dec, typically the wetter season for Coimbatore city); hot dry summers (Mar–May) cause thermal expansion/contraction of roof slabs; Pollachi/Anaimalai near the Western Ghats receive comparatively more south-west monsoon rain; Udumalpet lies more in the rain shadow; Tiruppur is hot and semi-arid with many textile, knitting, dyeing and processing units.
- No duplicate paragraphs across files. Each page must read as written specifically for that topic/place.
