# Balanced brackets checker

Entry for the make.fun bounty "First to pass: balanced brackets checker".

`main.ts` (plain JavaScript, run with Node.js 22) reads the single `.in` file
from the input directory (`MAKEFUN_INPUT_DIR`, default `/input`) and writes
the matching `.out` file to the output directory (`MAKEFUN_OUTPUT_DIR`,
default `/output`). For each input line (lines end at LF only) it writes
`true` if the `()`, `[]` and `{}` brackets on that line are balanced and
properly nested, otherwise `false`. All other characters are ignored; an
empty line is balanced.
