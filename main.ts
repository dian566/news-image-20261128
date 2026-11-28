// Entry for news-image-20261128: place the rendered poster where the
// grader reads it. The image is fixed at build time; this program only
// copies it to the output directory, so both runs write identical bytes.
// Before copying it validates the file is a whole PNG within the bounty
// limits (<=1 MiB, <=1024x1024), so a truncated or oversized image fails
// loudly instead of silently entering as an invalid entry.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PNG_SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
const MAX_BYTES = 1048576;
const MAX_DIMENSION = 1024;

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const src = join(here, "entry.png");

const size = statSync(src).size;
if (size > MAX_BYTES) throw new Error(`entry.png is ${size} bytes, over the 1 MiB limit`);
const bytes = readFileSync(src);
if (!bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
  throw new Error("entry.png is not a PNG");
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
  throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 limit`);
}
// A whole PNG ends with the 12-byte IEND chunk (length 0, "IEND", CRC
// 0xAE426082). Reject a truncated file that happens to have a valid header.
const IEND = Buffer.from([0, 0, 0, 0, 73, 69, 78, 68, 174, 66, 96, 130]);
if (!bytes.subarray(bytes.length - 12).equals(IEND)) {
  throw new Error("entry.png is truncated: missing IEND trailer");
}
mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "entry.png"));
