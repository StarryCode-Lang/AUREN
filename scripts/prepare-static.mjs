import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";

if (existsSync("dist")) {
  rmSync("dist", { recursive: true, force: true });
}

if (!existsSync("out")) {
  throw new Error("Next static export did not produce an out directory.");
}

mkdirSync("dist/client", { recursive: true });
mkdirSync("dist/server", { recursive: true });
mkdirSync("dist/.openai", { recursive: true });

cpSync("out", "dist/client", { recursive: true });
writeFileSync("dist/.openai/hosting.json", "{}\n");

// Worker entry: serve clean route URLs (e.g. /network -> network.html)
// before falling back to the SPA index, so client-side nav never 404s.
writeFileSync(
  "dist/server/index.js",
  [
    "export default {",
    "  async fetch(request, env) {",
    "    const url = new URL(request.url);",
    "    let pathname = url.pathname;",
    "",
    "    if (pathname === '/') {",
    "      pathname = '/index.html';",
    "    }",
    "",
    "    const direct = await env.ASSETS.fetch(new Request(new URL(pathname, url.origin), request));",
    "    if (direct.status !== 404) return direct;",
    "",
    "    const withHtml = new URL(`${pathname}.html`, url.origin);",
    "    const asHtml = await env.ASSETS.fetch(new Request(withHtml, request));",
    "    if (asHtml.status !== 404) return asHtml;",
    "",
    "    return env.ASSETS.fetch(new Request(new URL('/index.html', url.origin), request));",
    "  },",
    "};",
    "",
  ].join("\n"),
);
