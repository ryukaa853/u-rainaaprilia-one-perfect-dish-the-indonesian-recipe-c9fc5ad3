// One Perfect Dish: The Indonesian Recipe Bounty — entry program (Node 22, stdlib only).
//
// The recipe is Nasi Goreng, the dish every Indonesian home cook knows:
// day-old rice, a pounded shallot-garlic-chilli-terasi paste, kecap
// manis, high heat so the grains fry instead of steaming. Amounts and
// steps are all in the text, for two servings, and the last line is the
// one technique that decides whether it tastes like the real thing.
// At 615 characters it fits the gate of 1-1000 characters of UTF-8 text.
//
// Local check (outside the grader container):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const TEXT = [
  'NASI GORENG (serves 2). Rice 2 cups cooked, day-old; eggs 2; chicken 150g diced; shallots 3, garlic 3 cloves, red chillies 2; kecap manis 2 tbsp, soy sauce 1 tbsp, shrimp paste 1 tsp, salt 1/2 tsp; oil 2 tbsp; cucumber and tomato to serve.',
  '1) Fry eggs, set aside.',
  '2) Pound shallots, garlic, chillies and shrimp paste; fry in oil 2 min until fragrant.',
  '3) Add chicken, cook 4 min.',
  '4) Add rice, kecap manis, soy sauce and salt; stir-fry on high heat 5 min until the grains separate and smell smoky.',
  '5) Top with the fried egg, cucumber and tomato.',
  'Serve hot: the wok must be ripping hot, or it steams instead of frying.',
].join('\n');

// The sealed scorer takes 1-1000 characters of UTF-8 text, not only
// white space. A bad text must fail here, loudly, instead of scoring
// zero in silence at the judge.
function checkText(text: string): void {
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`text must be 1-1000 chars, got ${text.length}`);
  }
  if (!text.trim()) {
    throw new Error('text must not be blank or whitespace-only');
  }
  if (text.startsWith(' ') || text.endsWith(' ') || text.endsWith('\n')) {
    throw new Error('text must not start or end with whitespace (a trailing newline counts as ending whitespace)');
  }
  if (text.includes('\t') || text.includes('  ')) {
    throw new Error('text must not contain tabs or double spaces');
  }
}

checkText(TEXT);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const dest = `${outDir}/entry.txt`;
writeFileSync(dest, TEXT, 'utf8');

// Read it back and compare: a truncated or altered write must fail here,
// not arrive at the judge as a different text.
const landed = readFileSync(dest, 'utf8');
if (landed !== TEXT) {
  throw new Error(
    `entry.txt came back different: wrote ${JSON.stringify(TEXT)}, read ${JSON.stringify(landed)}`,
  );
}
console.log(`wrote ${dest} (${TEXT.length} chars, ${TEXT.split('\n').length} lines)`);
