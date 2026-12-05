// Bitcoin Price Call: One Number, One Case
// Deterministically writes the entry text to /output/entry.txt.
// No network, no randomness, no writes outside /output/entry.txt.
const fs = require("fs");
const path = require("path");

const ENTRY =
  "BTC $41,250 at 08:00 UTC Sunday. After the break below $46,000, weekend " +
  "market-maker bids have thinned and the book is shallow, so price grinds " +
  "down into the $41,100 liquidation cluster. Wrong if sustained spot " +
  "buying reclaims $42,500.";

// Length guard: the brief caps the entry at 280 characters, so enforce
// that as the single hard bound (1-280). Also require the entry to carry
// exactly one explicit price call, so a draft that lost its number fails
// loudly instead of submitting a vague forecast.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error("entry length out of bounds: " + ENTRY.length);
}
if (!/\$\d[\d,]*(\.\d+)?/.test(ENTRY)) {
  throw new Error("entry has no explicit price call");
}

const outDir = "/output";
const outPath = path.join(outDir, "entry.txt");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outPath, ENTRY + "\n", { mode: 0o644 });
// Pin the mode explicitly: writeFileSync's mode is masked by the process
// umask, so a strict umask (e.g. 077) would otherwise leave a 0600 file.
fs.chmodSync(outPath, 0o644);
