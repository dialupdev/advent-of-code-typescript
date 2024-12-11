// https://adventofcode.com/2024/day/7

function operate(operator: string, a: number, b: number): number {
  switch (operator) {
    case "+":
      return a + b;
    case "*":
      return a * b;
    case "||":
      return Number("" + a + b);
    default:
      return NaN;
  }
}

function createBranch(
  target: number,
  totalSoFar: number,
  values: number[],
  allOperators: string[],
  operator: string
): boolean {
  // If we've gone over the target, this branch doesn't work
  if (totalSoFar > target) {
    return false;
  }

  // If we've hit the target and there are no more values, this branch works
  if (totalSoFar === target && values.length === 0) {
    return true;
  }

  // If we've run out of values, this branch doesn't work
  if (values.length === 0) {
    return false;
  }

  const firstValue = values.shift();
  const newValue = operate(operator, totalSoFar, firstValue);

  return allOperators.some(op => createBranch(target, newValue, [...values], allOperators, op));
}

function part1(input: string): number {
  const lines = input.split("\n");

  return lines
    .filter(line => {
      const split = line.split(": ");
      const target = Number(split[0]);
      const [firstValue, ...otherValues] = split[1].split(" ").map(Number);
      const allOperators = ["+", "*"];

      return (
        createBranch(target, firstValue, [...otherValues], allOperators, "+") ||
        createBranch(target, firstValue, [...otherValues], allOperators, "*")
      );
    })
    .map(line => {
      const split = line.split(": ");
      const target = Number(split[0]);
      return target;
    })
    .reduce((a, b) => a + b, 0);
}

function part2(input: string): number {
  const lines = input.split("\n");

  return lines
    .filter(line => {
      const split = line.split(": ");
      const target = Number(split[0]);
      const [firstValue, ...otherValues] = split[1].split(" ").map(Number);
      const allOperators = ["+", "*", "||"];

      return (
        createBranch(target, firstValue, [...otherValues], allOperators, "+") ||
        createBranch(target, firstValue, [...otherValues], allOperators, "*") ||
        createBranch(target, firstValue, [...otherValues], allOperators, "||")
      );
    })
    .map(line => {
      const split = line.split(": ");
      const target = Number(split[0]);
      return target;
    })
    .reduce((a, b) => a + b, 0);
}

const input = (await Bun.file("../_input/2024/07.txt").text()).trimEnd();

if (import.meta.env.NODE_ENV === "test") {
  const { test, expect } = await import("bun:test");

  test("part 1", () => expect(part1(input)).toBe(6392012777720));
  test("part 2", () => expect(part2(input)).toBe(61561126043536));
} else {
  console.log("part 1:", part1(input));
  console.log("part 2:", part2(input));
}
