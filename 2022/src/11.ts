// https://adventofcode.com/2022/day/11

class Monkey {
  public items: number[];
  public operator: string;
  public opValue: string;
  public test: number;
  public ifTrue: number;
  public ifFalse: number;
  public operation: (x: number) => number;
  public inspectionCount = 0;

  constructor(items: number[], operator: string, opValue: string, test: number, ifTrue: number, ifFalse: number) {
    this.items = items;
    this.operator = operator;
    this.opValue = opValue;
    this.test = test;
    this.ifTrue = ifTrue;
    this.ifFalse = ifFalse;

    const parsedOpValue = parseInt(opValue, 10);

    if (operator === "*") {
      if (Number.isInteger(parsedOpValue)) {
        this.operation = (x: number) => x * parsedOpValue;
      } else {
        this.operation = (x: number) => x * x;
      }
    } else if (operator === "+") {
      if (Number.isInteger(parsedOpValue)) {
        this.operation = (x: number) => x + parsedOpValue;
      } else {
        this.operation = (x: number) => x + x;
      }
    }
  }

  public inspectItems(monkeys: Monkey[]) {
    this.inspectionCount += this.items.length;

    this.items.forEach((item) => {
      // Inspect item
      let itemValue = this.operation(item);
      // Post-inspection worry reduction
      itemValue = Math.floor(itemValue / 3);

      // Decide which monkey to throw the item to
      if (itemValue % this.test === 0) {
        monkeys[this.ifTrue].items.push(itemValue);
      } else {
        monkeys[this.ifFalse].items.push(itemValue);
      }
    });

    this.items = [];
  }
}

function createMonkeys(input: string): Monkey[] {
  const monkeys: Monkey[] = [];

  input
    .split("\n\n")
    .map((group) => group.split("\n"))
    .forEach((lines) => {
      const itemsMatch = lines[1].match(/(\d+),?/g);
      const items = itemsMatch.map((item) => parseInt(item, 10));

      const operationMatch = lines[2].match(/(\+|\*) (.+)/);
      const [_, operator, opValue] = operationMatch;

      const testMatch = lines[3].match(/(\d+)$/);
      const test = parseInt(testMatch[1], 10);

      const ifTrueMatch = lines[4].match(/(\d+)$/);
      const ifTrue = parseInt(ifTrueMatch[1], 10);

      const ifFalseMatch = lines[5].match(/(\d+)$/);
      const ifFalse = parseInt(ifFalseMatch[1], 10);

      monkeys.push(new Monkey(items, operator, opValue, test, ifTrue, ifFalse));
    });

  return monkeys;
}

function part1(input: string): number {
  const monkeys = createMonkeys(input);

  const roundCount = 20;

  // Run game for 20 rounds
  for (let i = 0; i < roundCount; i++) {
    // During each round, give each monkey a turn
    monkeys.forEach((monkey) => {
      monkey.inspectItems(monkeys);
    });
  }

  const inspectionCounts = monkeys
    .map((monkey) => monkey.inspectionCount)
    .sort((a, b) => a - b)
    .reverse();

  return inspectionCounts[0] * inspectionCounts[1];
}

const input = await readInputFile("./2022/input/11.txt");

if (process.env.NODE_TEST_CONTEXT) {
  test("part 1", () => assert.equal(part1(input), 151312));
} else {
  console.log("part 1:", part1(input));
}
