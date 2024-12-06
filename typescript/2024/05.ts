// https://adventofcode.com/2024/day/5

type RuleMap = Map<number, Set<number>>;

function buildRuleMap(rules: string): RuleMap {
  const ruleMap: RuleMap = new Map();

  rules.split("\n").forEach(rule => {
    const [before, after] = rule.split("|").map(Number);

    if (!ruleMap.has(before)) {
      ruleMap.set(before, new Set());
    }

    ruleMap.get(before).add(after);
  });

  return ruleMap;
}

function checkOrder(ruleMap: RuleMap, a: number, b: number): boolean {
  return ruleMap.has(a) && ruleMap.get(a).has(b);
}

function part1(input: string): number {
  const [rules, updates] = input.split("\n\n");
  const ruleMap = buildRuleMap(rules);

  return updates
    .split("\n")
    .map(update => update.split(",").map(Number))
    .filter(pages => {
      for (let i = 0; i < pages.length - 1; i++) {
        if (!checkOrder(ruleMap, pages[i], pages[i + 1])) {
          // Sorted incorrectly, so discard this update
          return false;
        }
      }

      return true;
    })
    .map(pages => pages[Math.floor(pages.length / 2)])
    .reduce((a, b) => a + b);
}

function part2(input: string): number {
  const [rules, updates] = input.split("\n\n");
  const ruleMap = buildRuleMap(rules);

  return updates
    .split("\n")
    .map(update => update.split(",").map(Number))
    .filter(pages => {
      for (let i = 0; i < pages.length - 1; i++) {
        if (!checkOrder(ruleMap, pages[i], pages[i + 1])) {
          // Sorted incorrectly, so keep this update
          return true;
        }
      }

      return false;
    })
    .map(pages => {
      return pages.toSorted((a, b) => (checkOrder(ruleMap, a, b) ? 1 : -1));
    })
    .map(pages => pages[Math.floor(pages.length / 2)])
    .reduce((a, b) => a + b);
}

const input = (await Bun.file("../_input/2024/05.txt").text()).trimEnd();

if (import.meta.env.NODE_ENV === "test") {
  const { test, expect } = await import("bun:test");

  test("part 1", () => expect(part1(input)).toBe(6384));
  test("part 2", () => expect(part2(input)).toBe(5353));
} else {
  console.log("part 1:", part1(input));
  console.log("part 2:", part2(input));
}
