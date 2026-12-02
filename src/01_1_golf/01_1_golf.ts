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
  const top3: [string, number][] = [];
  Object.entries(idCount).forEach((a: [string, number]) => {
    if (top3.length < 3) {
      top3.push(a);
      return;
    }

    let maxIndex = 0;
    for (let j = 0; j < 3; j++) {
      if (top3[maxIndex][1] < top3[j][1]) maxIndex = j;
    }

    if (a[1] >= top3[maxIndex][1]) return;

    top3.splice(maxIndex, 1);
    top3.push(a);
  });
  return top3.sort((a, b) => (a[1] > b[1] ? -1 : 1));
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
