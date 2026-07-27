# @prantlf/picocolors

The tiniest and the fastest library for terminal output formatting with ANSI colors.

```javascript
import pc from "@prantlf/picocolors"

console.log(
  pc.green(`How are ${pc.italic(`you`)} doing?`)
)
```

- **No dependencies.**
- **14 times** smaller and **2 times** faster than chalk.
- Used by popular tools like PostCSS, SVGO, Stylelint, and Browserslist.
- Node.js v6+ & browsers support. Support for both CJS and ESM projects.
- TypeScript type declarations included.
- [`NO_COLOR`](https://no-color.org/) friendly.

This is a fork of the original project with the following changes:

* Include native ESM output, which allows named imports [#60](https://github.com/alexeyraspopov/picocolors/pull/60).
* Add benchmarks for `chalk` 5, 6 and `yoctocolors` [#61](https://github.com/alexeyraspopov/picocolors/pull/61).

## Motivation

With `picocolors` we are trying to draw attention to the `node_modules` size
problem and promote performance-first culture.

## Prior Art

Credits go to the following projects:

- [Nanocolors](https://github.com/ai/nanocolors) by [@ai](https://github.com/ai)
- [Colorette](https://github.com/jorgebucaran/colorette) by [@jorgebucaran](https://github.com/jorgebucaran)
- [Kleur](https://github.com/lukeed/kleur) by [@lukeed](https://github.com/lukeed)
- [Colors.js](https://github.com/Marak/colors.js) by [@Marak](https://github.com/Marak)
- [Chalk](https://github.com/chalk/chalk) by [@sindresorhus](https://github.com/sindresorhus)

## Benchmarks

Versions of the benchmarked libraries:

```diff
$ node versions.js
  ansi-colors          4.1.3
  chalk4               4.1.2
  chalk5               5.6.2
  chalk6               6.0.0
  cli-color            2.0.4
  colorette            2.0.20
  kleur                4.1.5
  nanocolors           0.2.13
  yoctocolors          2.2.0
  picocolors-upstream  1.1.1
  picocolors-fork      1.3.0
```

The space in node_modules including sub-dependencies (bundling the default export):

```diff
$ node size.mjs
┌─────────────────────┬───────────┐
│ (index)             │ size (KB) │
├─────────────────────┼───────────┤
│ picocolors-fork     │ 4.93      │
│ picocolors-upstream │ 5.07      │
│ colorette           │ 6.08      │
│ chalk v4            │ 50.02     │
│ chalk v5            │ 17.02     │
│ chalk v6            │ 19.48     │
│ kleur               │ 3.84      │
│ kleur/colors        │ 3.1       │
│ ansi-colors         │ 10.37     │
│ cli-color           │ 148.61    │
│ nanocolors          │ 5.79      │
│ yoctocolors         │ 8.88      │
└─────────────────────┴───────────┘
```

Library loading time (CJS):

```diff
$ node loading.js
Results for CJS:
  chalk6                1.828 ms
  chalk5                0.680 ms
  chalk4                1.611 ms
  cli-color            10.098 ms
  ansi-colors           0.540 ms
  kleur                 0.710 ms
  kleur/colors          0.380 ms
  colorette             0.326 ms
  nanocolors            0.235 ms
  yoctocolors           0.422 ms
  picocolors-upstream   0.201 ms
+ picocolors-fork       0.116 ms
```

Library loading time (ESM):

```diff
$ node loading.js --esm
Results for ESM:
  chalk6                2.013 ms
  chalk5                1.064 ms
  chalk4                1.643 ms
  cli-color            10.370 ms
  ansi-colors           0.712 ms
  kleur                 0.524 ms
  kleur/colors          0.413 ms
  colorette             0.393 ms
  nanocolors            0.268 ms
  yoctocolors           0.616 ms
  picocolors-upstream   0.305 ms
+ picocolors-fork       0.191 ms
```

Benchmark for simple use case (CJS):

```diff
$ node simple.js
  chalk6                  68,573,353 ops/sec
  chalk5                  69,137,828 ops/sec
  chalk4                  68,711,660 ops/sec
  cli-color                5,064,464 ops/sec
  ansi-colors             15,463,310 ops/sec
  kleur                   77,459,981 ops/sec
  kleur/colors           119,534,192 ops/sec
  colorette              118,063,619 ops/sec
  nanocolors             117,970,528 ops/sec
  yoctocolors            118,834,601 ops/sec
  picocolors-upstream    118,489,063 ops/sec
+ picocolors-fork        117,626,245 ops/sec
```

Benchmark for simple use case (ESM):

```diff
$ node simple.mjs --expose-gc
benchmark                   avg (min … max) p75 / p99    (min … top 1%)
------------------------------------------- -------------------------------
chalk v4                       7.37 ns/iter   7.58 ns ██▃▄
                       (6.56 ns … 36.15 ns)  12.37 ns █████
                    ( 10.10  b … 287.17  b)  32.22  b █████▄▃▂▂▂▂▁▁▁▁▁▁▁▁▁▁

chalk v5                       4.54 ns/iter   4.56 ns  ▂█
                       (4.01 ns … 27.14 ns)   8.14 ns  ██▆
                    ( 15.79  b … 205.12  b)  16.22  b ▃███▃▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁

chalk v6                       7.51 ns/iter   7.70 ns     █▇
                       (6.39 ns … 28.04 ns)  11.09 ns     ██▇
                    (  5.10  b … 193.12  b)  32.22  b █▇█▆███▃▂▂▂▂▂▂▂▁▁▁▁▁▁

cli-color                    192.51 ns/iter 195.06 ns    ▅█▇▆
                    (183.24 ns … 252.04 ns) 211.75 ns   ▇█████▇▂
                    (248.76  b … 954.92  b) 608.55  b ▃██████████▆▄▇▃▃▂▂▂▂▁

ansi-colors                   63.46 ns/iter  64.42 ns   █
                     (57.01 ns … 249.59 ns)  89.97 ns  ▇██▂
                    ( 17.78  b … 443.13  b) 256.10  b ▅████▇▅▄▃▃▂▂▂▂▁▁▁▁▁▁▁

kleur                          7.58 ns/iter   7.68 ns  █▆
                       (7.00 ns … 24.14 ns)  10.58 ns  ██▄▅
                    (  7.34  b … 185.12  b)  32.25  b ▃████▆▂▂▂▁▂▂▁▁▁▁▁▁▁▁▁

kleur/colors                   4.69 ns/iter   4.68 ns ▄█
                       (4.38 ns … 15.23 ns)   8.53 ns ██
                    (  0.10  b … 104.10  b)   0.20  b ██▆▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁

colorette                      1.22 ns/iter   1.22 ns  ▅  █
                       (1.13 ns … 14.61 ns)   1.54 ns  █ ▅█  ▂
                    (  0.10  b … 169.03  b)   0.12  b ▅█▂██▃▂█▃▂▁▁▁▁▁▁▁▁▁▁▁

nanocolors                     1.20 ns/iter   1.21 ns █
                       (1.13 ns … 18.80 ns)   2.23 ns █
                    (  0.10  b … 160.49  b)   0.12  b █▆█▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁

yoctocolors                    1.22 ns/iter   1.21 ns ▆█
                       (1.13 ns … 13.34 ns)   2.66 ns ██
                    (  0.10  b … 152.40  b)   0.12  b ██▄▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁

picocolors-upstream            1.27 ns/iter   1.27 ns █▂
                       (1.18 ns … 15.08 ns)   2.40 ns ███
                    (  0.10  b … 149.17  b)   0.12  b ███▄▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁

picocolors-fork                1.29 ns/iter   1.29 ns  ▄ █
                       (1.18 ns … 18.88 ns)   1.74 ns  █ █
                    (  0.10  b … 140.91  b)   0.12  b ▇█▃███▄▂▄▁▁▁▁▁▁▁▁▁▁▁▁

                             ┌                                            ┐
                              ┬╷
                    chalk v4  │┤
                              ┴╵
                              ┬
                    chalk v5  │
                              ┴
                              ┬╷
                    chalk v6  │┤
                              ┴╵
                                                                    ╷┌┬   ╷
                   cli-color                                        ├┤│───┤
                                                                    ╵└┴   ╵
                                         ╷┬┐    ╷
                 ansi-colors             ├│├────┤
                                         ╵┴┘    ╵
                              ┬╷
                       kleur  │┤
                              ┴╵
                              ┬╷
                kleur/colors  │┤
                              ┴╵
                             ┬
                   colorette │
                             ┴
                             ┬
                  nanocolors │
                             ┴
                             ┬
                 yoctocolors │
                             ┴
                             ┬
         picocolors-upstream │
                             ┴
                             ┬
             picocolors-fork │
                             ┴
                             └                                            ┘
                             1.13 ns          106.44 ns           211.75 ns
```

Benchmark for complex use cases (CJS):

```diff
$ node complex.js
  chalk6                   4,059,023 ops/sec
  chalk5                   4,015,303 ops/sec
  chalk4                   4,139,517 ops/sec
  cli-color                  538,030 ops/sec
  ansi-colors              1,477,523 ops/sec
  kleur                    4,453,122 ops/sec
  kleur/colors             5,452,291 ops/sec
  colorette                6,335,219 ops/sec
  nanocolors               6,132,891 ops/sec
  yoctocolors              6,046,839 ops/sec
  picocolors-upstream     10,091,986 ops/sec
+ picocolors-fork         10,148,520 ops/sec
```

Benchmark for complex use cases (ESM):

```diff
$ node complex.mjs --expose-gc
benchmark                   avg (min … max) p75 / p99    (min … top 1%)
------------------------------------------- -------------------------------
chalk v4                     260.24 ns/iter 262.38 ns    █
                    (222.28 ns … 507.55 ns) 382.07 ns  ▄███
                    (  1.09 kb …   1.38 kb)   1.17 kb ▄████▄▃▂▄▃▃▄▄▂▁▂▂▁▂▁▁

chalk v5                     270.90 ns/iter 267.47 ns   █
                    (251.05 ns … 403.87 ns) 381.55 ns  ██▂
                    (  1.05 kb …   1.73 kb)   1.17 kb ▂███▂▁▁▁▁▁▁▁▁▁▁▁▂▂▂▁▁

chalk v6                     259.28 ns/iter 259.87 ns    █▂
                    (230.41 ns … 397.77 ns) 376.67 ns   ███
                    (870.70  b …   1.72 kb)   1.16 kb ▃████▆▂▁▁▁▁▁▁▂▁▂▁▂▁▁▂

yoctocolors                  166.99 ns/iter 165.63 ns  ▂█
                    (153.61 ns … 262.07 ns) 248.17 ns  ██▃
                    (667.22  b …   1.19 kb)   1.01 kb ▄███▃▁▁▁▁▁▁▁▁▁▁▂▂▁▁▁▁

cli-color                      1.95 µs/iter   2.03 µs  ▇ █
                        (1.88 µs … 2.09 µs)   2.08 µs  █▅█▇         ▂▂
                    (666.21  b …   5.11 kb)   5.00 kb ▄████▂▅▂▁▁▂▂▁▂██▇▅▄▄▂

ansi-colors                  707.96 ns/iter 707.85 ns    ██▃
                    (644.01 ns … 877.13 ns) 862.93 ns   ████▅
                    (  2.40 kb …   2.68 kb)   2.54 kb ▄▃█████▅▂▂▁▁▂▃▃▆▂▃▃▄▂

kleur                        236.75 ns/iter 230.01 ns  █
                    (217.05 ns … 399.87 ns) 372.77 ns  █
                    (880.78  b …   1.40 kb)   1.18 kb ▄██▂▁▁▁▁▁▁▁▁▁▁▁▁▁▁▂▂▂

kleur/colors                 188.97 ns/iter 189.25 ns    █
                    (170.24 ns … 315.00 ns) 270.79 ns  ▂██▄
                    (808.86  b …   1.24 kb)   1.04 kb ▃████▅▂▁▁▁▁▁▁▁▂▂▂▂▂▁▁

colorette                    155.99 ns/iter 156.29 ns    █▄
                    (139.11 ns … 237.07 ns) 223.49 ns   ███
                    (734.64  b …   1.21 kb)   1.04 kb ▂█████▂▁▁▁▁▁▁▁▁▂▂▂▂▂▂

nanocolors                   158.47 ns/iter 159.50 ns   ▂█▇
                    (143.69 ns … 228.91 ns) 215.79 ns  ▄███▅
                    (670.63  b …   1.18 kb)   1.01 kb ▃█████▄▁▁▁▁▁▁▁▁▁▂▂▂▂▂

picocolors-upstream           99.67 ns/iter 100.01 ns   ▄█
                     (86.72 ns … 229.00 ns) 162.16 ns  ▂██▄
                    (688.38  b …   1.14 kb) 697.07  b ▂████▄▂▁▁▁▁▁▁▁▁▂▁▁▂▁▁

picocolors-fork               98.33 ns/iter  98.48 ns   ▃█
                     (86.42 ns … 210.45 ns) 157.00 ns   ██▂
                    (634.79  b …   1.12 kb) 697.06  b ▂▇███▃▁▁▁▁▁▁▁▁▁▁▁▁▂▁▁

summary
  picocolors-fork
   1.01x faster than picocolors-upstream
   1.59x faster than colorette
   1.61x faster than nanocolors
   1.7x faster than yoctocolors
   1.92x faster than kleur/colors
   2.41x faster than kleur
   2.64x faster than chalk v6
   2.65x faster than chalk v4
   2.76x faster than chalk v5
   7.2x faster than ansi-colors
   19.87x faster than cli-color
```

## Usage

Picocolors provides an object which includes a variety of text coloring and formatting functions:

```javascript
import pc from "@prantlf/picocolors"
```

The object includes following coloring functions: `black`, `red`, `green`, `yellow`, `blue`, `magenta`, `cyan`, `white`, `gray`.

```javascript
console.log(`I see a ${pc.red("red door")} and I want it painted ${pc.black("black")}`)
```

The object also includes following background color modifier functions: `bgBlack`, `bgRed`, `bgGreen`, `bgYellow`, `bgBlue`, `bgMagenta`, `bgCyan`, `bgWhite` and bright variants `bgBlackBright`, `bgRedBright`, `bgGreenBright`, `bgYellowBright`, `bgBlueBright`, `bgMagentaBright`, `bgCyanBright`, `bgWhiteBright`.

```javascript
console.log(
  pc.bgBlack(
    pc.white(`Tom appeared on the sidewalk with a bucket of whitewash and a long-handled brush.`)
  )
)
```

Besides colors, the object includes following formatting functions: `dim`, `bold`, `hidden`, `italic`, `underline`, `strikethrough`, `reset`, `inverse` and bright variants `blackBright`, `redBright`, `greenBright`, `yellowBright`, `blueBright`, `magentaBright`, `cyanBright`, `whiteBright`.

```javascript
for (let task of tasks) {
  console.log(`${pc.bold(task.name)} ${pc.dim(task.durationMs + "ms")}`)
}
```

The library provides additional utilities to ensure the best results for the task:

- `isColorSupported` — boolean, explicitly tells whether or not the colors or formatting appear on the screen

  ```javascript
  import pc from "@prantlf/picocolors"

  if (pc.isColorSupported) {
    console.log("Yay! This script can use colors and formatters")
  }
  ```

- `createColors(enabled)` — a function that returns a new API object with manually defined color support configuration

  ```javascript
  import pc from "@prantlf/picocolors"

  let { red, bgWhite } = pc.createColors(options.enableColors)
  ```

All functions from the exported object are available as named exports too:

```javascript
import { red, green, bold, reset } from "@prantlf/picocolors"
```

## Replacing `chalk`

1. Replace package name in import:

   ```diff
   - import chalk from 'chalk'
   + import pico from '@prantlf/picocolors'
   ```

2. Replace variable:

   ```diff
   - chalk.red(text)
   + pico.red(text)
   ```

3. Replace chains to nested calls:

   ```diff
   - chalk.red.bold(text)
   + pico.red(pico.bold(text))
   ```

4. You can use [`colorize-template`](https://github.com/usmanyunusov/colorize-template)
   to replace chalk’s tagged template literal.

   ```diff
   + import { createColorize } from 'colorize-template'

   + let colorize = createColorize(pico)
   - chalk.red.bold`full {yellow ${"text"}}`
   + colorize`{red.bold full {yellow ${"text"}}}`
   ```
