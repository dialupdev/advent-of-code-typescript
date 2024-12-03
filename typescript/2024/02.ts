// https://adventofcode.com/2024/day/2

function checkPair(a: number, b: number, lastDiffSign: number): [boolean, number] {
  const diff = a - b;

  const diffSign = Math.sign(diff);

  if (lastDiffSign && diffSign !== lastDiffSign) {
    return [false, diffSign];
  }

  if (Math.abs(diff) < 1 || Math.abs(diff) > 3) {
    return [false, diffSign];
  }

  return [true, diffSign];
}

function part1(input: string): number {
  return input.split("\n").filter(line => {
    const report = line.split(" ").map(Number);

    let lastDiffSign = undefined;

    for (let i = 0; i < report.length - 1; i++) {
      const a = report[i];
      const b = report[i + 1];

      const [abOk, abDiffSign] = checkPair(a, b, lastDiffSign);

      if (abOk) {
        lastDiffSign = abDiffSign;
        continue;
      }

      return false;
    }

    return true;
  }).length;
}

const input = (await Bun.file("../_input/2024/02.txt").text()).trimEnd();

if (import.meta.env.NODE_ENV === "test") {
  const { test, expect } = await import("bun:test");

  test("part 1", () => expect(part1(input)).toBe(585));
} else {
  console.log("part 1:", part1(input));
}
