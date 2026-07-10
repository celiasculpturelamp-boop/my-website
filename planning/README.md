# Celia 官网多线程开发总览

这个目录用于把个人官网的并行开发拆成多个清晰线程。每个线程都可以单独推进，最后由主线程合并到网站里。

## 推荐并行线程

0. `00-thread-orchestration.md`
   - 负责说明主控台如何把 Celia 的需求分配到左侧多线程会话。

1. `01-content-positioning.md`
   - 负责个人定位、首页文案、About、Bio、项目叙事和 FAQ。

2. `02-visual-system.md`
   - 负责视觉气质、排版、颜色、组件、移动端和动效原则。

3. `03-engineering-architecture.md`
   - 负责 Astro 工程结构、内容集合、组件边界、部署方式。

4. `04-seo-geo.md`
   - 负责 metadata、JSON-LD、sitemap、robots、llms.txt、profile 页面。

5. `05-launch-verification.md`
   - 负责构建、预览、上线、搜索提交和上线后检查。

## 当前第一版状态

- 技术栈：Astro + MDX + Content Collections
- 本地地址：http://127.0.0.1:4321
- GEO 基础：`/profile/`、`/llms.txt`、`/robots.txt`、JSON-LD、sitemap
- 需要替换：真实邮箱、社交链接、头像、项目案例、个人履历、正式域名

## 推荐推进顺序

1. 先完成内容定位线程，确定 Celia 的真实身份表达。
2. 同步推进视觉系统线程，替换占位视觉和细化页面风格。
3. 工程线程继续补文章、项目详情、RSS、部署配置。
4. GEO 线程持续检查结构化数据和可引用内容。
5. 上线线程负责域名、托管平台、Search Console 和发布检查。
