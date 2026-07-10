# 线程 5：上线与验证

## 目标

确保官网可以稳定构建、预览、上线，并在上线后被搜索引擎和 AI 系统逐步发现。

## 本地验证

已完成：

- `pnpm build` 成功
- 本地 dev server 运行在 `http://127.0.0.1:4321`
- `/llms.txt` 可访问
- `/robots.txt` 可访问
- `/profile/` 输出 JSON-LD

注意：

本机默认 Node 对 `rolldown` native binding 有 macOS 签名问题。使用 Codex 内置 Node 可以正常构建。后续如果你在普通终端遇到同样问题，可以重新安装依赖或切换稳定 Node 版本。

## 上线建议

推荐平台：

- Cloudflare Pages
- Vercel
- Netlify

第一版建议用 Cloudflare Pages 或 Vercel。

构建命令：

```bash
pnpm build
```

输出目录：

```txt
dist
```

## 上线前检查

1. 替换 `src/data/site.ts` 里的真实域名。
2. 替换邮箱。
3. 替换 LinkedIn、GitHub 等真实链接。
4. 确认 `/profile/` 文案准确。
5. 确认 `/llms.txt` 内容准确。
6. 确认所有占位项目是否要公开。
7. 检查移动端首页。
8. 检查 sitemap。

## 上线后检查

1. 提交 Google Search Console。
2. 提交 Bing Webmaster Tools。
3. 用 Rich Results Test 检查 JSON-LD。
4. 检查 OG 预览图。
5. 检查 favicon。
6. 每周更新至少一篇文章或一个项目说明。

## 后续运营节奏

每周：

- 更新一篇短文章或笔记。
- 补充一个项目细节。
- 优化一个 FAQ。

每月：

- 检查搜索词。
- 更新 Profile 页。
- 增加外部链接和可信来源。
