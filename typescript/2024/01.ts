// https://adventofcode.com/2024/day/1

function createLists(input: string): [number[], number[]] {
  const left = [];
  const right = [];

  input.split("\n").forEach(line => {
    const [a, b] = line.split(/\s+/);

    left.push(parseInt(a, 10));
    right.push(parseInt(b, 10));
  });

  return [left, right];
}

function part1(input: string): number {
  const [left, right] = createLists(input);

  left.sort((a, b) => a - b);
  right.sort((a, b) => a - b);

  return left.map((a, i) => Math.abs(right[i] - a)).reduce((a, b) => a + b);
}

function part2(input: string): number {
  const [left, right] = createLists(input);

  const frequencyMap = new Map<number, number>();

  right.forEach(b => {
    let entry = frequencyMap.get(b);

    if (!entry) {
      entry = 0;
    }

    frequencyMap.set(b, ++entry);
  });

  return left.map(a => a * (frequencyMap.get(a) || 0)).reduce((a, b) => a + b);
}

const input = (await Bun.file("../_input/2024/01.txt").text()).trimEnd();

if (import.meta.env.NODE_ENV === "test") {
  const { test, expect } = await import("bun:test");

  test("part 1", () => expect(part1(input)).toBe(1197984));
  test("part 2", () => expect(part2(input)).toBe(23387399));
} else {
  console.log("part 1:", part1(input));
  console.log("part 2:", part2(input));
}
