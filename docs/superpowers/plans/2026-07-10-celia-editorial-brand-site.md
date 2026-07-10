# Celia Editorial Brand Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Migrate the existing Celia Astro website into the current workspace and reshape it into the approved editorial brand homepage direction.

**Architecture:** Reuse the previous Astro project as the baseline, preserving its content collections, SEO helpers, JSON-LD, `llms.txt`, and route structure. Add a small static-output verification script, then revise the homepage and global CSS so the site reads as a restrained editorial brand and catalogue-like identity hub.

**Tech Stack:** Astro 7, TypeScript, MDX, Astro Content Collections, `@astrojs/sitemap`, Node.js, native CSS variables.

---

## File Structure

Files copied from `/Users/celiachen/Documents/Celia` into `/Users/celiachen/Documents/新建网站`:

- `package.json`: Astro scripts and dependencies.
- `astro.config.mjs`: Astro integration setup and sitemap configuration.
- `tsconfig.json`: TypeScript configuration.
- `README.md`: project notes.
- `public/images/celia-editorial-graph.png`: existing homepage visual asset.
- `src/content.config.ts`: article and project collection schemas.
- `src/data/site.ts`: global site metadata, navigation, profile data, keywords, socials.
- `src/lib/seo.ts`: metadata helpers.
- `src/lib/schema.ts`: JSON-LD helpers.
- `src/layouts/BaseLayout.astro`: site shell, header/footer, metadata, JSON-LD.
- `src/layouts/ContentLayout.astro`: prose page shell.
- `src/components/*.astro`: reusable cards, badges, header, footer, SEO head.
- `src/content/articles/*.mdx`: starter article entries.
- `src/content/projects/*.mdx`: starter project entries.
- `src/pages/**/*.astro` and `src/pages/*.ts`: routes, content indexes, detail pages, robots, llms.
- `planning/*.md`: previous planning notes for reference.

Files created during implementation:

- `scripts/verify-static-output.mjs`: verifies built HTML/text output for key pages and required SEO/GEO content.

Files modified after migration:

- `src/pages/index.astro`: homepage layout becomes editorial brand homepage with hero index, focus entries, selected work, writing, profile/trust, contact.
- `src/styles/global.css`: visual system becomes more catalogue-like and responsive while retaining the approved palette.
- `package.json`: add `verify:static` script.

---

### Task 1: Migrate Existing Astro Baseline

**Files:**
- Create/Modify: project root files copied from `/Users/celiachen/Documents/Celia`
- Create/Modify: `src/**`
- Create/Modify: `public/**`
- Create/Modify: `planning/**`

- [ ] **Step 1: Copy the previous project into the current workspace**

Run from `/Users/celiachen/Documents/新建网站`:

```bash
rsync -a \
  --exclude '.git/' \
  --exclude 'node_modules/' \
  --exclude 'dist/' \
  --exclude '.astro/' \
  --exclude '.DS_Store' \
  /Users/celiachen/Documents/Celia/ \
  /Users/celiachen/Documents/新建网站/
```

Expected: command exits with status `0`.

- [ ] **Step 2: Confirm expected files exist**

Run:

```bash
test -f package.json
test -f astro.config.mjs
test -f src/pages/index.astro
test -f src/data/site.ts
test -f src/styles/global.css
test -f public/images/celia-editorial-graph.png
```

Expected: all commands exit with status `0`.

- [ ] **Step 3: Inspect migrated package scripts**

Run:

```bash
node -e "const p=require('./package.json'); console.log(p.scripts)"
```

Expected output includes:

```txt
dev
build
preview
astro
```

- [ ] **Step 4: Install dependencies**

Run:

```bash
pnpm install
```

Expected: dependencies install successfully and `pnpm-lock.yaml` is present or updated.

- [ ] **Step 5: Build the unmodified migrated baseline**

Run:

```bash
pnpm build
```

Expected: Astro build completes successfully and creates `dist/`.

- [ ] **Step 6: Commit the migration baseline**

Run:

```bash
git add package.json pnpm-lock.yaml astro.config.mjs tsconfig.json README.md public src planning
git commit -m "chore: migrate Celia Astro baseline"
```

