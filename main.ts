// First $1,000 Playbook — make.fun program/v1 entry.
// Writes one short plan (1-900 UTF-8 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Deterministic, no network, no model calls,
// Node standard library only.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const PLAN = [
  "Today, list 60 local plumbers, roofers and landscapers from Google Maps",
  "whose websites are broken or missing. A free AI coding agent builds live",
  "one-page preview sites on free hosting, with local copy, click-to-call",
  "buttons and quote forms, plus short outreach texts. Text each owner",
  "their own live preview; trade owners pay $275 each for the site on",
  "their own domain. Startup cost is $0: free agent tiers, your phone,",
  "Gmail, Zelle or Square. Days 1-2: call and text all 60 owners; expect",
  "56 noes and land 4 buyers. Days 3-6: finish and launch the 4 sites.",
  "Math: 4 x $275 = $1,100. Take 50% upfront and 50% on delivery via",
  "Zelle ($0 fee, $1,100 net) or Square instant transfer (about $53 in",
  "fees, $1,047 net). Even 3 buyers plus one $175 rush-launch add-on",
  "still clears $1,000. Cash lands in your bank by Day 7.",
].join(" ");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const chars = [...PLAN].length;
if (chars < 1 || chars > 900) {
  throw new Error(`plan must be 1-900 characters, got ${chars}`);
}
await mkdir(outDir, { recursive: true });
await writeFile(join(outDir, "entry.txt"), PLAN, "utf8");
// Verify the round trip: what landed on disk must be exactly the plan,
// 1-900 characters, or the run fails loudly instead of shipping a bad entry.
const written = await readFile(join(outDir, "entry.txt"), "utf8");
const writtenChars = [...written].length;
if (writtenChars !== chars) {
  throw new Error(`wrote ${writtenChars} characters, expected ${chars}`);
}
console.log(`wrote entry.txt (${chars} characters) to ${outDir}`);
