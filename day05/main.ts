const file = Deno.readTextFileSync(Deno.args[0] ?? "test");

function append(appendedValue: number) {
  return function (displayValue: number) {
    if (displayValue === 0) {
      return appendedValue;
    }
    return Number(`${displayValue}${appendedValue}`);
  };
}

function multiply(factor: number) {
  return function (displayValue: number) {
    return displayValue * factor;
  };
}

function divide(dividor: number) {
  return function (displayValue: number) {
    return Math.floor(displayValue / dividor);
  };
}

function replace(what: number, to: number) {
  return function (displayValue: number) {
    return Number(`${displayValue}`.replaceAll(`${what}`, `${to}`));
  };
}

function octalize(displayValue: number): number {
  return Number(displayValue.toString(8));
}

function backspace(displayValue: number): number {
  const s = displayValue.toString();
  if (s.length <= 1) {
    return 0;
  }
  return Number(s.slice(0, -1));
}

function parseInput(input: string) {
  return input.trim().split(" ").map((b) =>
    b.replaceAll("[", "").replaceAll("]", "")
  )
    .map((button) => {
      switch (button.length) {
        case 1:
          return append(Number(button));
        case 2: {
          if (button[0] === "*") {
            return multiply(Number(button[1]));
          } else {
            return divide(Number(button[1]));
          }
        }
        case 3:
          return octalize;
        case 4: {
          if (button[0] === "b") {
            return backspace;
          } else {
            return replace(Number(button[0]), Number(button[3]));
          }
        }
        default:
          throw new Error();
      }
    });
}

function part1(input: string) {
  const buttons = parseInput(input);
  let displayValues = [0];

  for (let i = 0; i < 3; i++) {
    displayValues = displayValues.flatMap((dv) => {
      return buttons.map((fn) => fn(dv));
    }).filter((x) => !Number.isNaN(x));

    const set = new Set(displayValues);
    displayValues = [...set];
  }

  return displayValues.reduce((acc, e) => acc + e, 0);
}

console.log("part1: ", part1(file));

function part2(input: string) {
  const buttons = parseInput(input);
  let displayValues = [0];
  let sum = -1;

  while (true) {
    displayValues = displayValues.flatMap((dv) => {
      return buttons.map((fn) => {
        const result = fn(dv);
        if (result.toString().length > 4) {
          return dv;
        }
        return result;
      });
    }).filter((x) => !Number.isNaN(x));

    const set = new Set(displayValues);
    displayValues = [...set];
    const s = displayValues.reduce((acc, e) => acc + e, 0);
    if (s === sum) {
      break;
    } else {
      sum = s;
    }
  }

  return sum;
}

console.log("part2: ", part2(file));
