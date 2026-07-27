import { readFile } from "node:fs/promises"

const version = process.argv[2]
if (!version) {
  throw new Error('Missing chalk version')
}

process.stderr.write(`Updating chalk ${version}...\n`)

let script = await readFile(`node_modules/chalk${version}/source/index.js`, "utf8")

script = script.replace("./utilities.js", `./node_modules/chalk${version}/source/utilities.js`)
script = script.replace("./vendor/ansi-styles/index.js", `./node_modules/chalk${version}/source/vendor/ansi-styles/index.js`)
script = script.replace("#ansi-styles", `./node_modules/chalk${version}/source/vendor/ansi-styles/index.js`)
script = script.replace("#supports-color", `./node_modules/chalk${version}/source/vendor/supports-color/index.js`)

process.stdout.write(script);
