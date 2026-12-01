import { DayScript } from "../types";

export type idMap_01 = Record<string, number>;

export function countIds_01(input: string): idMap_01 {
  return input
    .split("\n")
    .filter((s) => s.length)
    .reduce((acc, curr: string, i) => {
      if (!acc[curr]) acc[curr] = 1;
      else acc[curr]++;
      return acc;
    }, {} as idMap_01);
}

export function sortIds_01(idCount: idMap_01) {
  return Object.entries(idCount).sort((a, b) => {
    return a[1] > b[1] ? -1 : 1;
  });
}

class Script_01 implements DayScript {
  run(input: string): void {
    const idCount = countIds_01(input);
    const sortedIds = sortIds_01(idCount);

    let product = 1;
    for (let i = 0; i < 3; i++) {
      product *= parseInt(sortedIds[i][0]);
    }
    console.log(product);
  }
}

export default Script_01;
