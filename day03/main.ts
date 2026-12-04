const file = Deno.readTextFileSync(Deno.args[0] ?? "test");
const lines = file.trim().split("\n");

function findSquares(lines: string[], y: number, x: number) {
  const possibleSquares: number[] = [];
  let squares = 0;
  for (let ty = y + 1; ty < lines.length; ty++) {
    if (lines[ty][x] === "#") {
      possibleSquares.push(ty);
    }
  }

  possibleSquares.forEach((ps) => {
    const size = ps - y;

    if (
      lines[y][x + size] === "#" &&
      lines[ps][x + size] === "#"
    ) {
      squares++;
    }
  });

  return squares;
}

function part1(lines: string[]) {
  let squares = 0;
  for (let y = 0; y < lines.length; y++) {
    for (let x = 0; x < lines[0].length; x++) {
      if (lines[y][x] === "#") {
        squares += findSquares(lines, y, x);
      }
    }
  }

  return squares;
}

console.log("part1: ", part1(lines));

type Vector = [number, number];

function createVectorArray(lines: string[]) {
  const vectors: Vector[] = [];
  for (let y = 0; y < lines.length; y++) {
    for (let x = 0; x < lines[0].length; x++) {
      if (lines[y][x] === "#") {
        vectors.push([y, x]);
      }
    }
  }

  return vectors;
}

function sub(a: Vector, b: Vector): Vector {
  return [a[0] - b[0], a[1] - b[1]];
}

function isSquare(vectors: Vector[], v: Vector, vsub: Vector) {
  let next: Vector | undefined;
  for (let i = 0; i < 3; i++) {
    const vToFind = [v[0] + vsub[1], v[1] - vsub[0]];
    next = vectors.find((x) => x[0] === vToFind[0] && x[1] === vToFind[1]);
    if (!next) {
      return false;
    }
    vsub = sub(next, v);
    v = next;
  }
  return true;
}

function findSquares2(vectors: Vector[], index: number) {
  const vector = vectors[index];
  let squares = 0;

  for (let i = index + 1; i < vectors.length; i++) {
    const vsub = sub(vectors[i], vector);
    if (isSquare(vectors.slice(index), vectors[i], vsub)) {
      squares++;
    }
  }

  return squares;
}

function part2(lines: string[]) {
  const vectors = createVectorArray(lines);

  let squares = 0;
  for (let i = 0; i < vectors.length; i++) {
    squares += findSquares2(vectors, i);
  }

  return squares;
}

console.log("part2: ", part2(lines));
