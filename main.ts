// CSV column count: one integer per input line, the number of fields.
// A comma outside double quotes separates fields. A double quote toggles
// the quoted flag wherever it stands, except that a doubled double quote
// while inside quotes is one literal quote and leaves the flag on. An
// unclosed quote keeps the flag on to the end of its line; the next line
// starts with the flag off. An empty line has one field.
const fs = require("fs");
const path = require("path");

function countFields(data) {
  const counts = [];
  let fields = 1;
  let quoted = false;
  for (let i = 0; i < data.length; i++) {
    const b = data[i];
    if (b === 10) {
      // LF ends the line; nothing else does.
      counts.push(fields);
      fields = 1;
      quoted = false;
    } else if (b === 34) {
      if (quoted && data[i + 1] === 34) {
        i++; // doubled quote inside quotes: literal, flag stays on
      } else {
        quoted = !quoted;
      }
    } else if (b === 44 && !quoted) {
      fields++;
    }
  }
  if (data.length > 0 && data[data.length - 1] !== 10) {
    counts.push(fields);
  }
  return counts;
}

function main() {
  const inputDir = fs.existsSync("/input") ? "/input" : "input";
  const outputDir = fs.existsSync("/output") ? "/output" : "output";
  const names = fs
    .readdirSync(inputDir, { withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .sort();
  const name = names.find((n) => n.endsWith(".in")) || names[0];
  if (!name) {
    throw new Error("no input file in " + inputDir);
  }
  const data = fs.readFileSync(path.join(inputDir, name));
  const counts = countFields(data);
  fs.mkdirSync(outputDir, { recursive: true });
  const outName = name.endsWith(".in") ? name.slice(0, -3) + ".out" : name + ".out";
  const text = counts.length > 0 ? counts.join("\n") + "\n" : "";
  fs.writeFileSync(path.join(outputDir, outName), text);
}

main();
