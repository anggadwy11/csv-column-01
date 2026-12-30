# CSV Column Count

![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78.svg)
![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/anggadwy11/csv-column-01/rank.svg)
![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/anggadwy11/csv-column-01/reward.svg)

Entry for the make.fun bounty [First to pass: CSV column count](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78).

`main.ts` (plain JavaScript, run by Node.js) reads the one file in `/input`
and writes `/output/<id>.out`: one integer per input line, the number of
CSV fields on that line.

The scanner, taken to the letter:

- A comma outside double quotes separates fields; the field count is one
  more than the outside-quote commas, so an empty line has one field.
- A double quote toggles the quoted flag wherever it stands, not only at
  the start of a field.
- A doubled double quote while inside quotes is one literal quote and
  leaves the flag on.
- An unclosed quote keeps the flag on to the end of its line; the next
  line starts with the flag off.
- A line ends at an LF and nowhere else.

The scan is a single pass over the input bytes, so the largest allowed
file (12,000,000 bytes) runs in well under a second. It passes every
public example in the kit byte for byte, including the 12 MB practice
file and the 500,000-line file.

MIT licensed; see `LICENSE`.
