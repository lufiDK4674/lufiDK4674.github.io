# Design system

Updated 15 December 2026 to describe the implemented site. It replaces the earlier "Signal Studio" description (graphite and mint, one typeface), which no longer matches the code. The source of truth for visual tokens is `src/styles/redesign.css`.

## Purpose and content

Make Divyanshu's AI engineering work inspectable for recruitment. Professional facts, project content, phase definitions, evidence counts and metadata live in `src/data/professional.json`, typed by `professional.ts` and checked by `npm run check:content`.

Positioning: AI Engineer, focused on LLM applications, retrieval/RAG and agentic workflows. The same wording is used in the site headline, SEO titles, `llms.txt` and the resume.

Content rules:

- Content Intelligence Engine (CIE) is Document Intelligence; the vulnerability platform is Agentic AI. Sole-developer ownership of CIE appears only in the CIE case study's "My ownership" box, not in overview copy (enforced by `scripts/validate-content.mjs`).
- Both client projects are described as completed and handed over to the client; Autofix was a beta feature.
- Architecture, implementation, scoped integration verification and full platform acceptance are distinct. The receipt fragmentation defect is diagnosed, not claimed fixed. The 7/7 checks are an invoice-fixture result, not product-wide reliability. The 40% to 76% result is a single-judge (Codex) result on about 100 queries.
- Do not equate provenance or the Shared Knowledge Pool with a delivered Knowledge Graph.
- Location is Hyderabad, India. Availability reads: Hyderabad, Kolkata, Bhubaneswar or remote.
- Do not mention reasons for leaving roles. Dates and overlaps are stated factually.

## Visual system

Two themes, switched by `data-theme` on `<html>`. The initial theme comes from `localStorage` (`portfolio-theme`), then `prefers-color-scheme`, with a no-flash inline script in `index.html`.

| Token | Light (default fallback) | Dark |
|---|---|---|
| Page | `#f4f1e9` | `#141b1f` |
| Surface | `#fffefa` | `#202a30` |
| Soft surface | `#e9e6de` | `#2b3940` |
| Text | `#182329` | `#f1f3ee` |
| Muted text | `#4c5b60` | `#bdc8ca` |
| Lines | `#c7c7bf` | `#48585f` |
| Accent (actions, links, focus) | `#294ed5` | `#a9baff` |
| Selected | `#e5eafd` | `#303f59` |

The shadcn HSL variables (`--primary`, `--ring` and so on) are kept in step with these values. A coral dot (`#dc684e`) marks availability and over-budget spans, and the green/amber/coral highlights inside the retrieval diagram always come with a text label.

Typography, all served locally as WOFF2 from `public/fonts`:

- **Space Grotesk** for headings (700, tight tracking).
- **IBM Plex Sans** for body text (16 to 19px).
- **IBM Plex Mono** only for small structural labels: eyebrows, tags, dates, proof-point labels, step numbers. Never for body copy.
- Two exceptions to a single scale: the home hero availability line and project-card labels use the 11 to 12px mono label style.

Layout: shared width up to 1280px, 5vw desktop gutters, 20px phone gutters. Sections are separated by hairline rules and generous spacing rather than boxes. Raised surfaces are reserved for functional groups (project cards, the system panel, case-study brief, form fields). Small radius (3 to 8px), flat fills, no gradients, glows, glass, particles or decorative animation.

## Composition

- **Home:** eyebrow, name (H1), a one-sentence positioning line (H2), a one-sentence summary of recent work, actions (projects, resume) and the availability line. Portrait at the right on desktop and top-right on phones. Below: the retrieval "system trace" panel with the 40% to 76% result, three featured projects, "How I work" capability columns, the four-step engineering loop, experience, and a short About section.
- **Projects:** three featured case studies (CIE, vulnerability platform, VidyaVaani), then "More projects" with category filters, search and a list. Entries without a public repository or demo say so. Weak or unverifiable prototypes were removed on purpose.
- **Case studies:** back link, eyebrow, H1, proposition, technologies and a brief (problem, ownership, delivery). Long titles are split at " — ": the first part is the large H1, the rest is a smaller subtitle inside the same H1. CIE adds proof points, diagnosis, system path, changes and validation, plus the architecture explorer.
- **Experience:** chronology; earlier internships separate; overlapping freelance and full-time work is explicit and never summed.
- **Capabilities:** evidence-linked groups, no percentage bars.
- **About, Contact, Services:** About has the portrait, education and recognition. Contact has direct email next to an accessible form. Services is a secondary footer destination.

## Interaction and accessibility

Use the existing shadcn Button, Sheet, Tabs, Accordion, Input, Textarea and Label components, themed by the shared tokens. Do not add a dependency for an equivalent primitive.

The CIE architecture has six named phase groups derived from the supplied 24-stage specification (two columns at 900px and below, three on larger screens). Selection highlights the region and updates inputs, outputs and verification in a live region. Native Tab/Space plus arrow/Home/End work. All phase definitions and stage names are also in the Accordion. No stage is marked complete merely because it exists in the design.

Diagnostic illustrations are labelled reconstructed or illustrative. They are not product screenshots, raw customer documents or invented benchmarks.

Keep semantic `main`, exactly one H1 per route, logical heading levels, associated form labels, the skip link, accessible names that include visible labels, and visible focus. The mobile Sheet removes closed links from the focus order, traps focus while open, handles Escape and restores focus. Navigation closes the Sheet and focuses `main`. The theme toggle has a state-dependent label.

Reduced motion disables transitions and animations while preserving content. Do not add scroll hijacking, particles, fake terminals, orbit decorations, vanity counters, glows or animated titles.

Measured on 15 December 2026 (local production preview, Lighthouse mobile): accessibility, best practices and SEO 100. No horizontal overflow at 360, 390, 768 and 1440px on all routes. These are lab results, not field data.

## Assets, routes and delivery

`Portrait` shares 160/360/720px WebP variants with explicit dimensions and responsive sizes. The original JPEG is retained unchanged. The social preview PNG is generated from the same portrait and professional data with `node scripts/generate-portfolio-assets.mjs`.

HashRouter and existing URLs are retained, including `/projects/document-intelligence` for CIE. Case-study tab titles and descriptions come from `seo` entries, or from the project data when no entry exists (`PageMeta.tsx`). Reading positions are captured before route replacement and keyed by path plus history entry.

The approved resume (`public/resumes/Divyanshu-Kumar-AI-Engineer.pdf`) is a separately approved artifact and must not be regenerated automatically. Alternate resume PDFs are kept locally and ignored by Git. Provider keys stay on the Worker; the client receives only the contact endpoint. A build or a screenshot does not imply deployment.

## Source maintenance

Layout, profile and project components live in their subdirectories; only used primitives remain in `ui`. Styles are split by responsibility and imported in cascade order through `src/styles/index.css`. Note that `redesign.css` overrides earlier files and contains a broad `main p:not(...)` font-size rule: when a paragraph needs its own size, add it to that `:not()` list. Strict type checking and `npm run check` protect the verified content and route behavior.
