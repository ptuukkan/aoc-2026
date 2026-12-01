const file = Deno.readTextFileSync(Deno.args[0] ?? "test");
const lines = file.trim().split("\n");
const map = new Map<string, number>();

lines.forEach((line) => {
  const value = map.get(line);
  if (value) {
    map.set(line, value + 1);
  } else {
    map.set(line, 1);
  }
});

const sortedByMost = map.entries().toArray().toSorted((a, b) => b[1] - a[1]);

function calculateProduct(input: typeof sortedByMost): number {
  return input
    .slice(0, 3)
    .reduce((acc, v) => {
      return acc * Number(v[0]);
    }, 1);
}

console.log("part1: ", calculateProduct(sortedByMost));

const sortedByLeast = map.entries().toArray().toSorted((a, b) => a[1] - b[1]);

console.log("part2: ", calculateProduct(sortedByLeast));
