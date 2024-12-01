// https://adventofcode.com/2018/day/3

function markClaims(input: string): Map<string, Set<number>> {
  const claims = new Map();

  input.split("\n").forEach(line => {
    const matches = [...line.matchAll(/\d+/g)].map(match => parseInt(match[0], 10));
    const [id, left, top, width, height] = matches;

    for (let x = left; x < left + width; x++) {
      for (let y = top; y < top + height; y++) {
        const point = `${x},${y}`;

        if (!claims.has(point)) {
          claims.set(point, new Set());
        }

        claims.get(point).add(id);
      }
    }
  });

  return claims;
}

function part1(input: string): number {
  const claims = markClaims(input);

  return [...claims.values()].filter(ids => ids.size > 1).length;
}

function part2(input: string): number {
  const claims = markClaims(input);

  const allClaims = new Set<number>();
  const contestedClaims = new Set<number>();

  claims.values().forEach(ids => {
    ids.forEach(id => allClaims.add(id));

    if (ids.size > 1) {
      ids.forEach(id => contestedClaims.add(id));
    }
  });

  // Remove all contested claims from allClaims
  for (const id of contestedClaims) {
    allClaims.delete(id);
  }

  // Return the only claim that is not contested
  return allClaims.values().next().value;
}

const input = (await Bun.file("../_input/2018/03.txt").text()).trimEnd();

if (import.meta.env.NODE_ENV === "test") {
  const { test, expect } = await import("bun:test");

  test("part 1", () => expect(part1(input)).toBe(103806));
  test("part 2", () => expect(part2(input)).toBe(625));
} else {
  console.log("part 1:", part1(input));
  console.log("part 2:", part2(input));
}