Expected: a commit is created.

---

### Task 2: Add Static Output Verification

**Files:**
- Modify: `package.json`
- Create: `scripts/verify-static-output.mjs`

- [ ] **Step 1: Add the verification script file**

Create `scripts/verify-static-output.mjs`:

```js
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();

const checks = [
	{
		file: 'dist/index.html',
		includes: ['Celia Chen', 'AI 时代的个人表达', 'Selected work', 'Writing'],
	},
	{
		file: 'dist/profile/index.html',
		includes: ['Celia Chen', '标准简介', '关键词', 'application/ld+json'],
	},
	{
		file: 'dist/llms.txt',
		includes: ['# Celia Chen', 'Preferred Citation', 'Official email'],
	},
	{
		file: 'dist/robots.txt',
		includes: ['User-agent: *', 'Sitemap:'],
	},
];

for (const check of checks) {
	const path = join(root, check.file);
	if (!existsSync(path)) {
		throw new Error(`Missing expected build output: ${check.file}`);
	}

	const content = readFileSync(path, 'utf8');
	for (const needle of check.includes) {
		if (!content.includes(needle)) {
			throw new Error(`Expected ${check.file} to include: ${needle}`);
		}
	}
}

console.log('Static output verification passed.');
```

- [ ] **Step 2: Add the package script**

Edit `package.json` so the `scripts` block is:

```json
{
  "dev": "astro dev",
  "build": "astro build",
  "preview": "astro preview",
  "astro": "astro",
  "verify:static": "node scripts/verify-static-output.mjs"
}
```

- [ ] **Step 3: Run build before verification**

Run:

```bash
pnpm build
```

Expected: build passes and `dist/` exists.

- [ ] **Step 4: Run verification**

Run:

```bash
pnpm verify:static
```

Expected output:

```txt
Static output verification passed.
```

- [ ] **Step 5: Commit verification script**

Run:

```bash
git add package.json scripts/verify-static-output.mjs
git commit -m "test: add static output verification"
```

Expected: a commit is created.

---

### Task 3: Rebuild Homepage as Editorial Brand Entry

**Files:**
- Modify: `src/pages/index.astro`

- [ ] **Step 1: Replace the homepage file**

Replace `src/pages/index.astro` with:

