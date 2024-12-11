// https://adventofcode.com/2024/day/11

function halves(x: number): number[] {
  const asString = x.toString();

  if (asString.length % 2 !== 0) {
    return undefined;
  }

  const half1 = asString.substring(0, asString.length / 2);
  const half2 = asString.substring(asString.length / 2);

  return [Number(half1), Number(half2)];
}

function part1(input: string): number {
  const stones = input.split(" ").map(Number);

  for (let k = 0; k < 25; k++) {
    let i = 0;

    while (i < stones.length) {
      const value = stones[i];

      if (value === 0) {
        stones[i] = 1;
        i++;
        continue;
      }

      const h = halves(value);
      if (h) {
        stones[i] = h[0];
        stones.splice(i + 1, 0, h[1]);
        i += 2;
        continue;
      }

      stones[i] = value * 2024;
      i++;
    }
  }

  return stones.length;
}

const input = "2 54 992917 5270417 2514 28561 0 990";

if (import.meta.env.NODE_ENV === "test") {
  const { test, expect } = await import("bun:test");

  test("part 1", () => expect(part1(input)).toBe(222461));
} else {
  console.log("part 1:", part1(input));
}
