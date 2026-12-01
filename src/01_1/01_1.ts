import { countIds_01, sortIds_01 } from "../01/01";
import { DayScript } from "../types";

class Script_01_1 implements DayScript {
  run(input: string): void {
    const idCount = countIds_01(input);
    const sortedIds = sortIds_01(idCount);

    let product = 1;
    for (let i = 0; i < 3; i++) {
      product *= parseInt(sortedIds[sortedIds.length - 1 - i][0]);
    }

    console.log(product);
  }
}

export default Script_01_1;
