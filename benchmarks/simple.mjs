/* @prettier */
import { run, bench, boxplot } from "mitata"

import * as colorette from "colorette"
import kleur from "kleur"
import * as kleurColors from "kleur/colors"
import chalk4 from "chalk4"
import chalk5 from "chalk5"
import chalk6 from "chalk6"
import ansi from "ansi-colors"
import cliColor from "cli-color"
import picocolorsFork from "../picocolors.js"
import picocolorsUpstream from "picocolors-upstream"
import * as nanocolors from "nanocolors"
import * as yoctocolors from "yoctocolors"
import { styleText } from "node:util"

console.log(colorette.green("colorette"))
console.log(kleur.green("kleur"))
console.log(chalk4.green("chalk4"))
console.log(chalk5.green("chalk5"))
console.log(chalk6.green("chalk6"))
console.log(ansi.green("ansi"))
console.log(cliColor.green("cliColor"))
console.log(picocolorsFork.green("picocolors-fork"))
console.log(picocolorsUpstream.green("picocolors-upstream"))
console.log(nanocolors.green("nanocolors"))
console.log(yoctocolors.green("yoctocolors"))
console.log(styleText("green", "styleText"))

boxplot(() => {
	bench("chalk v4", () => {
		return chalk4.red("Add plugin to use time limit")
	})
	bench("chalk v5", () => {
		return chalk5.red("Add plugin to use time limit")
	})
	bench("chalk v6", () => {
		return chalk6.red("Add plugin to use time limit")
	})
	bench("cli-color", () => {
		return cliColor.red("Add plugin to use time limit")
	})
	bench("ansi-colors", () => {
		return ansi.red("Add plugin to use time limit")
	})
	bench("kleur", () => {
		return kleur.red("Add plugin to use time limit")
	})
	bench("kleur/colors", () => {
		return kleurColors.red("Add plugin to use time limit")
	})
	bench("colorette", () => {
		return colorette.red("Add plugin to use time limit")
	})
	bench("nanocolors", () => {
		return nanocolors.red("Add plugin to use time limit")
	})
	bench("yoctocolors", () => {
		return yoctocolors.red("Add plugin to use time limit")
	})
	bench("styleText", () => {
		return styleText("red", "Add plugin to use time limit")
	})
	bench("picocolors-upstream", () => {
		return picocolorsUpstream.red("Add plugin to use time limit")
	})
	bench("picocolors-fork", () => {
		return picocolorsFork.red("Add plugin to use time limit")
	})
})

await run()
