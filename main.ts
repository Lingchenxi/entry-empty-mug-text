// First entry for the empty mug text contest.
// A lowercase hi makes it feel like a real text.
// Three p.m. check-in sets the afternoon slump.
// Empty mug versus full spreadsheet is the contrast.
// Only one of us can fix that invites action.
// The mug sounds dry rather than begging loudly.
// Office detail keeps the voice specific and small.
// Ninety characters sits safely under the cap.
// No explanation follows the single text message.
// Runner-up kettle line lost on relatability here.
// Revision pass alpha: spreadsheet contrast kept.
// Revision pass beta: fix-that ending locked in.
// Author note one: final line chosen for round one.
// Author note two: no extra clause will be added.
// Edit alpha this session: spreadsheet ending confirmed.
// Edit beta this session: final line ready to ship.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "hi. 3 p.m. check-in: I am empty, your spreadsheet is not, and only one of us can fix that.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
