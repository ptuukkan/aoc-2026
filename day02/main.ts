const input = Deno.readTextFileSync(Deno.args[0] ?? "test").trim();
const pattern = "roygbv";

function walkTheRobot(program: string): number {
  let position = "r";
  let distance = 0;
  for (let i = 0; i < program.length; i++) {
    const split = pattern.split(position);
    const rotated = `${split[1]}${split[0]}${position}`;
    const target = rotated.indexOf(program[i]);
    distance += target + 1;
    position = program[i];
  }

  return distance;
}

console.log("part1: ", walkTheRobot(input));

const instructionMap = {
  "r": 0,
  "o": 0,
  "y": 0,
  "g": 0,
  "b": 0,
  "v": 0,
} as Record<string, number>;

for (let i = 0; i < input.length; i++) {
  instructionMap[input[i]]++;
}

function getFurthestInstruction(
  pattern: string,
  instructionMap: Record<string, number>,
) {
  for (let k = pattern.length - 1; k >= 0; k--) {
    if (instructionMap[pattern[k]] !== 0) {
      return k;
    }
  }
}

function rearrange(
  instructionMap: Record<string, number>,
): number {
  let position = "r";
  let distance = 0;

  for (let i = 0; i < pattern.length; i++) {
    const split = pattern.split(position);
    const rotated = `${split[1]}${split[0]}${position}`;
    const d = getFurthestInstruction(rotated, instructionMap);
    if (d === undefined) {
      continue;
    }
    const next = rotated[d];
    instructionMap[next] -= 1;
    distance += d + 1;
    distance += instructionMap[next] * 6
    position = next;
    instructionMap[next] = 0;
  }

  return distance;
}

console.log("part2: ", rearrange(instructionMap));
