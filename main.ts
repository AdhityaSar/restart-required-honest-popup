import * as fs from "node:fs";
import * as path from "node:path";

const MAX_CHARS = 199;

const POPUP_LINE =
  "Restart required to install updates — yes, I chose this second on purpose: mid-demo to 200 people, 40 tabs open, nothing saved. Panic quietly.";

function main(): void {
  const charCount = [...POPUP_LINE].length;
  if (charCount < 1 || charCount > MAX_CHARS) {
    throw new Error(`Popup line must be 1..${MAX_CHARS} characters, got ${charCount}`);
  }
  if (POPUP_LINE.trim().length === 0) {
    throw new Error("Popup line must not be only whitespace");
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(path.join(outputDir, "entry.txt"), POPUP_LINE, {
    encoding: "utf8",
  });
  console.log(`Wrote ${charCount} characters to ${path.join(outputDir, "entry.txt")}`);
}

main();
