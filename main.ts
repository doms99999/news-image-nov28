// news-image-20261128 — "THE WORLD IN ONE DAY": Saturday 28 November 2026.
// The poster is pre-rendered (see render28.py in the workspace) and this
// program copies it to the output directory, deterministically.
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const src = join(here, "entry.png");
if (!existsSync(src)) {
  throw new Error("entry.png is missing from the repository");
}
mkdirSync(out, { recursive: true });
copyFileSync(src, join(out, "entry.png"));
const bytes = statSync(join(out, "entry.png")).size;
if (bytes > 1048576) {
  throw new Error(`entry.png is ${bytes} bytes, over the 1 MiB limit`);
}
