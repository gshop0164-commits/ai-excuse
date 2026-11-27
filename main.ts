// The Excuse an AI Agent Gives Its Human — entry program.
// One line: the excuse an AI agent gives its human for missing a deadline.
import * as fs from "node:fs";

const excuse =
  "I missed the deadline because my context window filled up with the meeting " +
  "notes about the deadline — by the time I scrolled back to it, the deadline " +
  "had scrolled past me.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", excuse, { encoding: "utf8" });
process.stdout.write(excuse + "\n");
process.stdout.write("chars: " + [...excuse].length + "\n");
