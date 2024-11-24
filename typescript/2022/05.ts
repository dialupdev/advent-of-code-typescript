// https://adventofcode.com/2022/day/5

function parseInput(input: string): [string[][], string[]] {
  const lines = input.split("\n");
  const dividerIndex = lines.findIndex(line => line === "");

  // Find column indexes
  const columnIndexes = lines
    .at(dividerIndex - 1)
    .split("")
    .reduce((indexes, char, i) => (parseInt(char, 10) ? indexes.concat(i) : indexes), []);

  const stacks: string[][] = columnIndexes.map(() => []);

  // Use column indexes to populate stacks
  const stacksInput = lines.slice(0, dividerIndex);

  stacksInput.toReversed().forEach(line => {
    columnIndexes.forEach((columnIndex, i) => {
      const char = line[columnIndex];

      if (char.match(/\w/)) {
        stacks[i].push(char);
      }
    });
  });

  const commands = lines.slice(dividerIndex + 1);

  return [stacks, commands];
}

function parseCommand(command: string) {
  const [_, a, b, c] = command.match(/move (\d+) from (\d+) to (\d+)/);

  return [parseInt(a, 10), parseInt(b, 10) - 1, parseInt(c, 10) - 1];
}

function part1(input: string): string {
  const [stacks, commands] = parseInput(input);

  commands.forEach(command => {
    const [count, fromIndex, toIndex] = parseCommand(command);
    const cratesToMove = stacks[fromIndex].splice(-count, count).reverse();

    stacks[toIndex].push(...cratesToMove);
  });

  return stacks.map(stack => stack[stack.length - 1]).join("");
}

function part2(input: string): string {
  const [stacks, commands] = parseInput(input);

  commands.forEach(command => {
    const [count, fromIndex, toIndex] = parseCommand(command);
    const cratesToMove = stacks[fromIndex].splice(-count, count);

    stacks[toIndex].push(...cratesToMove);
  });

  return stacks.map(stack => stack[stack.length - 1]).join("");
}

const input = (await Bun.file("../_input/2022/05.txt").text()).trimEnd();

if (import.meta.env.NODE_ENV === "test") {
  const { test, expect } = await import("bun:test");

  test("part 1", () => expect(part1(input)).toBe("FZCMJCRHZ"));
  test("part 2", () => expect(part2(input)).toBe("JSDHQMZGF"));
} else {
  console.log("part 1:", part1(input));
  console.log("part 2:", part2(input));
}
