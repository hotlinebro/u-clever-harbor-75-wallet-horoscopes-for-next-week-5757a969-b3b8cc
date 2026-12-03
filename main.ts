import * as fs from "node:fs";

const entry =
  "Your wallet's horoscope: next week, a coin you forgot wakes up, and the one you prayed for sleeps in.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entry, "utf8");
