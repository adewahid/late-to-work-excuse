// One-line excuse for being late to work.
// The joke is built in three beats: a stuck lift, a captive-audience
// crypto pitch, and the confession that the pitch actually worked.
// Keeping it deadpan and boss-sendable makes the last words land harder.
import { mkdirSync, writeFileSync } from "node:fs";

// Revision: the first draft trailed off with "and somehow I now own
// some of it", which buried the punchline. Ending the setup with a full
// stop and letting "I now own some." stand alone is funnier and shorter.
const excuse =
  "Sorry, the lift stopped between floors and the man beside me chose that exact moment to pitch his crypto startup. I now own some.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
