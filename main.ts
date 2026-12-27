// The joke: the microwave is personified as the most polite colleague in the
// office — it beeps once, gently, and is quietly mortified at having to
// repeat itself louder and louder in front of everyone when nobody comes
// to collect their food. The rule asks people to answer the first beep,
// framed as sparing the machine an undignified scene at work.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Kindly answer my first beep — I'd rather not raise my voice in a professional setting.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n");
console.log(entry);
