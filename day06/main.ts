function parseInput() {
  const file = Deno.readTextFileSync(Deno.args[0] ?? "test");
  const lines = file.trim().split("\n");

  const lights = new Map<number, number[]>();
  for (const line of lines) {
    const [light, connectionsString] = line.trim().split("-");
    const connections = connectionsString.split(",").map(Number);
    const existing = lights.get(Number(light));
    if (!existing) {
      lights.set(Number(light), connections);
    } else {
      connections.forEach((connection) => {
        if (!existing.includes(connection)) {
          existing.push(connection);
        }
      });
    }

    connections.forEach((connection) => {
      const existing = lights.get(Number(connection));
      if (existing) {
        existing.push(Number(light));
      } else {
        lights.set(connection, [Number(light)]);
      }
    });
  }
  return lights;
}

type Light = [number, number[]];
type Lights = Map<number, number[]>;

function getLightsWithNConnections(
  lights: Lights,
  numberOfConnections: number,
): Light[] {
  return lights.entries().toArray().filter(([lights, connections]) => {
    return connections.length === numberOfConnections;
  });
}

function connect(lights: Lights, a: number, b: number) {
  const aConns = lights.get(a)!;
  const bConns = lights.get(b)!;
  lights.set(a, aConns.filter((x) => x !== b));
  lights.set(b, bConns.filter((x) => x !== a));
}

function getNext(
  lights: Lights,
  lightLeft: number,
  lightAbove: number | undefined,
): number {
  const leftConns = lights.get(lightLeft)!;
  const aboveConns = lightAbove ? lights.get(lightAbove) : undefined;
  if (aboveConns) {
    const a = new Set(leftConns);
    const b = new Set(aboveConns);
    const result = a.intersection(b);
    return result.values().toArray()[0];
  }
  const next = leftConns.find((conn) => {
    return lights.get(conn)!.filter((x) => x !== lightLeft).length <= 2;
  });
  if (!next) {
    throw new Error(`no next for ${lightLeft}, conns: ${leftConns}`);
  }
  return next;
}

let startingCornerIndex = 0;
function fillLine(
  lights: Lights,
  grid: number[][],
  size: number,
  y: number,
) {
  if (y === 0) {
    const corners = getLightsWithNConnections(lights, 2);
    const firstCorner = corners[startingCornerIndex];
    grid[0][0] = firstCorner[0];
  } else {
    const corner = getNext(lights, grid[y - 1][0], undefined);
    grid[y][0] = corner;
    connect(lights, grid[y - 1][0], corner);
  }

  for (let x = 0; x < (size - 1); x++) {
    const next = getNext(
      lights,
      grid[y][x],
      y > 0 ? grid[y - 1][x + 1] : undefined,
    );
    grid[y][x + 1] = next;
    connect(lights, grid[y][x], next);
  }
}

function createGrid(size: number) {
  const grid = Array.from(
    { length: size },
    (_v, _i) => Array.from({ length: size }, (_v, _i) => 0),
  );

  return grid;
}

function fillGrid(lights: Lights, size: number) {
  const grid = createGrid(size);
  for (let y = 0; y < grid.length; y++) {
    fillLine(lights, grid, size, y);
  }
  return grid;
}

function part1() {
  const lights = parseInput();
  const edges = getLightsWithNConnections(lights, 3);
  const size = (edges.length + 4) / 4 + 1;
  const grid = fillGrid(lights, size);
  return grid[Math.floor(size / 2)][Math.floor(size / 2)];
}

console.log("part1: ", part1());

function findId(grid: number[][], id: number) {
  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid.length; x++) {
      if (grid[y][x] === id) {
        return [y, x];
      }
    }
  }
  throw new Error("not found");
}

function part2() {
  for (let i = 0; i < 4; i++) {
    const lights = parseInput();
    const edges = getLightsWithNConnections(lights, 3);
    const size = (edges.length + 4) / 4 + 1;
    startingCornerIndex = i;
    const grid = fillGrid(lights, size);
    const correctPositions = [{ id: 1, position: [47, 30] }, {
      id: 2,
      position: [29, 59],
    }, { id: 3, position: [56, 35] }];

    const diffs = correctPositions.map((p) => {
      const now = findId(grid, p.id);
      return [p.position[0] - now[0], p.position[1] - now[1]];
    });

    if (diffs.every(([y, x]) => y === diffs[0][0] && x === diffs[0][1])) {
      const pos2026 = findId(grid, 2026);
      return [pos2026[0] + diffs[0][0], pos2026[1] + diffs[0][1]];
    }
  }
}

console.log("part2: ", part2());
