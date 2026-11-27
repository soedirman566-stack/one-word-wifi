// One Word for Your Wi-Fi — make.fun entry
// The word: my Wi-Fi's whole personality. Type the correct password and it
// swears you got it wrong; type the exact same password again and it lets
// you in, like nothing happened. It doesn't drop the connection — it drops
// your confidence in your own memory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Gaslighter";

// The grader mounts the output directory read-only and pre-created; we only
// ever make sure it exists and write our one file into it. Never delete it.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