```astro
---
import { getCollection } from 'astro:content';
import ArticleCard from '../components/ArticleCard.astro';
import BadgeList from '../components/BadgeList.astro';
import ProjectCard from '../components/ProjectCard.astro';
import BaseLayout from '../layouts/BaseLayout.astro';
import { profile, site } from '../data/site';
import { websiteSchema } from '../lib/schema';

const articles = (await getCollection('articles'))
	.filter((entry) => !entry.data.draft)
	.sort((a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf())
	.slice(0, 3);

const projects = (await getCollection('projects'))
	.filter((entry) => !entry.data.draft && entry.data.featured)
	.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())
	.slice(0, 3);

const editorialIndex = [
	{
		label: 'Profile',
		title: '公开身份资料',
		href: '/profile/',
		description: '给合作方、媒体、搜索引擎和 AI 系统引用的稳定资料页。',
	},
	{
		label: 'Work',
		title: '作品与实践',
		href: '/work/',
		description: '用项目说明问题、角色、方法和判断，而不是只展示结果。',
	},
	{
		label: 'Writing',
		title: '写作与主题',
		href: '/writing/',
		description: '围绕 AI 可见性、个人品牌、产品体验和信息结构沉淀观点。',
	},
];
---

<BaseLayout jsonLd={websiteSchema()}>
	<section class="hero editorial-hero">
		<div class="hero-copy">
			<p class="eyebrow">Editorial identity system</p>
			<h1>Celia Chen</h1>
			<p class="lead">
				我关注 AI 时代的个人表达、内容可见性与数字产品体验，把复杂信息整理成清晰、可信、可继续使用的结构。
			</p>
			<div class="hero-actions">
				<a class="button" href="/profile/">查看公开资料</a>
				<a class="button secondary" href="/writing/">阅读文章</a>
			</div>
			<BadgeList items={site.keywords} />
		</div>

		<aside class="editorial-index" aria-label="Homepage index">
			<p class="eyebrow">Index</p>
			{editorialIndex.map((item) => (
				<a class="index-link" href={item.href}>
					<span>{item.label}</span>
					<strong>{item.title}</strong>
					<small>{item.description}</small>
				</a>
			))}
		</aside>
	</section>

	<section class="section focus-section">
		<div class="section-grid">
			<div class="section-intro">
				<p class="eyebrow">Current focus</p>
				<h2>让个人表达更容易被理解、验证和发现。</h2>
				<p>
					这个网站会逐步沉淀 Celia 的作品、文章、方法论和公开身份资料，同时为搜索引擎和生成式 AI 建立稳定语义。
				</p>
			</div>
			<div class="fact-grid">
				{profile.currentFocus.map((item) => (
					<div class="fact">
						<strong>{item}</strong>
						<span>正在整理为可公开展示的文章、案例和资料页。</span>
					</div>
				))}
			</div>
		</div>
	</section>

	<section class="section">
		<div class="section-grid">
			<div class="section-intro">
				<p class="eyebrow">Selected work</p>
				<h2>作品不只展示结果，也展示判断。</h2>
				<p>这些条目先承载内容结构，后续可以替换为真实项目、截图、链接和结果数据。</p>
			</div>
			<div class="list-stack curated-list">
				{projects.map((project) => (
					<ProjectCard
						href={`/work/${project.id}/`}
						title={project.data.title}
						description={project.data.description}
						role={project.data.role}
						stack={project.data.stack}
					/>
				))}
			</div>
		</div>
	</section>

	<section class="section">
		<div class="section-grid">
			<div class="section-intro">
				<p class="eyebrow">Writing</p>
				<h2>用文章建立长期的主题权威。</h2>
				<p>写作区会围绕 AI 可见性、个人品牌、产品体验和信息架构展开。</p>
			</div>
			<div class="list-stack curated-list">
				{articles.map((article) => (
					<ArticleCard
						href={`/writing/${article.id}/`}
						title={article.data.title}
						description={article.data.description}
						date={article.data.publishDate}
						tags={article.data.tags}
					/>
				))}
			</div>
		</div>
	</section>

	<section class="section profile-band">
		<div class="profile-summary">
			<p class="eyebrow">Profile / Trust</p>
			<h2>一个可被引用和持续更新的公开身份入口。</h2>
			<p>{profile.shortBio}</p>
			<div class="hero-actions">
				<a class="button" href="/profile/">查看 Profile</a>
				<a class="button secondary" href="/faq/">查看 FAQ</a>
			</div>
		</div>
		<div class="profile-topics">
			<p class="eyebrow">Known about</p>
			<BadgeList items={profile.knowsAbout} />
		</div>
	</section>

	<section class="section contact-strip">
		<p class="eyebrow">Contact</p>
		<h2>围绕内容、产品、AI 可见性和长期表达系统建立连接。</h2>
		<a href={`mailto:${site.email}`}>{site.email}</a>
	</section>
</BaseLayout>
```

- [ ] **Step 2: Build to expose missing classes or syntax errors**

Run:

```bash
pnpm build
```

Expected: build passes. If it fails, fix the exact syntax error shown by Astro before continuing.

- [ ] **Step 3: Run static verification**

Run:

```bash
pnpm verify:static
```

Expected output:

```txt
Static output verification passed.
```

- [ ] **Step 4: Commit homepage rebuild**

Run:

```bash
git add src/pages/index.astro
git commit -m "feat: rebuild homepage as editorial brand entry"
```

Expected: a commit is created.

---

### Task 4: Update Global Visual System

**Files:**
- Modify: `src/styles/global.css`

- [ ] **Step 1: Replace the global stylesheet**

Replace `src/styles/global.css` with:

