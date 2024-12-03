// https://adventofcode.com/2024/day/3

function part1(input: string): number {
  return [...input.matchAll(/mul\((\d{1,3}),(\d{1,3})\)/g)]
    .map(match => Number(match[1]) * Number(match[2]))
    .reduce((a, b) => a + b);
}

function part2(input: string): number {
  let total = 0;
  let enabled = true;

  [...input.matchAll(/mul\((\d{1,3}),(\d{1,3})\)|do\(\)|don\'t\(\)/g)].forEach(match => {
    if (match[0] === "do()") {
      enabled = true;
    } else if (match[0] === "don't()") {
      enabled = false;
    } else if (enabled) {
      total += Number(match[1]) * Number(match[2]);
    }
  });

  return total;
}

const input = (await Bun.file("../_input/2024/03.txt").text()).trimEnd();

if (import.meta.env.NODE_ENV === "test") {
  const { test, expect } = await import("bun:test");

  test("part 1", () => expect(part1(input)).toBe(174960292));
  test("part 2", () => expect(part2(input)).toBe(56275602));
} else {
  console.log("part 1:", part1(input));
  console.log("part 2:", part2(input));
}
