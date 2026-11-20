// https://adventofcode.com/2022/day/1

function part1(input: string): number {
  const totals = input.split("\n\n").map((group) =>
    group
      .split("\n")
      .map((line) => parseInt(line, 10))
      .reduce((a, b) => a + b)
  );

  return Math.max(...totals);
}

function part2(input: string): number {
  const totals = input.split("\n\n").map((group) =>
    group
      .split("\n")
      .map((line) => parseInt(line, 10))
      .reduce((a, b) => a + b)
  );

  return totals
    .toSorted((a, b) => b - a)
    .slice(0, 3)
    .reduce((a, b) => a + b);
}

const input = await readInputFile("./2022/input/01.txt");

if (process.env.NODE_TEST_CONTEXT) {
  test("part 1", () => assert.equal(part1(input), 71023));
  test("part 2", () => assert.equal(part2(input), 206289));
} else {
  console.log("part 1:", part1(input));
  console.log("part 2:", part2(input));
}
