import * as fs from "node:fs";
import * as path from "node:path";

// The First $1,000 Playbook (v2): a 7-day Google Business Profile
// cleanup plan for local shops, with the arithmetic shown and a
// reversal at the end. Gate: entry must be 1-900 characters.
const LIMIT = 900;

const segments: string[] = [
  "Day 1: pick one job local shops already pay for: fixing their Google Business Profile. Wrong hours, no photos, no posts, unanswered reviews.",
  "Day 2: the agent audits 30 nearby shops and builds a before/after page for the 10 worst.",
  "Days 3-4: the agent drafts one short message per owner from their own profile; you send it on Facebook or WhatsApp: $40 cleanup plus $25 a week for posts, first week half price.",
  "A 30% reply rate is 3 yeses, $60 each upfront, $180 in by day 4, paid by card.",
  "Days 5-6: the agent fixes hours, uploads 5 photos, answers reviews, schedules 3 posts per shop.",
  "Day 7: offer each shop a $230 three-month package; 2 of the 3 take it, $460.",
  "That is $640, still short.",
  "The twist: the last $360 came from a cafe owner who said no on day 3, then watched his rival jump to the top of Google Maps and came back for a $360 six-month deal.",
  "Total: $1,000 in 7 days. Startup cost: $0.",
];

const plan = segments.join(" ");

function check(text: string): void {
  if (text.length < 1 || text.length > LIMIT) {
    throw new Error(`entry must be 1-${LIMIT} characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

check(plan);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), plan, "utf8");
