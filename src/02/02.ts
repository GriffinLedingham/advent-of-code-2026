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
  // documentWaypointStep(curr, dest, wrappedDist);
  return wrappedDist;
}

class Script_sample implements DayScript {
  run(input: string): void {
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
    // console.log(distanceSum);
  }
}

export default Script_sample;
