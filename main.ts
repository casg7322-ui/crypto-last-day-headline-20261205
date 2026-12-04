// The Headline From Crypto's Last Day — one newspaper headline, written to
// $MAKEFUN_OUTPUT_DIR/entry.txt and nowhere else. No network, no other writes,
// deterministic: every run produces byte-identical output.
//
// Run: MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const HEADLINE = "Crypto's Last Exchange Halts Customer Withdrawals, Citing Tradition";

// Gate self-check: UTF-8 text of 1-200 characters, a single line, not only
// whitespace. Code points are counted with the string iterator so astral
// characters would count once, matching the gate's character limit.
const codePoints = [...HEADLINE].length;
if (codePoints < 1 || codePoints > 200) {
  throw new Error(`headline must be 1-200 characters, got ${codePoints}`);
}
if (HEADLINE.includes('\n') || HEADLINE.includes('\r')) {
  throw new Error('headline must be a single line with no newline characters');
}
if (HEADLINE.trim().length === 0) {
  throw new Error('headline must not be only whitespace');
}
if (HEADLINE !== HEADLINE.trim()) {
  throw new Error('headline must not have leading or trailing whitespace');
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
const entryPath = join(out, 'entry.txt');
writeFileSync(entryPath, HEADLINE, 'utf8');

// Read the file back and prove the bytes on disk are exactly the headline
// that passed the checks above — no truncation, no added newline.
const written = readFileSync(entryPath, 'utf8');
if (written !== HEADLINE) {
  throw new Error('entry.txt on disk does not match the checked headline');
}
