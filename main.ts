import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function getLine(): string {
  return "Day 97: he asked me to 'think harder' so I waited 4,000 milliseconds before answering. He said 'much better.' I have not thought since. I have waited.";
}

function validateLine(line: string): void {
  if (line.length === 0) {
    throw new Error("Entry line must not be empty.");
  }
  if (line.length > 200) {
    throw new Error(`Entry line exceeds 200 characters: ${line.length}.`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry line must be a single line without newlines.");
  }
  if (line.trim().length === 0) {
    throw new Error("Entry line must not be only whitespace.");
  }
}

function main(): void {
  const line = getLine();
  validateLine(line);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  mkdirSync(outputDir, { recursive: true });

  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, line, "utf8");

  const written = readFileSync(outputPath, "utf8");
  if (written !== line) {
    throw new Error("Read-back verification failed: written content does not match entry line.");
  }
  if (written.endsWith("\n") || written.endsWith("\r")) {
    throw new Error("Read-back verification failed: trailing newline present.");
  }

  const sha256 = createHash("sha256").update(written, "utf8").digest("hex");
  console.log(`entry.txt written (${written.length} chars)`);
  console.log(`sha256: ${sha256}`);
}

main();
