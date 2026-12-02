import fs from "fs";

const args = process.argv;

const isTime = args[2] === "time";
const inputDay = isTime ? args[3] : args[2];

const timeIter = args[4] !== undefined ? parseInt(args[4]) : 10000;

if (!inputDay) throw "Missing input file arg, required!";

const input = fs.readFileSync(`src/${inputDay}/input.txt`, "utf8");

const DayScriptClass = require(`./${inputDay}/${inputDay}.ts`);
const dayScript = new DayScriptClass.default();

dayScript.run(input);
if (!isTime) process.exit();

console.log("Timing script run...");
const consoleLogBak = console.log;
console.log = () => {};
const timings = [];
let sum = 0;
for (let i = 0; i < timeIter; i++) {
  const before = performance.now();
  dayScript.run(input);
  const after = performance.now();
  const total = after - before;
  timings.push(total);
  sum += total;
}
const avg = sum / timings.length;
console.log = consoleLogBak;

console.log(`Average script run took ${avg}ms`);
