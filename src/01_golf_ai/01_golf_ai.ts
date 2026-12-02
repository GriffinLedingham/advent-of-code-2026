import { DayScript } from "../types";

const counts = new Uint16Array(1000);

class Script_01 implements DayScript {
  run(input: string): void {
    counts.fill(0);
    for (let i = 0, len = input.length; i < len; i += 4) {
      counts[
        input.charCodeAt(i) * 100 +
          input.charCodeAt(i + 1) * 10 +
          input.charCodeAt(i + 2) -
          5328
      ]++;
    }

    let first = 0;
    let second = 0;
    let third = 0;
    let firstCount = 0;
    let secondCount = 0;
    let thirdCount = 0;
    for (let id = 0; id < 1000; id++) {
      const count = counts[id];
      if (count <= thirdCount) continue;
      if (count > firstCount) {
        third = second;
        thirdCount = secondCount;
        second = first;
        secondCount = firstCount;
        first = id;
        firstCount = count;
      } else if (count > secondCount) {
        third = second;
        thirdCount = secondCount;
        second = id;
        secondCount = count;
      } else {
        third = id;
        thirdCount = count;
      }
    }

    console.log(first * second * third);
  }
}

export default Script_01;
