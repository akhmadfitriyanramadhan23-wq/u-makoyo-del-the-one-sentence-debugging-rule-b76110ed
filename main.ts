import { mkdirSync, writeFileSync } from "node:fs";

// One-sentence debugging rule: never trust a bare success status.
const ENTRY =
  "When a call returns success but nothing changed, diff the rows it should have touched before and after and log the version on every write: a 200 with no version bump means the write never landed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
