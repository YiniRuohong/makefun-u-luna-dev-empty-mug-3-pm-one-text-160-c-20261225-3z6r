import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { SENTENCE } from "./sentence.ts";
import { countLine } from "./log.ts";

export function validate(text: string): boolean {
  return text.length >= 1 && text.length <= 199;
}

export function main(): string {
  if (!validate(SENTENCE)) {
    throw new Error("sentence out of bounds: " + SENTENCE.length);
  }
  if (SENTENCE !== SENTENCE.trimEnd()) {
    throw new Error("sentence has trailing whitespace");
  }
  const out = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, SENTENCE, "utf8");
  console.log("wrote", out);
  console.log("length", SENTENCE.length);
  return SENTENCE;
}

main();