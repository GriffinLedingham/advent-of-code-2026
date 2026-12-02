import { DayScript } from "../types";

type WaypointOptions = "r" | "o" | "y" | "g" | "b" | "v";

const WaypointNumMap = {
  r: 0,
  o: 1,
  y: 2,
  g: 3,
  b: 4,
  v: 5,
};

export function documentWaypointStep(
  curr: WaypointOptions,
  dest: WaypointOptions,
  dist: number,
) {
  console.log("Curr (" + curr + "): " + WaypointNumMap[curr]);
  console.log("Dest: (" + dest + "): " + WaypointNumMap[dest]);
  console.log("Distance: " + dist);
  console.log("---------");
}

export function getWaypointDistance(
  curr: WaypointOptions,
  dest: WaypointOptions,
) {
  // r -> o should return 1
  // r -> y should return 2
  // r -> r should return 6
  // v -> b should loop around and be 5 distance
  const dist = curr == dest ? 6 : WaypointNumMap[dest] - WaypointNumMap[curr];
  const wrappedDist = dist < 0 ? dist + 6 : dist;
  return wrappedDist;
}

export function solveDistanceForInput(input: string): number {
  let distanceSum = 0;
  for (let i = 0; i < input.length; i++) {
    if (input[i] === "\n") break;

    if (i === 0) {
      distanceSum += getWaypointDistance("r", input[i] as WaypointOptions);
      continue;
    }

    distanceSum += getWaypointDistance(
      input[i - 1] as WaypointOptions,
      input[i] as WaypointOptions,
    );
  }

  return distanceSum;
}

export function maximizeInput(input: string): string {
  const letterCounts: Record<WaypointOptions, number> = {
    r: 0,
    o: 0,
    y: 0,
    g: 0,
    b: 0,
    v: 0,
  };

  for (let i = 0; i < input.length; i++) {
    if (input[i] === "\n") continue;
    letterCounts[input[i] as WaypointOptions]++;
  }

  // algo:
  //   - start with all of the r's as we know they're 6 points each
  //   - furthest from r is v, so do all the v's next
  //   - furthest from v is b, do all the b's,
  //   - etc. etc.
  let resArr = [] as string[];

  // build our array from v -> o by unshifting to the front, skip r, we'll stick it to the front at the end
  for (let i of Object.entries(letterCounts)) {
    const [key, numKeys] = i;
    if (key === "r") continue;
    for (let j = 0; j < numKeys; j++) {
      resArr.unshift(key);
    }
  }
  // now unshift the r's once everything's all done
  for (let i = 0; i < letterCounts["r"]; i++) {
    resArr.unshift("r");
  }

  return resArr.join("");
}

class Script_02_1 implements DayScript {
  run(input: string): void {
    const maxInput = maximizeInput(input);
    const res = solveDistanceForInput(maxInput);
    console.log(res);
  }
}

export default Script_02_1;
