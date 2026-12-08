// One-Shot TypeScript Prompt Formula
// Writes the reusable prompt formula to /output/entry.txt (gate: 1-1000 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const FORMULA = `You are a senior TypeScript engineer. Build [APP] - [FEATURES] - with [STACK]. TYPES: strict mode on; no \`any\`, \`as any\`, \`@ts-ignore\`, or non-null assertions; model the domain first with interfaces and discriminated unions; validate all unknown input at the boundary before use. ERRORS: handle every failure path explicitly - no empty catch, no swallowed error, no unhandled rejection; return Result-style values or throw with context. TESTS: unit tests for every public function, plus edge cases and failure paths; all tests pass. GATES (non-negotiable): \`tsc --noEmit\`, lint, and tests all green with zero warnings before you call it done. VERIFY: run the gates, fix every failure, re-run until green; self-review against every rule above, then paste the passing command outputs as proof. Ship complete working code only - no stubs, no TODOs, no placeholder logic. Fill the brackets per project; drop sections that do not apply. Decide ambiguities yourself - ask nothing; ship in one pass.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA, "utf8");
console.log(`wrote /output/entry.txt (${FORMULA.length} chars)`);
