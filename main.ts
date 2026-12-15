// The 5 A.M. Alarm Clock Text-Off — entry writer.
// Writes one alarm-clock text to entry.txt. No deps, no network, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The twist: the alarm pre-announced the owner to trainer Marco at 4:58, so the
// appointment is already downstairs and the alarm itself is exempt from going.
const ENTRY =
  "Morning! At 4:58 I told your trainer Marco you're awake and delighted. He's downstairs with a whistle, so one of us has to go.";

function guard(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (!text.endsWith(".")) {
    throw new Error("entry must end with a period");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  // Gate counts characters; also fail loudly if UTF-8 encoding ever drifts
  // from the plain-ASCII line this campaign was funnelled with.
  if (Buffer.byteLength(text, "utf8") !== text.length) {
    throw new Error("entry must stay plain ASCII for this campaign");
  }
}

guard(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${ENTRY.length} chars) to ${outDir}`);