```css
:root {
	color-scheme: light;
	--paper: #f7f4ee;
	--surface: #fffefa;
	--ink: #1d211e;
	--muted: #626b64;
	--soft: #8b938b;
	--line: #d9d4c8;
	--moss: #536f5b;
	--red: #7e222a;
	--cool: #e8ece8;
	--max: 1160px;
	--narrow: 760px;
}

* {
	box-sizing: border-box;
}

html {
	background: var(--paper);
	scroll-behavior: smooth;
}

body {
	margin: 0;
	color: var(--ink);
	background: var(--paper);
	font-family:
		Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
	line-height: 1.65;
}

a {
	color: inherit;
	text-decoration-color: rgba(126, 34, 42, 0.35);
	text-underline-offset: 0.18em;
}

a:hover {
	text-decoration-color: var(--red);
}

img {
	display: block;
	max-width: 100%;
}

.site-header,
.site-footer,
.hero,
.section {
	width: min(var(--max), calc(100% - 40px));
	margin: 0 auto;
}

.site-header {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 24px;
	padding: 24px 0;
	border-bottom: 1px solid var(--line);
}

.brand {
	font-weight: 760;
	text-decoration: none;
}

.site-header nav,
.site-footer nav {
	display: flex;
	flex-wrap: wrap;
	gap: 16px;
	font-size: 0.92rem;
}

.site-header nav a {
	color: var(--muted);
	text-decoration: none;
}

.site-header nav a.active,
.site-header nav a:hover {
	color: var(--ink);
}

main {
	min-height: 70vh;
}

.hero {
	display: grid;
	grid-template-columns: minmax(0, 1.1fr) minmax(300px, 0.72fr);
	gap: 64px;
	align-items: end;
	padding: 72px 0 76px;
}

.editorial-hero {
	min-height: min(720px, calc(100vh - 96px));
}

.hero-copy {
	max-width: 780px;
}

.eyebrow {
	margin: 0 0 14px;
	color: var(--red);
	font-size: 0.78rem;
	font-weight: 760;
	letter-spacing: 0;
	text-transform: uppercase;
}

h1,
h2,
h3 {
	margin: 0;
	line-height: 1.08;
	letter-spacing: 0;
}

h1,
h2 {
	font-family: Georgia, "Times New Roman", "Songti SC", serif;
	font-weight: 520;
}

h1 {
	max-width: 820px;
	font-size: clamp(3.3rem, 8vw, 6.8rem);
}

h2 {
	font-size: clamp(2rem, 4vw, 3.45rem);
}

h3 {
	font-size: 1.12rem;
}

.lead {
	max-width: 720px;
	margin: 24px 0 0;
	color: var(--muted);
	font-size: clamp(1.08rem, 2vw, 1.35rem);
}

.hero-actions {
	display: flex;
	flex-wrap: wrap;
	gap: 12px;
	margin-top: 32px;
}

.button {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	min-height: 44px;
	padding: 0 18px;
	border: 1px solid var(--ink);
	background: var(--ink);
	color: var(--surface);
	text-decoration: none;
}

.button.secondary {
	background: transparent;
	color: var(--ink);
}

.editorial-index {
	border-top: 1px solid var(--ink);
	border-bottom: 1px solid var(--line);
	padding: 18px 0 0;
}

.index-link {
	display: grid;
	gap: 6px;
	padding: 18px 0;
	border-top: 1px solid var(--line);
	text-decoration: none;
}

.index-link span {
	color: var(--red);
	font-size: 0.76rem;
	font-weight: 760;
	text-transform: uppercase;
}

.index-link strong {
	font-family: Georgia, "Times New Roman", "Songti SC", serif;
	font-size: 1.45rem;
	font-weight: 520;
}

.index-link small {
	color: var(--muted);
	font-size: 0.92rem;
}

.section {
	padding: 68px 0;
	border-top: 1px solid var(--line);
}

.section-grid {
	display: grid;
	grid-template-columns: 0.58fr 1fr;
	gap: 54px;
}

.section-intro p {
	margin: 18px 0 0;
	color: var(--muted);
}

.badge-list {
	display: flex;
	flex-wrap: wrap;
	gap: 10px;
	margin: 26px 0 0;
	padding: 0;
	list-style: none;
}

.badge-list li {
	border: 1px solid var(--line);
	background: rgba(255, 254, 250, 0.66);
	padding: 7px 10px;
	color: var(--muted);
	font-size: 0.9rem;
}

.list-stack {
	display: grid;
	gap: 14px;
}

.list-card {
	border-top: 1px solid var(--line);
	background: transparent;
}

.list-card:last-child {
	border-bottom: 1px solid var(--line);
}

.list-card a {
	display: block;
	padding: 22px 0;
	text-decoration: none;
}

.list-card h3 {
	margin-bottom: 10px;
}

.list-card p {
	margin: 0;
	color: var(--muted);
}

.list-card small {
	display: block;
	margin-top: 14px;
	color: var(--moss);
}

.curated-list .list-card a:hover h3 {
	color: var(--red);
}

.fact-grid {
	display: grid;
	grid-template-columns: repeat(3, minmax(0, 1fr));
	gap: 14px;
}

.fact {
	border-top: 1px solid var(--line);
	padding-top: 14px;
}

.fact strong {
	display: block;
	margin-bottom: 10px;
}

.fact span,
.fact a {
	color: var(--muted);
}

.profile-band {
	display: grid;
	grid-template-columns: minmax(0, 1fr) minmax(260px, 0.46fr);
	gap: 48px;
	align-items: end;
}

.profile-summary p {
	max-width: 720px;
	color: var(--muted);
}

.profile-topics {
	border-top: 1px solid var(--ink);
	padding-top: 18px;
}

.contact-strip h2 {
	max-width: 860px;
	margin-bottom: 18px;
}

.contact-strip a {
	color: var(--red);
	font-weight: 700;
}

.page-head {
	padding: 62px 0 42px;
}

.page-head p:last-child {
	max-width: 720px;
	color: var(--muted);
	font-size: 1.12rem;
}

.narrow {
	width: min(var(--narrow), calc(100% - 40px));
	margin: 0 auto;
}

.prose {
	padding-bottom: 72px;
}

.prose h2 {
	margin-top: 42px;
	font-size: 2rem;
}

.prose h3 {
	margin-top: 28px;
}

.prose p,
.prose li {
	color: var(--muted);
}

.prose blockquote {
	margin: 28px 0;
	padding: 18px 22px;
	border-left: 3px solid var(--red);
	background: rgba(255, 254, 250, 0.68);
}

.site-footer {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 24px;
	padding: 34px 0 42px;
	border-top: 1px solid var(--line);
	color: var(--muted);
}

@media (max-width: 860px) {
	.site-header,
	.site-footer {
		align-items: flex-start;
		flex-direction: column;
	}

	.hero,
	.section-grid,
	.profile-band {
		grid-template-columns: 1fr;
	}

	.hero {
		gap: 42px;
		min-height: auto;
		padding: 52px 0 58px;
	}

	.fact-grid {
		grid-template-columns: 1fr;
	}
}

@media (max-width: 560px) {
	.site-header,
	.site-footer,
	.hero,
	.section {
		width: min(var(--max), calc(100% - 28px));
	}

	.site-header nav,
	.site-footer nav {
		gap: 12px;
	}

	.hero-actions {
		align-items: stretch;
		flex-direction: column;
	}

	.button {
		width: 100%;
	}

	h1 {
		font-size: clamp(3rem, 18vw, 4.6rem);
	}
}
```

