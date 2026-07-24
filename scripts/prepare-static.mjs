import { cpSync, existsSync, rmSync } from "node:fs";

if (existsSync("dist")) {
  rmSync("dist", { recursive: true, force: true });
}

if (!existsSync("out")) {
  throw new Error("Next static export did not produce an out directory.");
}

cpSync("out", "dist", { recursive: true });
