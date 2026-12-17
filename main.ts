// World's Worst Alarm Clock: Wake the Cat
// The entry is a single caption-free image shipped beside this program.
// This program copies it, byte for byte, to the grader's output path.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

// The image normally sits next to main.ts; fall back to the working
// directory in case the harness launches the program from the repo root
// with the script copied elsewhere.
const candidates = [join(here, "entry.png"), join(process.cwd(), "entry.png")];
const source = candidates.find((path) => existsSync(path));

if (!source) {
  throw new Error("entry.png not found next to main.ts or in the working directory");
}

// Fail loudly rather than ship a broken picture: the gate wants a whole
// PNG of at most 1 MiB, so check the signature and size before copying.
const pngSignature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const head = readFileSync(source).subarray(0, pngSignature.length);
if (!pngSignature.every((byte, index) => head[index] === byte)) {
  throw new Error("entry.png does not start with a PNG signature");
}
if (statSync(source).size > 1024 * 1024) {
  throw new Error("entry.png is over the 1 MiB gate limit");
}

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, "entry.png"));