- [ ] **Step 2: Build after CSS replacement**

Run:

```bash
pnpm build
```

Expected: build passes.

- [ ] **Step 3: Run static verification**

Run:

```bash
pnpm verify:static
```

Expected output:

```txt
Static output verification passed.
```

- [ ] **Step 4: Commit visual system update**

Run:

```bash
git add src/styles/global.css
git commit -m "style: refine editorial brand visual system"
```

Expected: a commit is created.

---

### Task 5: Tighten Copy and GEO Surface

**Files:**
- Modify: `src/pages/contact/index.astro`
- Modify: `src/pages/faq/index.astro`
- Modify: `src/pages/profile/index.astro`

- [ ] **Step 1: Replace contact page intro copy**

In `src/pages/contact/index.astro`, replace the paragraph inside `ContentLayout` with:

```astro
<p>
	如果你想交流项目、合作、写作、研究或内容系统，可以从这里联系 Celia。这个页面保留最直接的联系方式，后续可以替换为真实邮箱、社交账号和合作说明。
</p>
```

- [ ] **Step 2: Replace FAQ future-update copy**

In `src/pages/faq/index.astro`, replace:

```astro
<p>后续会补充真实项目案例、文章、公开资料、社交链接、可引用简介和更完整的个人知识库。</p>
```

