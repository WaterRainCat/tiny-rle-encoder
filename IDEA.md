# Idea

## Algorithm

One regex pass per line does the whole encoding: `/(.)\1*/g` matches each
maximal run of one letter, and the replacement `m.length + c` writes the run
as decimal length + letter (`AAABBC` → `3A2B1C`). Runs are never split and
lengths are never zero-padded, exactly as the brief requires. `String.replace`
with a global regex is linear in the input size — no per-run string copying,
so the 1 MB public big case runs in ~0.23 s, far inside the 5 s cap.

## Golf

- The clear version (explicit loop, run counter, string building) was written
  first and verified against all public examples; the golfed file is the same
  computation expressed as a regex replace.
- `f=require('fs')` without `const` (sloppy-mode CommonJS global), one
  comma-chained expression statement, no intermediate variables beyond the
  input filename and the joined output.
- Output filename derived from the input filename with `slice(0,-2)+'out'`
  (`.in` → `.out`); output directory created with `mkdirSync(...,{recursive:true})`.
- Input is `.trim()`ed once so the trailing newline leaves no phantom empty
  case; the output ends with a single `\n`.

## Equivalence with the clear version

Both versions were run against the full public suite (3 examples, byte-exact
including the trailing newline) and produce identical output on every case;
the golfed version was additionally run twice on the big case with
byte-identical results.
