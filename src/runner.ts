import fs from "fs";

const args = process.argv;

const inputDay = args[2];

if (!inputDay) throw "Missing input file arg, required!";

const input = fs.readFileSync(`src/${inputDay}/input.txt`, "utf8");

const DayScriptClass = require(`./${inputDay}/${inputDay}.ts`);
const dayScript = new DayScriptClass.default();

dayScript.run(input);
