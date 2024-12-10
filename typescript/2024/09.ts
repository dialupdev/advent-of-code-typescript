// https://adventofcode.com/2024/day/9

interface Block {
  id: number; // If ID is undefined, this block is free space
  size: number;
}

function createBlocks(input: string): Block[] {
  const blocks: Block[] = [];

  let blockId = 0;
  let freeSpace = false;

  input.split("").forEach(value => {
    const id = freeSpace ? undefined : blockId++;
    const size = Number(value);

    if (size > 0) {
      blocks.push({ id, size });
    }

    freeSpace = !freeSpace;
  });

  return blocks;
}

function calculateBlockSum(id: number, size: number, index: number): number {
  if (id === undefined) {
    return 0;
  }

  // Calculate the sum of the series index to index + (size - 1)
  const indexSum = (size * (2 * index + (size - 1))) / 2;

  // Multiply by id
  return id * indexSum;
}

function calculateChecksum(blocks: Block[]): number {
  let index = 0;

  return blocks
    .map(block => {
      const blockSum = calculateBlockSum(block.id, block.size, index);
      index += block.size;

      return blockSum;
    })
    .reduce((a, b) => a + b, 0);
}

function part1(input: string): number {
  const blocks = createBlocks(input);

  let i = 0;

  // Start from the beginning
  while (i < blocks.length) {
    const thisBlock = blocks[i];

    // If this block is already filled, skip it
    if (thisBlock.id !== undefined) {
      i++;
      continue;
    }

    // If this block is free space, fill it
    const lastBlock = blocks.at(-1);

    thisBlock.id = lastBlock.id;

    // If the last block is smaller than this block, add a new smaller
    // free space block to account for the difference
    if (lastBlock.size < thisBlock.size) {
      blocks.splice(i + 1, 0, {
        id: undefined,
        size: thisBlock.size - lastBlock.size,
      });

      thisBlock.size = lastBlock.size;
    }

    // If the last block is smaller than or equal to this block, remove it
    // Otherwise, reduce its size
    if (lastBlock.size <= thisBlock.size) {
      blocks.pop();

      // If the penultimate block is free space, remove it too
      if (blocks.at(-1).id === undefined) {
        blocks.pop();
      }
    } else {
      lastBlock.size -= thisBlock.size;
    }

    i++;
  }

  return calculateChecksum(blocks);
}

function part2(input: string): number {
  const blocks = createBlocks(input);
  const unavailableFreeSpaceSizes = new Set<number>();

  let i = blocks.length - 1;

  // Start from the end
  while (i >= 0) {
    const thisBlock = blocks[i];

    // If this block is free space, skip it
    if (thisBlock.id === undefined) {
      i--;
      continue;
    }

    // If we already know that there's no free space available for this block size,
    // we don't have to check again
    if (unavailableFreeSpaceSizes.has(thisBlock.size)) {
      i--;
      continue;
    }

    // Find the first block of free space that's large enough
    let firstFreeblockIndex;

    for (let j = 0; j < i; j++) {
      const block = blocks[j];

      if (block.id === undefined && block.size >= thisBlock.size) {
        firstFreeblockIndex = j;
        break;
      }
    }

    // If no large enough free space block is available, mark this block size
    // as unavailable and continue
    if (!firstFreeblockIndex) {
      unavailableFreeSpaceSizes.add(thisBlock.size);

      i--;
      continue;
    }

    const firstFreeblock = blocks[firstFreeblockIndex];

    firstFreeblock.id = thisBlock.id;

    // If the free block is larger than this block, add a new smaller
    // free space block to account for the difference
    if (firstFreeblock.size > thisBlock.size) {
      blocks.splice(firstFreeblockIndex + 1, 0, {
        id: undefined,
        size: firstFreeblock.size - thisBlock.size,
      });

      // Move index pointer to account for array length increase
      i++;

      firstFreeblock.size = thisBlock.size;
    }

    // Mark this block as free space
    thisBlock.id = undefined;

    i--;
  }

  return calculateChecksum(blocks);
}

const input = (await Bun.file("../_input/2024/09.txt").text()).trimEnd();

if (import.meta.env.NODE_ENV === "test") {
  const { test, expect } = await import("bun:test");

  test("part 1", () => expect(part1(input)).toBe(6258319840548));
  test("part 2", () => expect(part2(input)).toBe(6286182965311));
} else {
  console.log("part 1:", part1(input));
  console.log("part 2:", part2(input));
}
