import { createServer } from "node:http";
import { access, readFile, stat } from "node:fs/promises";
import { extname, join, normalize, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};

function resolveRequestPath(outputRoot, requestUrl, port) {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(requestUrl, `http://127.0.0.1:${port}`).pathname);
  } catch {
    return null;
  }

  const relativePath = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
  const candidate = normalize(join(outputRoot, relativePath));
  const traversal = relative(outputRoot, candidate);
  return traversal.startsWith("..") || traversal.includes(":") ? null : candidate;
}

async function findStaticFile(candidate) {
  try {
    const info = await stat(candidate);
    if (info.isDirectory()) {
      const directoryIndex = join(candidate, "index.html");
      await access(directoryIndex);
      return directoryIndex;
    }
    return candidate;
  } catch {
    if (!extname(candidate)) {
      const htmlCandidate = `${candidate}.html`;
      try {
        await access(htmlCandidate);
        return htmlCandidate;
      } catch {
        return null;
      }
    }
    return null;
  }
}

export async function startLocalServer({ port = 4173, root = "dist/client" } = {}) {
  const outputRoot = normalize(resolve(process.cwd(), root));
  await access(outputRoot);

  const server = createServer(async (request, response) => {
    if (!request.url || !["GET", "HEAD"].includes(request.method ?? "GET")) {
      response.writeHead(405, { allow: "GET, HEAD" });
      response.end();
      return;
    }

    const candidate = resolveRequestPath(outputRoot, request.url, port);
    const file = candidate ? await findStaticFile(candidate) : null;
    if (!file) {
      const notFoundPath = join(outputRoot, "404.html");
      let notFoundBody = "Not found";
      let contentType = "text/plain; charset=utf-8";
      try {
        notFoundBody = await readFile(notFoundPath);
        contentType = contentTypes[".html"];
      } catch {
        // The plain-text fallback keeps the local server usable after a partial export.
      }
      response.writeHead(404, { "cache-control": "no-store", "content-type": contentType });
      response.end(request.method === "HEAD" ? undefined : notFoundBody);
      return;
    }

    const body = await readFile(file);
    response.writeHead(200, {
      "cache-control": "no-store",
      "content-type": contentTypes[extname(file)] ?? "application/octet-stream",
    });
    response.end(request.method === "HEAD" ? undefined : body);
  });

  await new Promise((resolveListening, reject) => {
    server.once("error", reject);
    server.listen(port, "127.0.0.1", resolveListening);
  });

  return {
    baseURL: `http://127.0.0.1:${port}`,
    close: () => new Promise((resolveClose, reject) => {
      server.close((error) => error ? reject(error) : resolveClose());
    }),
  };
}

async function runFromCommandLine() {
  const port = Number.parseInt(process.env.PORT ?? "4173", 10);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("PORT 必须是 1 到 65535 之间的整数。");
  }

  const root = process.env.AUREN_STATIC_ROOT ?? "dist/client";
  const local = await startLocalServer({ port, root });
  console.log(`\nAUREN 已在本地运行：${local.baseURL}`);
  console.log("保持此窗口开启；按 Ctrl+C 停止。\n");

  const stop = async () => {
    await local.close();
    process.exit(0);
  };
  process.once("SIGINT", stop);
  process.once("SIGTERM", stop);
}

const isMain = process.argv[1]
  && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url));

if (isMain) {
  runFromCommandLine().catch((error) => {
    console.error(`\n无法启动 AUREN 本地站点：${error.message}`);
    console.error("请先运行 npm run local 重新生成本地站点。\n");
    process.exitCode = 1;
  });
}
