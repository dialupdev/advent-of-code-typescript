// https://adventofcode.com/2022/day/4

function parseLine(line: string): [number, number, number, number] {
  const [_, a, b, c, d] = line.match(/(\d+)-(\d+),(\d+)-(\d+)/)!;

  return [parseInt(a, 10), parseInt(b, 10), parseInt(c, 10), parseInt(d, 10)];
}

function part1(input: string): number {
  return input.split("\n").filter((line) => {
    const [start1, end1, start2, end2] = parseLine(line);

    return (start1 <= start2 && end1 >= end2) || (start2 <= start1 && end2 >= end1);
  }).length;
}

function part2(input: string): number {
  return input.split("\n").filter((line) => {
    const [start1, end1, start2, end2] = parseLine(line);

    return (start1 <= start2 && end1 >= start2) || (start2 <= start1 && end2 >= start1);
  }).length;
}

const input = await readInputFile("./2022/input/04.txt");

if (process.env.NODE_TEST_CONTEXT) {
  test("part 1", () => assert.equal(part1(input), 584));
  test("part 2", () => assert.equal(part2(input), 933));
} else {
  console.log("part 1:", part1(input));
  console.log("part 2:", part2(input));
}
