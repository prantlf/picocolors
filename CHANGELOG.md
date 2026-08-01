# Changelog

## [1.6.0](https://github.com/prantlf/picocolors/compare/v1.5.0...v1.6.0) (2026-08-01)

### Features

* Support browsers with the Blink core ([721d16f](https://github.com/prantlf/picocolors/commit/721d16f9eb5a0359ba9ef7e5c6e442a3be8a6566))

## [1.5.0](https://github.com/prantlf/picocolors/compare/v1.4.0...v1.5.0) (2026-07-27)

### Features

* Add UMD output ([6abd71e](https://github.com/prantlf/picocolors/commit/6abd71e1a522ea0e272d24883d9cd6077c2cd6b8))

## [1.4.0](https://github.com/prantlf/picocolors/compare/v1.3.1...v1.4.0) (2026-07-27)

### Features

* Add support for overline ([201b631](https://github.com/prantlf/picocolors/commit/201b6312a541147621adf455d7087fa3d62a11a5))
* Add support for underlineDouble, underlineCurly, underlineDotted and underlineDashed ([a973cb3](https://github.com/prantlf/picocolors/commit/a973cb339ccf4e2ad48770009402cbfecb5a9c42))

## [1.3.1](https://github.com/prantlf/picocolors/compare/v1.3.0...v1.3.1) (2026-07-27)

### Bug Fixes

* Try publishing 1.3.1 ([04fe602](https://github.com/prantlf/picocolors/commit/04fe6023d9cdc2f4154c9028a9346b9eb92b77a1))

## [1.3.0](https://github.com/prantlf/picocolors/compare/v1.2.0...v1.3.0) (2026-07-27)

### Features

* Upgrade dependencies ([1c44af4](https://github.com/prantlf/picocolors/commit/1c44af4252da24336c03afe888ce62e64d638dbe))

## [1.2.0](https://github.com/prantlf/picocolors/releases/tag/v1.2.0) (2025-06-15)

- Support named exports in the ESM mode ([`fadeb10`](https://github.com/alexeyraspopov/picocolors/commit/fadeb104c862a5b94fc27864a714a9e769bc8736))
- Support named exports in TypeScript projects ([`314c773`](https://github.com/alexeyraspopov/picocolors/commit/314c773a01bfb34d0c5a5b8411e25cbe3854212f))

## [v1.1.1](https://github.com/alexeyraspopov/picocolors/releases/tag/v1.1.1) (2024-10-16)

- Moved TypeScript declarations to a `d.ts` file ([#82](https://github.com/alexeyraspopov/picocolors/pull/82))
- Reworked color detection algorithm to properly work with empty strings in `NO_COLOR` and `FORCE_COLOR` env variables ([#87](https://github.com/alexeyraspopov/picocolors/pull/87))
- Eliminated `require()` call to make the package compatible with some tools ([#87](https://github.com/alexeyraspopov/picocolors/pull/87))

## [v1.1.0](https://github.com/alexeyraspopov/picocolors/releases/tag/v1.1.0) (2024-09-02)

- Added bright color variants ([#55](https://github.com/alexeyraspopov/picocolors/pull/55))

## [v1.0.1](https://github.com/alexeyraspopov/picocolors/releases/tag/v1.0.1) (2024-05-13)

- Updated color detection mechanism to work properly on Vercel Edge Runtime ([#64](https://github.com/alexeyraspopov/picocolors/pull/64))
- Remove use of recursion to avoid possible stack overflow for very long inputs ([#56](https://github.com/alexeyraspopov/picocolors/pull/56))

## [v1.0.0](https://github.com/alexeyraspopov/picocolors/releases/tag/v1.0.0) (2021-10-12)

- Removed several code elements to reduce the package size ([#31](https://github.com/alexeyraspopov/picocolors/pull/31))
- Fixed optional flag for `createColors()` in TypeScript typings ([#34](https://github.com/alexeyraspopov/picocolors/pull/34))

## [v0.2.1](https://github.com/alexeyraspopov/picocolors/releases/tag/v0.2.1) (2021-10-04)

- Removed semicolons to reduce the package size ([#28](https://github.com/alexeyraspopov/picocolors/pull/28))
- Fixed type definitions ([#29](https://github.com/alexeyraspopov/picocolors/pull/29))
- Made `createColors()` use `isColorSupported` if no flag was provided ([`aaf57e1`](https://github.com/alexeyraspopov/picocolors/commit/aaf57e14b250112c6ad4fbeff08ad78cafc6c887))

## [v0.2.0](https://github.com/alexeyraspopov/picocolors/releases/tag/v0.2.0) (2021-10-04)

- Removed ESM Module to fix the rest of compatibility issues and reduce package size ([#26](https://github.com/alexeyraspopov/picocolors/pull/26))
- Added support for non-string inputs ([`3276400`](https://github.com/alexeyraspopov/picocolors/commit/3276400d5046c93ae56648e3db137a20b1f420b4))

## [v0.1.0](https://github.com/alexeyraspopov/picocolors/releases/tag/v0.1.0) (2021-09-27)

- Added CommonJS support ([#7](https://github.com/alexeyraspopov/picocolors/pull/7))
- Ensured Node.js 6+ support ([#8](https://github.com/alexeyraspopov/picocolors/pull/8))
- Added Browsers support ([#10](https://github.com/alexeyraspopov/picocolors/pull/10))
