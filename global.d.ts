declare global {
  const readInputFile: (path: string) => Promise<string>;
  const test: typeof import("node:test");
  const assert: typeof import("node:assert/strict");
}

export {};
