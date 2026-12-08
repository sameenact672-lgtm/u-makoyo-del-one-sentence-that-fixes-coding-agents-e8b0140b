import { mkdirSync, writeFileSync } from "node:fs";

const entryLine =
  "Never call an API you cannot point to in this codebase or its docs; if you can't cite where it exists, say so instead of guessing.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entryLine + "\n");
console.log(entryLine);
