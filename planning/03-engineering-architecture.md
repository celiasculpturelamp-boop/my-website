# 线程 3：工程架构

## 目标

搭建一个适合个人官网、文章、作品集和 GEO 的长期维护架构。

## 技术选择

第一版推荐 Astro。

原因：

- 默认输出静态 HTML，SEO 友好
- 内容站开发体验好
- MDX 和 Content Collections 适合文章与项目
- JS 负担轻
- 后续可部署到 Vercel、Cloudflare Pages、Netlify

## 当前技术栈

- Astro
- TypeScript
- MDX
- Astro Content Collections
- `@astrojs/sitemap`
- 原生 CSS variables

## 当前目录结构

```txt
src/
  components/
  content/
    articles/
    projects/
  data/
    site.ts
  layouts/
  lib/
    seo.ts
    schema.ts
  pages/
  styles/
    global.css
public/
  images/
planning/
```

## 组件边界

- `pages/`：负责路由和组合页面
- `layouts/`：负责页面骨架
- `components/`：负责可复用 UI
- `content/`：负责文章和项目内容
- `data/`：负责站点基础数据
- `lib/`：负责 SEO、Schema 和纯函数
- `styles/`：负责视觉系统

## 内容集合设计

Articles:

- title
- description
- publishDate
- updatedDate
- tags
- category
- draft

Projects:

- title
- description
- date
- role
- stack
- featured
- draft
- links

## 后续工程任务

1. 加 RSS。
2. 加正式域名环境配置。
3. 加真实 OG 图片。
4. 加项目详情模板。
5. 视内容量添加 Pagefind 静态搜索。
6. 视需求添加双语路由。
7. 部署到 Cloudflare Pages 或 Vercel。
