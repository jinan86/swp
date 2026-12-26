const fs = require("fs");
const path = require("path");

const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const file = fs.readdirSync(input).find((name) => name.endsWith(".in"));
const text = fs.readFileSync(path.join(input, file), "utf8");
const result = text.replace(/([^\n])([^\n])/gu, "$2$1");
fs.writeFileSync(path.join(output, file.slice(0, -3) + ".out"), result);
