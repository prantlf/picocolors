let pc = require("../picocolors.umd.js")
let assert = require("assert")

test("import all", () => {
	assert.equal(typeof pc, "object")
	assert.equal(typeof pc.bold, "function")
	assert.equal(typeof pc.createColors, "function")
})

function test(name, fn) {
	try {
		fn()
		console.log(pc.green("✓ " + name))
	} catch (error) {
		console.log(pc.red("✗ " + name))
		throw error
	}
}
