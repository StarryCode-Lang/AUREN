---
type: "query"
date: "2026-09-08T07:16:45.771889+00:00"
question: "如何在 OpenAI Sites 删除后让 AUREN 在 Windows 本地独立启动并完整浏览？"
contributor: "graphify"
outcome: "useful"
source_nodes: ["startLocalServer()", "scripts", "build", "static-site-server.mjs"]
---

# Q: 如何在 OpenAI Sites 删除后让 AUREN 在 Windows 本地独立启动并完整浏览？

## Answer

Expanded from original query via graph vocab: [local, server, static, scripts, build, next, site, sites, export, start]. 新增 npm run local 和 start-local.cmd：先执行 Next.js 静态导出及 Sites 同源 dist/client 整理，再由 Node 内置 HTTP 服务在 127.0.0.1:4173 提供干净路由、资源和 404；npm run local:serve 可复用现有成品。已验证 53 页构建、实际 HTTP 探针与 9 项 Playwright。

## Outcome

- Signal: useful

## Source Nodes

- startLocalServer()
- scripts
- build
- static-site-server.mjs