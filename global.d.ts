declare global {
  const readInputFile: (path: string) => Promise<string>;
  const test: typeof import("bun:test").test;
  const expect: typeof import("bun:test").expect;
}

export {};
