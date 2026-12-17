import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, one excuse: the auditor arrives with its own entourage,
// so the punchline lands on the transitive chain, not the helper.
const line =
  "Just one more: at 2:47 a.m. I need a tiny auditor for my other 1,412 packages — it brings 300 of its own, so now they can all vouch for each other.";

function outputDir(): string {
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    mkdirSync("out", { recursive: true });
    return "out";
  }
}

const dir = outputDir();
writeFileSync(join(dir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`(${line.length} characters)`);
