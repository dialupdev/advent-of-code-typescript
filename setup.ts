import { readFile } from "node:fs/promises";
import test from "node:test";
import assert from "node:assert/strict";

async function readInputFile(path: string): Promise<string> {
  const contents = await readFile(path, "utf-8");

  return contents.trimEnd();
}

(globalThis as any).readInputFile = readInputFile;
(globalThis as any).test = test;
(globalThis as any).assert = assert;
