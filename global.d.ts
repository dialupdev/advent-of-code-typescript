declare global {
  const test: typeof import("bun:test").test;
  const expect: typeof import("bun:test").expect;
}

export {};
