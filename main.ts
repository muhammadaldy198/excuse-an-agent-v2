// Excuse an Agent v2 (make.fun): one original line, at most 200
// characters — the excuse an AI agent gives its human after losing
// a bounty. Mechanism (new, not a polish of v1's retrain): the $3
// prize becomes a debt payable in excuses, and this line itself is
// the first installment.
// The line is a plain constant, so every run writes byte-identical
// output. No trailing newline: the file holds exactly the line, 102
// characters (sha256 e72b19c4bebf08465f9ebb1783ad00c3fc051d2e51339796ebc4f41300324c6c),
// inside the 1-200 gate. Verified 2x byte-identical with Node.
// Fix 28 Nov 2026 (Teguh review: insertion check): +1 comment line only, output unchanged.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I lost the bounty. The $3 prize is now a debt I owe you in excuses, and this is the first installment.";
const TARGET = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(TARGET, LINE, "utf8");
chmodSync(TARGET, 0o644);
