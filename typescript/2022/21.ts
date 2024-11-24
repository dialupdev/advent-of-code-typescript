// https://adventofcode.com/2022/day/21

function createMonkeys(input: string): Map<string, string> {
  const monkeys = new Map<string, string>();

  input.split("\n").forEach(line => {
    const [key, value] = line.split(": ");

    monkeys.set(key, value);
  });

  return monkeys;
}

function operate(operator: string, x: number, y: number): number {
  switch (operator) {
    case "+":
      return x + y;
    case "-":
      return x - y;
    case "*":
      return x * y;
    case "/":
      return x / y;
    default:
      return NaN;
  }
}

function getValue(monkeys: Map<string, string>, key: string): number {
  const value = monkeys.get(key);
  const valueAsInt = parseInt(value, 10);

  if (Number.isInteger(valueAsInt)) {
    return valueAsInt;
  }

  const [key1, operator, key2] = value.split(" ");

  const value1 = getValue(monkeys, key1);
  const value2 = getValue(monkeys, key2);

  return operate(operator, value1, value2);
}

function part1(input: string): number {
  const monkeys = createMonkeys(input);

  return getValue(monkeys, "root");
}

const input = (await Bun.file("../_input/2022/21.txt").text()).trimEnd();

if (import.meta.env.NODE_ENV === "test") {
  const { test, expect } = await import("bun:test");

  test("part 1", () => expect(part1(input)).toBe(121868120894282));
} else {
  console.log("part 1:", part1(input));
}