with:

```astro
<p>网站会持续补充项目案例、文章、公开资料、社交链接、可引用简介和更完整的个人知识库。</p>
```

- [ ] **Step 3: Replace profile contact copy**

In `src/pages/profile/index.astro`, replace:

```astro
<p>可以通过 <a href={`mailto:${site.email}`}>{site.email}</a> 联系。后续会补充真实公开社交账号。</p>
```

with:

```astro
<p>可以通过 <a href={`mailto:${site.email}`}>{site.email}</a> 联系。公开链接会随网站资料更新持续维护。</p>
```

- [ ] **Step 4: Build after copy edits**

Run:

```bash
pnpm build
```

Expected: build passes.

- [ ] **Step 5: Run static verification**

Run:

```bash
pnpm verify:static
```

Expected output:

```txt
Static output verification passed.
```

- [ ] **Step 6: Commit copy and GEO cleanup**

Run:

```bash
git add src/pages/contact/index.astro src/pages/faq/index.astro src/pages/profile/index.astro
git commit -m "content: tighten profile and contact copy"
```

Expected: a commit is created.

---

### Task 6: Final Local Preview and Completion Check

**Files:**
- No source edits expected unless verification exposes a concrete issue.

- [ ] **Step 1: Run final build**

Run:

```bash
pnpm build
```

Expected: build passes.

- [ ] **Step 2: Run final static verification**

Run:

```bash
pnpm verify:static
```

Expected output:

```txt
Static output verification passed.
```

- [ ] **Step 3: Start local preview server**

Run:

```bash
pnpm preview -- --host 127.0.0.1
```

Expected: terminal prints a local preview URL, usually `http://127.0.0.1:4321/`.

- [ ] **Step 4: Manually inspect key URLs**

Open these URLs in the browser:

```txt
http://127.0.0.1:4321/
http://127.0.0.1:4321/profile/
http://127.0.0.1:4321/llms.txt
http://127.0.0.1:4321/robots.txt
```

Expected:

- Homepage shows Celia Chen, editorial index, current focus, selected work, writing, profile/trust, and contact.
- Profile page shows standard bio, keywords, current focus, FAQ, and JSON-LD in page source.
- `llms.txt` shows Celia profile content as plain text.
- `robots.txt` shows `User-agent: *` and sitemap URL.

- [ ] **Step 5: Check git status**

Run:

```bash
git status --short
```

Expected: only acceptable untracked/modified files are local runtime files such as `pnpm-lock.yaml` if not already committed. No `.superpowers/`, `dist/`, `node_modules/`, or `.astro/` files should appear.

- [ ] **Step 6: Commit any verification-driven fixes**

If Step 4 or Step 5 required source fixes, run:

```bash
git add src package.json scripts public planning astro.config.mjs tsconfig.json README.md pnpm-lock.yaml
git commit -m "fix: complete editorial brand site verification"
```

Expected: a commit is created only if actual source changes were needed.

---

## Self-Review

Spec coverage:

- Migration from previous Celia project is covered by Task 1.
- Editorial homepage direction is covered by Task 3.
- Restrained visual system and catalogue-like layout are covered by Task 4.
- Existing content positioning, profile, FAQ, and contact surfaces are preserved and tightened by Task 5.
- SEO/GEO output is preserved by migrating the existing helpers and verified by Tasks 2 and 6.
- Build, local preview, and temporary-file hygiene are covered by Task 6.

Placeholder scan:

- The plan contains no `TBD`, `TODO`, or deferred implementation markers.
- Starter content is intentionally migrated from the previous project and remains editable after first implementation.

Type and path consistency:

- `profile.currentFocus`, `profile.knowsAbout`, `site.keywords`, and `site.email` are defined in `src/data/site.ts` in the previous project.
- `ProjectCard`, `ArticleCard`, `BadgeList`, `BaseLayout`, and `websiteSchema` are existing imports in the previous project.
- `verify:static` runs only after `pnpm build`, so `dist/` exists before verification.
