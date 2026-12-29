// Balanced brackets checker.
// Reads the single .in file from the input directory and writes the matching
// .out file to the output directory: one lowercase true/false line per input
// line, saying whether (), [] and {} on that line are balanced and properly
// nested. Every other byte is ignored. Lines end at LF only.
const fs = require('node:fs');
const path = require('node:path');

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const inName = fs.readdirSync(inputDir).find((n) => n.endsWith('.in'));
if (!inName) process.exit(0);
const id = inName.slice(0, -3);
const data = fs.readFileSync(path.join(inputDir, inName));

const LF = 10;
const match = { 41: 40, 93: 91, 125: 123 }; // ) -> (, ] -> [, } -> {
const out = [];
const stack = [];
let ok = true;

function endLine() {
  out.push(ok && stack.length === 0 ? 'true\n' : 'false\n');
  stack.length = 0;
  ok = true;
}

for (let i = 0; i < data.length; i++) {
  const b = data[i];
  if (b === LF) {
    endLine();
  } else if (b === 40 || b === 91 || b === 123) {
    if (ok) stack.push(b);
  } else if (b === 41 || b === 93 || b === 125) {
    if (ok && stack.pop() !== match[b]) ok = false;
  }
}
// Input files end with a trailing LF, so every line was closed above. If a
// file ever lacked it, the final partial line still gets its answer.
if (data.length > 0 && data[data.length - 1] !== LF) endLine();

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, id + '.out'), out.join(''));
