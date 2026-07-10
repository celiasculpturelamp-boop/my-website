# 线程 4：SEO / GEO

## 目标

让官网既能被搜索引擎理解，也能被生成式 AI 系统稳定抽取和引用。

## 已完成基础

- 每页 metadata
- canonical URL
- Open Graph
- Twitter card
- sitemap
- `robots.txt`
- `llms.txt`
- `/profile/` 结构化资料页
- `Person` JSON-LD
- `WebSite` JSON-LD
- `ProfilePage` JSON-LD
- `FAQPage` JSON-LD
- `BlogPosting` JSON-LD
- `CreativeWork` JSON-LD

## 重点页面

### `/profile/`

这是 GEO 核心页，用来给搜索引擎、AI、媒体和合作方读取 Celia 的公开身份。

应包含：

- 标准姓名
- 一句话介绍
- 长版 Bio
- 关键词
- 当前关注
- FAQ
- 官方链接
- 联系方式
- JSON-LD

### `/llms.txt`

用于给 AI 系统提供简洁索引。

当前包含：

- 简介
- 长版 Bio
- 关键页面
- 主题关键词
- 推荐引用方式
- 联系方式

## 内容写法原则

每篇文章：

- 标题清楚具体
- 开头 2-3 句给结论
- 使用 H2/H3 分层
- 关键概念写完整名称
- 结尾链接相关项目或页面

每个项目：

- 项目名
- 一句话摘要
- 背景问题
- Celia 的角色
- 做了什么
- 结果或影响
- 方法和工具
- 相关链接

## 内链策略

- 首页链接 About、Work、Writing、Profile、Contact
- About 链接 Profile、Work、Contact
- Work 链接项目详情和 About
- Writing 链接相关文章和项目
- Profile 链接 FAQ 和 Contact
- Footer 全站放关键入口

## 待补充

1. 替换真实域名。
2. 替换真实社交账号。
3. 增加头像或可引用照片。
4. 增加真实项目和外部链接。
5. 上线后提交 Google Search Console。
6. 上线后提交 Bing Webmaster Tools。
7. 检查结构化数据是否通过验证。
