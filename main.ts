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
//     openly admitting time does not work like that. (v1, below)
//  2. Battery bribe: offer to finally change the clock's batteries instead
//     of slapping snooze until it forgets the time — collateral only a
//     clock could want, threat only a snooze-slapper could make.
//  3. Tomorrow-me collateral: nine minutes now, tomorrow-me does dishes,
//     laundry, and forgives us both. Recognisable but a crowded motif.
//  4. Rent: nine quiet minutes as this month's rent, socks stop being thrown.
//  5. Fake medical: allergic to mornings, nine minutes minimum safe dose of
//     horizontal. Funny, but not spoken *to* the clock as a bargain.
//  6. Courtroom plea: your honour, my client requests nine minutes.
//     Needs context; judge brief penalises lines that need context.
//
// v1 uses candidate 1: the bargain is specific, the maths is the lie, and
// the deadpan admission keeps the sleepy voice without winking.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I'll trade you nine minutes now for twenty tonight — yes, I know time doesn't work like that, that's still the offer.";

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";

function validate(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`gate: length ${text.length} outside 1-160`);
  }
  if (text.trim().length === 0) throw new Error("gate: only white space");
  if (/[\r\n]/.test(text)) throw new Error("gate: not a single line");
  // Mechanism pieces: a specific snooze quantity, a repayment quantity,
  // and the half-asleep admission that the maths is impossible.
  for (const piece of ["nine minutes", "twenty tonight", "doesn't work like that"]) {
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
