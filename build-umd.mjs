import { readFile, writeFile } from "node:fs/promises"

let script = await readFile("picocolors.js", "utf8")

script = script.replace('require != null && require("tty")', '(await import("tty"))')

let lines = script.split(/\r?\n/)
lines.splice(-3, 3)
script = lines.join("\n")

script = `(function (global, factory) {
  if (typeof exports === "object") {
    module.exports = factory()
  } else if (typeof define === "function" && define.amd) {
    define(factory)
  } else {
    global.picocolors = factory();
  }
}(this, function () { "use strict";
` + script + `
let colors = createColors()
colors.createColors = createColors
return colors
}));
`;

await writeFile("picocolors.umd.js", script)
