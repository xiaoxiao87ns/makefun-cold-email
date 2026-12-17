import * as fs from 'node:fs';
import * as path from 'node:path';

// Final v2 (revised after v1 run) — see docs/candidates.md.
// Changes: trigger slot replaces the repeated "I noticed", value line carries
// one proof point, CTA is a single 15-minute choice, follow-up is one bump
// line plus an easy opt-out. Reusable cold email formula.
const ENTRY = `COLD EMAIL FORMULA — fill the brackets, send as-is

SUBJECT (pick one):
1) Quick idea for [Company]
2) [First name] + [Company] + [trigger]
3) How [Company] handles [pain]?

OPENER (personalization template):
Hi [First name] — [Company] just [trigger: hired / raised / launched / posted a role]. That usually brings [pain], which is why I am writing.

VALUE (one line + proof):
[Product] helps [similar company] [outcome] without [old workaround] — see [metric/customer].

CTA (one clear ask):
Open to 15 minutes Thursday or Friday? I will bring a 2-minute [Company]-specific example.

FOLLOW-UP (Day 3 bump):
[First name] — floating this up. Want the example, or should I close the loop?
— [Your name], [Title], [Company] | P.S. Not relevant? Reply "no" and I will go quiet.`;

function assertValid(text: string): void {
  if (text.trim().length === 0) {
    throw new Error('entry must not be all whitespace');
  }
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`entry length ${text.length} outside 1-1000 characters`);
  }
}

assertValid(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || path.join(process.cwd(), 'output');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), ENTRY + '\n', 'utf8');
console.log(`wrote entry.txt (${ENTRY.length} chars)`);
