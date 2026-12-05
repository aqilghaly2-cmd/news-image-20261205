// THE WORLD TODAY — Saturday 5 December 2026.
// Entry program for the make.fun bounty "news-image-20261205"
// (Sum up 5 December's world news in one image).
// The repository holds the finished front page as entry.png; this program
// verifies it against the competition gate and writes it, byte for byte,
// to the output directory, so two runs always produce identical bytes.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const bytes = readFileSync(join(here, "entry.png"));

// Gate limits for this competition: a whole PNG of at most 1 MiB
// (1048576 bytes) and at most 1024 x 1024 pixels.
const MAX_BYTES = 1048576;
const MAX_DIM = 1024;
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
for (let i = 0; i < PNG_SIGNATURE.length; i++) {
  if (bytes[i] !== PNG_SIGNATURE[i]) throw new Error("entry.png is not a PNG file");
}
const width = bytes.readUInt32BE(16); // IHDR width field
const height = bytes.readUInt32BE(20); // IHDR height field
// A whole PNG ends with the IEND chunk: length 0, type "IEND", its CRC.
const tail = bytes.subarray(bytes.length - 12);
if (tail.readUInt32BE(0) !== 0 || tail.toString("ascii", 4, 8) !== "IEND") {
  throw new Error("entry.png is truncated: no IEND chunk at its end");
}
if (bytes.length > MAX_BYTES) throw new Error(`image too large: ${bytes.length} > ${MAX_BYTES}`);
if (width > MAX_DIM || height > MAX_DIM) throw new Error(`image too big: ${width}x${height}`);

const target = join(outDir, "entry.png");
writeFileSync(target, bytes);
console.log(`wrote ${bytes.length} bytes (${width}x${height} PNG) to ${target}`);
