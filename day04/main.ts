const file = Deno.readTextFileSync(Deno.args[0] ?? "test");
const lines = file.trim().split("\n");
const colors = ["r", "o", "y", "g", "b", "v"];

function matches(pattern: string, s: string) {
  for (let i = 0; i < s.length; i++) {
    const pi = i % pattern.length;
    if (s[i] !== "?" && s[i] !== pattern[pi]) {
      return false;
    }
  }
  return true;
}

function findPattern(
  pattern: string,
  barcode: string,
  patternLength: number,
): string | undefined {
  if (patternLength > barcode.length) {
    return undefined;
  }
  if (pattern.endsWith("?")) {
    const results = colors.map((color) =>
      findPattern(pattern.replace("?", color), barcode, patternLength)
    );
    if (results.some((r) => r !== undefined)) {
      return results.filter((x) => x !== undefined).sort((a, b) =>
        b.length - a.length
      ).pop();
    }
    for (const color of colors) {
      const newPattern = pattern.replace("?", color) +
        barcode.charAt(patternLength);
      return findPattern(newPattern, barcode, patternLength + 1);
    }
  }

  if (matches(pattern, barcode)) {
    return pattern;
  } else {
    return findPattern(
      pattern + barcode.charAt(patternLength),
      barcode,
      patternLength + 1,
    );
  }
}

function part1(lines: string[]) {
  const sum = lines.map((line) => findPattern(line[0], line, 1)).map((x) =>
    x!.length
  ).reduce(
    (acc, item) => acc + item,
    0,
  );

  return sum;
}

console.log("part1: ", part1(lines));

function checkEveryNth(barcode: string, n: number): boolean {
  for (let i = 0; i < n; i++) {
    let instruction: string | undefined = undefined;
    for (let j = 0; j < barcode.length; j++) {
      if ((j - i) % n === 0 && barcode[j] !== "?") {
        if (instruction && barcode[j] !== instruction) {
          return false;
        }
        instruction = barcode[j];
      }
    }
  }
  return true;
}

function part2(lines: string[]) {
  const barcode = lines.join("");
  for (let i = 1; i <= barcode.length; i++) {
    if (checkEveryNth(barcode, i)) {
      return i;
    }
  }
}

console.log("part2: ", part2(lines));
