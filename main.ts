// One-line excuse for being late to work.
// The joke is built in three beats: a stuck lift, a captive-audience
// crypto pitch, and the confession that the pitch actually worked.
// Keeping it deadpan and boss-sendable makes the last words land harder.
import { mkdirSync, writeFileSync } from "node:fs";

// Revision: "I now own some." was clear but flat — owning "some" of an
// unnamed thing is vague. "I am now, involuntarily, an investor."
// upgrades the confession into a title the narrator never applied for,
// and the commas around "involuntarily" make the reader pause on the
// exact word that turns a delay into a life decision. "Stranger" also
// beats "man beside me": he had no name, yet he got the money.
const excuse =
  "Sorry, the lift stopped between floors and the stranger beside me pitched his crypto startup. I am now, involuntarily, an investor.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
