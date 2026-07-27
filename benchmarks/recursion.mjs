/* @prettier */
import { run, bench, summary } from "mitata"

import * as colorette from "colorette"
import kleur from "kleur"
import * as kleurColors from "kleur/colors"
import chalk4 from "chalk4"
import chalk5 from "chalk5"
import chalk6 from "chalk6"
import ansi from "ansi-colors"
import cliColor from "cli-color"
import picocolors from "../picocolors.js"
import * as nanocolors from "nanocolors"
import * as yoctocolors from "yoctocolors"
import { styleText } from "node:util"

let count = 1000
let input = "lorem ipsum dolor sit amet"

summary(() => {
	bench("chalk v4", () => {
		return chalk4.blue(chalk4.red(input).repeat(count))
	})

	bench("chalk v5", () => {
		return chalk5.blue(chalk5.red(input).repeat(count))
	})

	bench("chalk v6", () => {
		return chalk6.blue(chalk6.red(input).repeat(count))
	})

	bench("cli-color", () => {
		return cliColor.blue(cliColor.red(input).repeat(count))
	})

	bench("ansi-colors", () => {
		return ansi.blue(ansi.red(input).repeat(count))
	})

	bench("kleur", () => {
		return kleur.blue(kleur.red(input).repeat(count))
	})

	bench("kleur/colors", () => {
		return kleurColors.blue(kleurColors.red(input).repeat(count))
	})

	bench("colorette", () => {
		return colorette.blue(colorette.red(input).repeat(count))
	})

	bench("nanocolors", () => {
		return nanocolors.blue(nanocolors.red(input).repeat(count))
	})

	bench("yoctocolors", () => {
		return yoctocolors.blue(yoctocolors.red(input).repeat(count))
	})

	bench("styleText", () => {
		return styleText("blue", styleText("red", input).repeat(count))
	})

	bench("picocolors", () => {
		return picocolors.blue(picocolors.red(input).repeat(count))
	})
})

await run()
