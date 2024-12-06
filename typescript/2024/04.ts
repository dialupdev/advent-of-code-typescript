// https://adventofcode.com/2024/day/4

enum Direction {
  n,
  ne,
  e,
  se,
  s,
  sw,
  w,
  nw,
}

function searchInDirection(
  lines: string[],
  char: string,
  direction: Direction,
  distance: number,
  x: number,
  y: number
): boolean {
  switch (direction) {
    case Direction.n:
      return lines[y - distance]?.[x] === char;
    case Direction.ne:
      return lines[y - distance]?.[x + distance] === char;
    case Direction.e:
      return lines[y][x + distance] === char;
    case Direction.se:
      return lines[y + distance]?.[x + distance] === char;
    case Direction.s:
      return lines[y + distance]?.[x] === char;
    case Direction.sw:
      return lines[y + distance]?.[x - distance] === char;
    case Direction.w:
      return lines[y][x - distance] === char;
    case Direction.nw:
      return lines[y - distance]?.[x - distance] === char;
  }
}

function part1(input: string): number {
  const lines = input.split("\n");

  let count = 0;

  for (let y = 0; y < lines.length; y++) {
    for (let x = 0; x < lines[0].length; x++) {
      // Check if there is an "X" in the current position
      if (lines[y][x] !== "X") {
        continue;
      }

      const allDirections = Object.values(Direction) as Direction[];

      // Check if there is a "M" in any direction
      const mDirections = allDirections.filter(direction => searchInDirection(lines, "M", direction, 1, x, y));

      if (mDirections.length === 0) {
        continue;
      }

      // Check if there is a "A" in any direction that an "M" was found
      const aDirections = mDirections.filter(direction => searchInDirection(lines, "A", direction, 2, x, y));

      if (aDirections.length === 0) {
        continue;
      }

      // Check if there is a "S" in any direction that an "A" and an "M" were found
      const sDirections = aDirections.filter(direction => searchInDirection(lines, "S", direction, 3, x, y));

      if (sDirections.length === 0) {
        continue;
      }

      // Count all the directions that have all the letters
      count += sDirections.length;
    }
  }

  return count;
}

function part2(input: string): number {
  const lines = input.split("\n");

  let count = 0;

  for (let y = 0; y < lines.length; y++) {
    for (let x = 0; x < lines[0].length; x++) {
      if (lines[y][x] !== "A") {
        continue;
      }

      const [ne, se, sw, nw] = [
        lines[y - 1]?.[x + 1],
        lines[y + 1]?.[x + 1],
        lines[y + 1]?.[x - 1],
        lines[y - 1]?.[x - 1],
      ];

      // Check for an "M" and "S" pair on each diagonal
      if (
        ((ne === "M" && sw === "S") || (ne === "S" && sw === "M")) &&
        ((se === "M" && nw === "S") || (se === "S" && nw === "M"))
      ) {
        count++;
      }
    }
  }

  return count;
}

const input = (await Bun.file("../_input/2024/04.txt").text()).trimEnd();

if (import.meta.env.NODE_ENV === "test") {
  const { test, expect } = await import("bun:test");

  test("part 1", () => expect(part1(input)).toBe(2639));
  test("part 2", () => expect(part2(input)).toBe(2005));
} else {
  console.log("part 1:", part1(input));
  console.log("part 2:", part2(input));
}
