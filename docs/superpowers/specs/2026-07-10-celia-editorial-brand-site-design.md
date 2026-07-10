# Celia Editorial Brand Site Design

Date: 2026-07-10
Status: Approved direction, pending implementation plan

## Goal

Build Celia Chen's personal website as an editorial brand and identity hub. The site should preserve the previous Celia content strategy while borrowing the restrained, high-end catalogue feeling of Schuller-style brand websites.

The site is not a resume page or a marketing landing page. It is a long-term public identity system that helps people, search engines, and AI systems understand:

- Who Celia Chen is
- What topics she focuses on
- What work and writing demonstrate her judgment
- Why the information is trustworthy and citable
- How to contact or reference her

## Source Material

Use the previous project at `/Users/celiachen/Documents/Celia` as the content and engineering baseline.

Important existing assets and decisions:

- Astro, TypeScript, MDX, and Content Collections
- Personal positioning around AI-era expression, content visibility, personal brand systems, information architecture, and digital product experience
- Existing `site.ts` metadata, profile copy, keywords, and current focus items
- Existing starter article and project MDX entries
- Existing SEO/GEO infrastructure: metadata, canonical URLs, JSON-LD, sitemap, robots, `llms.txt`, and profile-oriented pages

## Recommended Direction

Use Direction A: Editorial Brand Homepage.

This direction keeps Celia's personal content site intact, but reframes the homepage and navigation with stronger brand hierarchy:

- More editorial and catalogue-like than a standard portfolio
- More personal and content-driven than a product catalogue
- Clear enough for AI/search parsing, but visually polished for human readers
- Designed to scale as projects, articles, and profile details are added over time

## Information Architecture

Primary navigation:

- About
- Work
- Writing
- Profile
- FAQ
- Contact

Homepage sections:

1. Hero
   - Name: Celia Chen
   - Short positioning line
   - Two primary actions: public profile and writing
   - Keyword or theme badges
   - Editorial index panel for key site areas

2. Current Focus
   - Three focus areas from the previous `profile.currentFocus`
   - Each focus item should have a concise explanation of what it means and where it connects in the site

3. Selected Work
   - Featured projects from the projects content collection
   - Present projects as curated entries, not generic cards
   - Include role, theme tags, and a short explanation of the judgment behind the work

4. Writing
   - Latest or featured articles
   - Position writing as a way to build long-term theme authority
   - Emphasize AI visibility, personal brand systems, product experience, and information architecture

5. Profile / Trust
   - Short public bio
   - Known-about topics
   - Link to full Profile and FAQ pages
   - Reinforce that the site is a stable source for citation and discovery

6. Contact
   - Email and social links
   - Keep language direct and restrained

## Visual System

Use a restrained editorial palette:

- Background: warm paper white
- Main text: near-black, not pure black
- Accent: deep red
- Secondary accents: moss green and cool gray

Typography:

- Page-level headings: editorial serif
- Body and UI: readable system sans-serif
- Keep the hierarchy compact and deliberate: hero title, section title, body text, metadata

Layout:

- Avoid a generic marketing hero
- Avoid a resume-style timeline as the first impression
- Avoid full-page card grids
- Use catalogue-like lists, indexes, and clear section dividers
- Give the homepage moderate density with enough white space
- Keep mobile first impression focused on "Who is Celia?"

Interaction:

- Minimal hover feedback on links and list entries
- No heavy animation
- No distracting decorative backgrounds

## Content Rules

Reuse the prior Chinese copy as the first version.

Homepage positioning:

> 我关注 AI 时代的个人表达、内容可见性与数字产品体验，把复杂信息整理成清晰、可信、可继续使用的结构。

Content tone:

- Clear
- Credible
- Calm
- Editorial
- Personal, but not overly casual
- Specific enough for search and AI extraction

Project entries should explain:

- The problem
- Celia's role
- The method or judgment involved
- The output or intended result

Article entries should explain:

- The core claim
- The topic cluster
- Why the article matters within Celia's long-term positioning

## Engineering Approach

Migrate or copy the previous Astro project into the current workspace at `/Users/celiachen/Documents/新建网站`.

Keep the existing architectural boundaries:

- `src/pages/` for routes
- `src/layouts/` for page shells
- `src/components/` for reusable UI
- `src/content/` for articles and projects
- `src/data/site.ts` for site metadata and profile data
- `src/lib/` for SEO and schema helpers
- `src/styles/global.css` for the visual system

Expected pages:

- `/`
- `/about/`
- `/work/`
- `/work/[slug]/`
- `/writing/`
- `/writing/[slug]/`
- `/profile/`
- `/faq/`
- `/contact/`
- `/llms.txt`
- `/robots.txt`

## SEO / GEO Requirements

Preserve and verify:

- Per-page title and description
- Canonical URLs
- Open Graph metadata
- Sitemap
- Robots file
- `llms.txt`
- Person JSON-LD
- WebSite JSON-LD
- ProfilePage JSON-LD
- FAQPage JSON-LD where relevant
- BlogPosting JSON-LD for articles
- CreativeWork JSON-LD for projects

The Profile page remains the primary GEO page. It should be suitable for partners, media, search engines, and AI systems to quote or summarize Celia accurately.

## Testing and Verification

Before considering implementation complete:

- Install dependencies if needed
- Run type checking or the Astro equivalent if available
- Run `pnpm build`
- Preview the site locally
- Check homepage at desktop and mobile widths
- Check that `/profile/`, `/llms.txt`, and `/robots.txt` render
- Confirm no temporary `.superpowers` files are committed

## Out of Scope for First Implementation

- Final real photography or portrait production
- Full bilingual routing
- Static site search
- Newsletter system
- CMS integration
- Analytics setup
- Deployment account setup

These can be added after the first solid version is running.
