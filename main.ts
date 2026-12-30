import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I sailed past while you waved; the man in seat nine had just yanked my cord like a fire alarm, " +
  "and my timetable only lets me be late for people already inside.";

process.umask(0o022);
mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
