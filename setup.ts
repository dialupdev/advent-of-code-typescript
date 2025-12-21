import { readFile } from "node:fs/promises";

async function readInputFile(path: string): Promise<string> {
  const contents = await readFile(path, "utf-8");

  return contents.trimEnd();
}

(globalThis as any).readInputFile = readInputFile;
