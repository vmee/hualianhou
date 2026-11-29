# 花脸猴

个人博客与作品集：汇集我做过的网站、工具、小程序和 App，也会发一些文章。
基于 [Astro](https://astro.build) 构建，静态站点，开源代码在 [GitHub](https://github.com/vmee/hualianhou)。

线上地址：<https://hualianhou.cn>

## 本地开发

```bash
npm install
npm run dev      # 开发服务器
npm run build    # 构建到 dist/
npm run preview  # 预览构建结果
```

## 写文章

在 `src/content/posts/` 下新建 Markdown 文件，frontmatter 格式：

```yaml
---
title: 文章标题
description: 一句话摘要
date: 2026-01-01
---
```

文件名即 URL（`hello.md` → `/posts/hello/`）。

## 添加作品

编辑 `src/data/projects.ts`，往 `works` 数组加一项即可：

```ts
{
  name: '作品名',
  desc: '一句话说明',
  kind: 'web',      // web | tool | miniapp | app
  url: 'https://…', // 线上地址，没有填 null
  feature: true,    // 可选，首页大卡片，最多一个
}
```

## 部署

push 到 `main` 触发 GitHub Actions：构建 `dist/` 后 rsync 到服务器 Nginx 站点目录。

仓库需要配置 Actions Secrets（服务器相关值见 macOS 钥匙串与 ops 台账，不入库）：

| Secret | 说明 |
| --- | --- |
| `DEPLOY_HOST` | 服务器 IP |
| `DEPLOY_USER` | SSH 用户 |
| `DEPLOY_SSH_KEY` | SSH 私钥（建议专用 deploy key，只授权站点目录） |
| `DEPLOY_PATH` | 服务器站点目录，如 `/www/wwwroot/hualianhou` |

服务器侧（宝塔 Nginx）只需建一个静态站点 `hualianhou.cn` 指向该目录并配置 SSL。
