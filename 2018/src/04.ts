// https://adventofcode.com/2018/day/4

const Action = {
  beginShift: "beginShift",
  fallAsleep: "fallAsleep",
  wakeUp: "wakeUp",
} as const;

type Action = (typeof Action)[keyof typeof Action];

interface Record {
  action: Action;
  guardId?: number;
  minute?: number;
}

function parseLine(line: string): Record {
  const [_, guardId] = line.match(/#(\d+) begins shift/) || [];

  if (guardId) {
    return {
      action: Action.beginShift,
      guardId: parseInt(guardId, 10),
    };
  }

  const [__, minuteString, action] = line.match(/:(\d{2})\] (falls asleep|wakes up)/);
  const minute = parseInt(minuteString, 10);

  switch (action) {
    case "falls asleep":
      return { action: Action.fallAsleep, minute };
    case "wakes up":
      return { action: Action.wakeUp, minute };
  }
}

function getGuardNaps(input: string): Map<number, Map<number, number>> {
  const lines = input.split("\n");
  lines.sort();

  const guardNaps: Map<number, Map<number, number>> = new Map();

  let currentGuardId = 0;
  let currentNapStart = 0;

  lines.forEach((line) => {
    const record = parseLine(line);

    if (record.action === Action.beginShift) {
      currentGuardId = record.guardId;
    } else if (record.action === Action.fallAsleep) {
      currentNapStart = record.minute;
    } else if (record.action === Action.wakeUp) {
      for (let minute = currentNapStart; minute < record.minute; minute++) {
        const guardNap = guardNaps.get(currentGuardId) || new Map<number, number>();
        const guardNapMinute = guardNap.get(minute) || 0;

        guardNap.set(minute, guardNapMinute + 1);
        guardNaps.set(currentGuardId, guardNap);
      }
    }
  });

  return guardNaps;
}

function part1(input: string) {
  const guardNaps = Array.from(getGuardNaps(input));

  const sleepiestGuard = guardNaps
    .toSorted((a, b) => {
      const aSum = a[1].values().reduce((a, b) => a + b);
      const bSum = b[1].values().reduce((a, b) => a + b);

      return aSum - bSum;
    })
    .at(-1);

  const sleepiestGuardId = sleepiestGuard[0];
  const sleepiestMinute = Array.from(sleepiestGuard[1])
    .toSorted((a, b) => a[1] - b[1])
    .at(-1)
    .at(0);

  return sleepiestGuardId * sleepiestMinute;
}

function part2(input: string) {
  const guardNaps = Array.from(getGuardNaps(input));

  const mostConsistentGuard = guardNaps
    .toSorted((a, b) => {
      const aMax = a[1].values().reduce((max, item) => (max > item ? max : item), -Infinity);
      const bMax = b[1].values().reduce((max, item) => (max > item ? max : item), -Infinity);

      return aMax - bMax;
    })
    .at(-1);

  const mostConsistentGuardId = mostConsistentGuard[0];
  const sleepiestMinute = Array.from(mostConsistentGuard[1])
    .toSorted((a, b) => a[1] - b[1])
    .at(-1)
    .at(0);

  return mostConsistentGuardId * sleepiestMinute;
}

const input = await readInputFile("./2018/input/04.txt");

if (process.env.NODE_TEST_CONTEXT) {
  test("part 1", () => assert.equal(part1(input), 8421));
  test("part 2", () => assert.equal(part2(input), 83359));
} else {
  console.log("part 1:", part1(input));
  console.log("part 2:", part2(input));
}
