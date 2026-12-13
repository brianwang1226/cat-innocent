import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One image: the cat is innocent — a serene cat beside the tipped pot
// it definitely did not knock over. The picture ships with the repo as
// entry.png (1024x683, 326,124 bytes, under the 1 MiB cap); this program
// writes it to the output directory as entry.png.
const here = dirname(fileURLToPath(import.meta.url));
const png = readFileSync(join(here, "entry.png"));
if (png.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a") {
  throw new Error("entry.png is not a PNG file");
}
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.png"), png);
