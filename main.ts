import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late — my five alarms unionized overnight, negotiated a later start, and I was outvoted.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
