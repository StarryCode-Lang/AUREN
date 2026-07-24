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
cpSync(".openai/hosting.json", "dist/.openai/hosting.json");

writeFileSync(
  "dist/server/index.js",
  `export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    let pathname = url.pathname;

    if (pathname === "/") {
      pathname = "/index.html";
    }

    const assetUrl = new URL(pathname, url.origin);
    const response = await env.ASSETS.fetch(new Request(assetUrl, request));

    if (response.status !== 404) {
      return response;
    }

    return env.ASSETS.fetch(new Request(new URL("/index.html", url.origin), request));
  },
};
`,
);
