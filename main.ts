// Robot Baking Bread — entry program.
// The finished picture ships beside this file as entry.png; a run
// simply delivers that picture to the grader's output folder.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const picture = join(repoDir, "entry.png");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const delivered = join(outputDir, "entry.png");

// Refuse to hand over anything the gate would turn away: the picture
// must be a real PNG, exactly 1024x1024, and no larger than 1 MiB.
const gate = { side: 1024, maxBytes: 1_048_576 };
const raw = readFileSync(picture);
const signature = [137, 80, 78, 71, 13, 10, 26, 10];
const problems: string[] = [];
if (raw.length < 24 || signature.some((byte, i) => raw[i] !== byte)) {
  problems.push("entry.png does not start with a PNG signature");
} else {
  const width = raw.readUInt32BE(16);
  const height = raw.readUInt32BE(20);
  if (width !== gate.side || height !== gate.side) {
    problems.push(`entry.png is ${width}x${height}, the gate wants 1024x1024`);
  }
}
if (raw.length > gate.maxBytes) {
  problems.push(`entry.png weighs ${raw.length} bytes, over the 1 MiB cap`);
}
if (problems.length > 0) {
  for (const problem of problems) console.error(problem);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(picture, delivered);
console.log(`delivered ${delivered}`);
