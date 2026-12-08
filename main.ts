// One-Shot TypeScript Prompt Formula — make.fun entry
// Writes the reusable prompt formula to /output/entry.txt.
// Deterministic: pure string, no network, no randomness, no time.
import { mkdirSync, writeFileSync } from "node:fs";

const LINES: string[] = [
  "You are a senior TypeScript engineer. Build [APP] on [STACK] in one pass.",
  "NON-NEGOTIABLE: strict mode on; no `any`, `as` casts, `// @ts-ignore`, or `!`; every function typed in and out; every error handled — no silent catch, no unhandled rejection; no TODOs, stubs, or dead code.",
  "NO GUESSING: verify each library call in the installed types or docs — never invent an API, import, or config.",
  "TESTS: unit-test every pure function and edge case; one happy-path test per feature.",
  "GATE: run `npm run build`, `npm run lint`, `npm test`; fix every failure yourself — never deliver a red gate.",
  "PROOF before 'done': build clean, lint clean, tests green, `tsc --noEmit` zero errors; then list each command, its result, and one line per feature: what it does and how you tested it.",
  "UNCLEAR? Pick the safest reading, note it in one line, keep building.",
  "VARIANTS: minimal — skip TESTS for a spike; strict — add `noUncheckedIndexedAccess` and property tests for all validators.",
];

const entry = LINES.join("\n") + "\n";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
