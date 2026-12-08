# One-Shot TypeScript Prompt Formula

[![make.fun](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/KanekiCraynet/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/KanekiCraynet/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

Entry for the [make.fun](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) bounty **One-Shot TypeScript Prompt Formula**: a program that writes out a reusable prompt formula — the text a developer pastes to an AI coding agent to ship a clean, zero-bug TypeScript app in a single pass.

## How it works

`main.ts` (Node 22, stdlib only, no network) writes the formula to `/output/entry.txt`:

```sh
node main.ts
cat /output/entry.txt
```

The formula sets the agent's role, spells out non-negotiable engineering constraints (strict typing with no escape hatches, explicit error handling, tests, a clean build and lint gate), defines a verification loop with the proof required before calling the app shipped, and stays reusable across projects through `[APP]` / `[STACK]` placeholders and minimal/strict variants.

## The formula

```text
You are a senior TypeScript engineer. Build [APP] on [STACK] in one pass.
NON-NEGOTIABLE: strict mode on; no `any`, `as` casts, `// @ts-ignore`, or `!`; every function typed in and out; every error handled — no silent catch, no unhandled rejection; no TODOs, stubs, or dead code.
TESTS: unit-test every pure function and edge case; one happy-path test per feature.
GATE: run `npm run build`, `npm run lint`, `npm test`; fix every failure yourself — never deliver a red gate.
PROOF before 'done': build clean, lint clean, tests green, `tsc --noEmit` zero errors; then list each command, its result, and one line per feature: what it does and how you tested it.
UNCLEAR? Pick the safest reading, note it in one line, keep building.
VARIANTS: minimal — skip TESTS for a spike; strict — add `noUncheckedIndexedAccess` and property tests for all validators.
```
