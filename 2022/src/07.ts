// https://adventofcode.com/2022/day/7

// After examining the input programmatically, I've determined
// that each unique directory is only listed once using `ls`.
// Therefore, we don't need to store file information at all.
// We can just add each file's size to all relevant directories when it's listed.

class Directory {
  public path: string;
  public size = 0;
  public children: Directory[] = [];
  public parent?: Directory;

  constructor(path: string, parent?: Directory) {
    this.path = path;
    this.parent = parent;
  }
}

function cd(root: Directory, cwd: Directory, path: string): Directory {
  if (path === "/") {
    return root;
  } else if (path === "..") {
    return cwd.parent;
  }

  let newCwd = cwd.children.find((child) => child.path === path);

  if (!newCwd) {
    newCwd = new Directory(path, cwd);
    cwd.children.push(newCwd);
  }

  return newCwd;
}

function addSizeRecursive(cwd: Directory, size: number): void {
  let currentDir = cwd;

  while (currentDir) {
    currentDir.size += size;
    currentDir = currentDir.parent;
  }
}

function buildFs(root: Directory, input: string[]): void {
  let cwd: Directory;

  input.forEach((line) => {
    const cdCommand = line.match(/^\$ cd (.+)/);

    if (cdCommand) {
      cwd = cd(root, cwd, cdCommand[1]);
      return;
    }

    const lsOutput = line.match(/^(\d+) (\w+)/);

    if (lsOutput) {
      const [_, size] = lsOutput;
      addSizeRecursive(cwd, parseInt(size, 10));
    }
  });
}

function sumMatchingDirSizes(currentDir: Directory): number {
  let totalSize = 0;

  if (currentDir.size <= 100_000) {
    totalSize += currentDir.size;
  }

  currentDir.children.forEach((child) => {
    totalSize += sumMatchingDirSizes(child);
  });

  return totalSize;
}

function findSmallestMatchingDir(currentDir: Directory, spaceNeeded: number): number {
  let smallestMatchingSize = Number.MAX_VALUE;

  if (currentDir.size >= spaceNeeded) {
    smallestMatchingSize = Math.min(smallestMatchingSize, currentDir.size);
  }

  currentDir.children.forEach((child) => {
    smallestMatchingSize = Math.min(smallestMatchingSize, findSmallestMatchingDir(child, spaceNeeded));
  });

  return smallestMatchingSize;
}

function part1(input: string): number {
  const root = new Directory("/");
  buildFs(root, input.split("\n"));

  return sumMatchingDirSizes(root);
}

function part2(input: string): number {
  const root = new Directory("/");
  buildFs(root, input.split("\n"));

  const freeSpace = 70_000_000 - root.size;
  const spaceNeeded = 30_000_000 - freeSpace;

  return findSmallestMatchingDir(root, spaceNeeded);
}

const input = await readInputFile("./2022/input/07.txt");

if (process.env.NODE_TEST_CONTEXT) {
  test("part 1", () => assert.equal(part1(input), 1243729));
  test("part 2", () => assert.equal(part2(input), 4443914));
} else {
  console.log("part 1:", part1(input));
  console.log("part 2:", part2(input));
}
