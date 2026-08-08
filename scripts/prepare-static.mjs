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
    "    if (url.searchParams.has('_rsc') && !pathname.endsWith('.txt')) {",
    "      const rscPath = pathname === '/index.html' ? '/index.txt' : `${pathname}.txt`;",
    "      const rsc = await env.ASSETS.fetch(new Request(new URL(rscPath, url.origin), request));",
    "      if (rsc.status !== 404) return rsc;",
    "    }",
    "",
    "    const direct = await env.ASSETS.fetch(new Request(new URL(pathname, url.origin), request));",
    "    if (direct.status !== 404) return direct;",
    "",
    "    const withHtml = new URL(`${pathname}.html`, url.origin);",
    "    const asHtml = await env.ASSETS.fetch(new Request(withHtml, request));",
    "    if (asHtml.status !== 404) return asHtml;",
    "",
    "    const notFound = await env.ASSETS.fetch(new Request(new URL('/404.html', url.origin), request));",
    "    return new Response(notFound.body, { status: 404, headers: notFound.headers });",
    "  },",
    "};",
    "",
  ].join("\n"),
);
