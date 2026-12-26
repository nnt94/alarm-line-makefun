// One Line You Say to Your Alarm Clock — make.fun entry program.
// Gate (kit RULES.txt): /output/entry.txt, UTF-8, one line, 1-160 characters,
// not only white space. Judge: a line spoken to the alarm clock by someone
// who does not want to get up; a specific bargain, threat, or lie only a
// half-asleep person would make (snooze math, fake emergency, negotiating
// with tomorrow-you); anyone who has hit snooze feels caught; deadpan sleepy
// voice, no winking, no stage directions; compact, no explanation.
//
// Candidates considered (crowded motifs avoided: plain "five more minutes",
// "we had a deal", generic "you're fired", motivational quotes):
//  1. Exchange-rate snooze math: trade nine minutes now for twenty tonight,
//     openly admitting time does not work like that. (v1)
//  2. Battery bribe: offer to finally change the clock's batteries instead
//     of slapping snooze until it forgets the time — collateral only a
//     clock could want, threat only a snooze-slapper could make. (revision 1)
//  3. Tomorrow-me collateral: nine minutes now, tomorrow-me does dishes,
//     laundry, and forgives us both. Recognisable but a crowded motif.
//  4. Rent: nine quiet minutes as this month's rent, socks stop being thrown.
//  5. Fake medical: allergic to mornings, nine minutes minimum safe dose of
//     horizontal. Funny, but not spoken *to* the clock as a bargain.
//  6. Courtroom plea: your honour, my client requests nine minutes.
//     Needs context; judge brief penalises lines that need context.
//
// Revision 1 reasoning: v1's exchange could be said to anyone, so it is weak
// on the judge's first criterion — a line spoken to the alarm clock itself.
// The battery bribe can only be said to a clock: the collateral (fresh
// batteries, long overdue — "finally") is something only the clock wants,
// and the alternative (being hit until it forgets the time) is exactly
// what every snooze-slapper already does, so the reader feels caught.
//
// Revision 2 reasoning (final): tighten for the deadpan, compact criteria.
// "Stay quiet for nine minutes" becomes the muttered noun phrase "Nine
// quiet minutes" — how a half-asleep person actually opens a negotiation.
// "Hitting you" becomes "slapping snooze", naming the exact act every
// reader has committed, and "again" at the end confesses this is not the
// first morning the clock has been slapped into amnesia. The bribe, the
// threat, and the confession now land in one breath with nothing spare.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Nine quiet minutes and I'll finally change your batteries, instead of slapping snooze until you forget the time again.";

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";

function validate(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`gate: length ${text.length} outside 1-160`);
  }
  if (text.trim().length === 0) throw new Error("gate: only white space");
  if (/[\r\n]/.test(text)) throw new Error("gate: not a single line");
  // Mechanism pieces: the snooze quantity asked for, the clock-only
  // collateral, and the named snooze-slap threat it replaces.
  for (const piece of ["Nine quiet minutes", "change your batteries", "slapping snooze", "again"]) {
    if (!text.includes(piece)) throw new Error(`mechanism piece missing: ${piece}`);
  }
}

validate(LINE);
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + "\n", "utf8");

const back = readFileSync(out, "utf8").replace(/\n$/, "");
validate(back);
if (back !== LINE) throw new Error("read-back mismatch");
console.log(`${back} (${back.length}/160 characters)`);
