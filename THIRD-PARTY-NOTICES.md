# Third-party notices

The Construct is MIT licensed (see [LICENSE](LICENSE)). It depends on the
packages below, which carry their own licences. Those licences travel with the
code: if you ship a game built from the Construct, you are redistributing these
packages and their notice requirements apply to you.

This file is generated from `package-lock.json` by
`scripts/gen-third-party-notices.mjs`. Do not edit it by hand — run
`npm run notices`. Full licence texts are in each package's directory under
`node_modules/` after an install.

_Generated from lockfile version 3. 38 runtime packages, 204 development-only._

## Read these before you ship

The following runtime dependencies are not under a permissive MIT/BSD/ISC
licence. They reach the browser bundle, so their terms apply to what you
distribute.

| Package | Version | License |
| --- | --- | --- |
| `dompurify` | 3.3.1 | (MPL-2.0 OR Apache-2.0) |
| `dompurify` | 3.4.15 | (MPL-2.0 OR Apache-2.0) |
| `jschardet` | 3.1.4 | LGPL-2.1+ |

Notes:

- `dompurify` is dual-licensed **MPL-2.0 OR Apache-2.0** — elect Apache-2.0 and
  the file-level copyleft in MPL does not apply to you.
- `jschardet` is **LGPL-2.1+**, which expects recipients to be able to replace
  the library. Bundling and minifying it into a single artifact makes that hard
  to honour. It arrives through the editor stack rather than through the game
  runtime, so if you are not shipping Crowdy Studio in your build, confirm it is
  tree-shaken out. If you are, get the position reviewed.

## Runtime dependencies

These are the packages that can reach a shipped build.

| Package | Version | License |
| --- | --- | --- |
| `@codingame/monaco-vscode-api` | 25.1.2 | MIT |
| `@codingame/monaco-vscode-base-service-override` | 25.1.2 | MIT |
| `@codingame/monaco-vscode-editor-api` | 25.1.2 | MIT |
| `@codingame/monaco-vscode-environment-service-override` | 25.1.2 | MIT |
| `@codingame/monaco-vscode-extensions-service-override` | 25.1.2 | MIT |
| `@codingame/monaco-vscode-files-service-override` | 25.1.2 | MIT |
| `@codingame/monaco-vscode-host-service-override` | 25.1.2 | MIT |
| `@codingame/monaco-vscode-layout-service-override` | 25.1.2 | MIT |
| `@codingame/monaco-vscode-quickaccess-service-override` | 25.1.2 | MIT |
| `@crowdedkingdoms/crowdyjs` | 17.5.0 | MIT |
| `@graphql-typed-document-node/core` | 3.2.0 | MIT |
| `@pixi/colord` | 2.9.6 | MIT |
| `@types/earcut` | 3.0.0 | MIT |
| `@types/trusted-types` | 2.0.7 | MIT |
| `@vscode/iconv-lite-umd` | 0.7.1 | MIT |
| `@vscode/tree-sitter-wasm` | 0.3.1 | MIT |
| `@webgpu/types` | 0.1.72 | BSD-3-Clause |
| `@xmldom/xmldom` | 0.8.15 | MIT |
| `dompurify` | 3.3.1 | (MPL-2.0 OR Apache-2.0) |
| `dompurify` | 3.4.15 | (MPL-2.0 OR Apache-2.0) |
| `earcut` | 3.2.3 | ISC |
| `eventemitter3` | 5.0.4 | MIT |
| `gifuct-js` | 2.1.2 | MIT |
| `graphql` | 16.14.2 | MIT |
| `graphql-ws` | 6.2.1 | MIT |
| `ismobilejs` | 1.1.1 | MIT |
| `js-binary-schema-parser` | 2.0.3 | MIT |
| `jschardet` | 3.1.4 | LGPL-2.1+ |
| `marked` | 14.0.0 | MIT |
| `parse-svg-path` | 0.2.0 | MIT |
| `pixi.js` | 8.20.1 | MIT |
| `three` | 0.185.1 | MIT |
| `tiny-lru` | 11.4.7 | BSD-3-Clause |
| `vscode-jsonrpc` | 8.2.0 | MIT |
| `vscode-languageserver-protocol` | 3.17.5 | MIT |
| `vscode-languageserver-types` | 3.17.5 | MIT |
| `web-tree-sitter` | 0.26.11 | MIT |
| `ws` | 8.21.3 | MIT |

## Development dependencies

Build, test, and tooling only. These do not ship in a production build, and
their notice requirements generally do not follow your game.

| Package | Version | License |
| --- | --- | --- |
| `@cacheable/memory` | 2.2.0 | MIT |
| `@cacheable/utils` | 2.5.0 | MIT |
| `@crowdedkingdoms/crowdy-dsh` | 0.3.3 | MIT |
| `@dimforge/rapier3d-compat` | 0.12.0 | Apache-2.0 |
| `@esbuild/aix-ppc64` | 0.25.12 | MIT |
| `@esbuild/android-arm` | 0.25.12 | MIT |
| `@esbuild/android-arm64` | 0.25.12 | MIT |
| `@esbuild/android-x64` | 0.25.12 | MIT |
| `@esbuild/darwin-arm64` | 0.25.12 | MIT |
| `@esbuild/darwin-x64` | 0.25.12 | MIT |
| `@esbuild/freebsd-arm64` | 0.25.12 | MIT |
| `@esbuild/freebsd-x64` | 0.25.12 | MIT |
| `@esbuild/linux-arm` | 0.25.12 | MIT |
| `@esbuild/linux-arm64` | 0.25.12 | MIT |
| `@esbuild/linux-ia32` | 0.25.12 | MIT |
| `@esbuild/linux-loong64` | 0.25.12 | MIT |
| `@esbuild/linux-mips64el` | 0.25.12 | MIT |
| `@esbuild/linux-ppc64` | 0.25.12 | MIT |
| `@esbuild/linux-riscv64` | 0.25.12 | MIT |
| `@esbuild/linux-s390x` | 0.25.12 | MIT |
| `@esbuild/linux-x64` | 0.25.12 | MIT |
| `@esbuild/netbsd-arm64` | 0.25.12 | MIT |
| `@esbuild/netbsd-x64` | 0.25.12 | MIT |
| `@esbuild/openbsd-arm64` | 0.25.12 | MIT |
| `@esbuild/openbsd-x64` | 0.25.12 | MIT |
| `@esbuild/openharmony-arm64` | 0.25.12 | MIT |
| `@esbuild/sunos-x64` | 0.25.12 | MIT |
| `@esbuild/win32-arm64` | 0.25.12 | MIT |
| `@esbuild/win32-ia32` | 0.25.12 | MIT |
| `@esbuild/win32-x64` | 0.25.12 | MIT |
| `@eslint-community/eslint-utils` | 4.10.1 | MIT |
| `@eslint-community/regexpp` | 4.12.2 | MIT |
| `@eslint/config-array` | 0.23.5 | Apache-2.0 |
| `@eslint/config-helpers` | 0.7.0 | Apache-2.0 |
| `@eslint/core` | 1.2.1 | Apache-2.0 |
| `@eslint/js` | 10.0.1 | MIT |
| `@eslint/object-schema` | 3.0.5 | Apache-2.0 |
| `@eslint/plugin-kit` | 0.7.3 | Apache-2.0 |
| `@humanfs/core` | 0.19.2 | Apache-2.0 |
| `@humanfs/node` | 0.16.8 | Apache-2.0 |
| `@humanfs/types` | 0.15.0 | Apache-2.0 |
| `@humanwhocodes/module-importer` | 1.0.1 | Apache-2.0 |
| `@humanwhocodes/retry` | 0.4.3 | Apache-2.0 |
| `@jridgewell/sourcemap-codec` | 1.6.0 | MIT |
| `@keyv/bigmap` | 1.3.1 | MIT |
| `@keyv/serialize` | 1.1.1 | MIT |
| `@napi-rs/lzma-linux-x64-gnu` | 1.5.1 | MIT |
| `@playwright/test` | 1.63.0 | Apache-2.0 |
| `@rollup/rollup-android-arm-eabi` | 4.63.1 | MIT |
| `@rollup/rollup-android-arm64` | 4.63.1 | MIT |
| `@rollup/rollup-darwin-arm64` | 4.63.1 | MIT |
| `@rollup/rollup-darwin-x64` | 4.63.1 | MIT |
| `@rollup/rollup-freebsd-arm64` | 4.63.1 | MIT |
| `@rollup/rollup-freebsd-x64` | 4.63.1 | MIT |
| `@rollup/rollup-linux-arm-gnueabihf` | 4.63.1 | MIT |
| `@rollup/rollup-linux-arm-musleabihf` | 4.63.1 | MIT |
| `@rollup/rollup-linux-arm64-gnu` | 4.63.1 | MIT |
| `@rollup/rollup-linux-arm64-musl` | 4.63.1 | MIT |
| `@rollup/rollup-linux-loong64-gnu` | 4.63.1 | MIT |
| `@rollup/rollup-linux-loong64-musl` | 4.63.1 | MIT |
| `@rollup/rollup-linux-ppc64-gnu` | 4.63.1 | MIT |
| `@rollup/rollup-linux-ppc64-musl` | 4.63.1 | MIT |
| `@rollup/rollup-linux-riscv64-gnu` | 4.63.1 | MIT |
| `@rollup/rollup-linux-riscv64-musl` | 4.63.1 | MIT |
| `@rollup/rollup-linux-s390x-gnu` | 4.63.1 | MIT |
| `@rollup/rollup-linux-x64-gnu` | 4.63.1 | MIT |
| `@rollup/rollup-linux-x64-musl` | 4.63.1 | MIT |
| `@rollup/rollup-openbsd-x64` | 4.63.1 | MIT |
| `@rollup/rollup-openharmony-arm64` | 4.63.1 | MIT |
| `@rollup/rollup-win32-arm64-msvc` | 4.63.1 | MIT |
| `@rollup/rollup-win32-ia32-msvc` | 4.63.1 | MIT |
| `@rollup/rollup-win32-x64-gnu` | 4.63.1 | MIT |
| `@rollup/rollup-win32-x64-msvc` | 4.63.1 | MIT |
| `@standard-schema/spec` | 1.1.0 | MIT |
| `@tweenjs/tween.js` | 23.1.3 | MIT |
| `@types/chai` | 5.2.3 | MIT |
| `@types/deep-eql` | 4.0.2 | MIT |
| `@types/esrecurse` | 4.3.1 | MIT |
| `@types/estree` | 1.0.9 | MIT |
| `@types/json-schema` | 7.0.15 | MIT |
| `@types/node` | 20.19.43 | MIT |
| `@types/stats.js` | 0.17.4 | MIT |
| `@types/three` | 0.185.4 | MIT |
| `@types/webxr` | 0.5.24 | MIT |
| `@types/whatwg-mimetype` | 3.0.2 | MIT |
| `@types/ws` | 8.18.1 | MIT |
| `@typescript-eslint/eslint-plugin` | 8.70.0 | MIT |
| `@typescript-eslint/parser` | 8.70.0 | MIT |
| `@typescript-eslint/project-service` | 8.70.0 | MIT |
| `@typescript-eslint/scope-manager` | 8.70.0 | MIT |
| `@typescript-eslint/tsconfig-utils` | 8.70.0 | MIT |
| `@typescript-eslint/type-utils` | 8.70.0 | MIT |
| `@typescript-eslint/types` | 8.70.0 | MIT |
| `@typescript-eslint/typescript-estree` | 8.70.0 | MIT |
| `@typescript-eslint/utils` | 8.70.0 | MIT |
| `@typescript-eslint/visitor-keys` | 8.70.0 | MIT |
| `@vitest/expect` | 4.1.11 | MIT |
| `@vitest/mocker` | 4.1.11 | MIT |
| `@vitest/pretty-format` | 4.1.11 | MIT |
| `@vitest/runner` | 4.1.11 | MIT |
| `@vitest/snapshot` | 4.1.11 | MIT |
| `@vitest/spy` | 4.1.11 | MIT |
| `@vitest/utils` | 4.1.11 | MIT |
| `acorn` | 8.18.0 | MIT |
| `acorn-jsx` | 5.3.2 | MIT |
| `ajv` | 6.15.0 | MIT |
| `assertion-error` | 2.0.1 | MIT |
| `balanced-match` | 4.0.4 | MIT |
| `brace-expansion` | 5.0.9 | MIT |
| `buffer-image-size` | 0.6.4 | MIT |
| `cacheable` | 2.5.0 | MIT |
| `chai` | 6.2.2 | MIT |
| `convert-source-map` | 2.0.0 | MIT |
| `cross-spawn` | 7.0.6 | MIT |
| `debug` | 4.4.3 | MIT |
| `deep-is` | 0.1.4 | MIT |
| `entities` | 7.0.1 | BSD-2-Clause |
| `es-module-lexer` | 2.3.2 | MIT |
| `esbuild` | 0.25.12 | MIT |
| `escape-string-regexp` | 4.0.0 | MIT |
| `eslint` | 10.10.0 | MIT |
| `eslint-scope` | 9.1.2 | BSD-2-Clause |
| `eslint-visitor-keys` | 3.4.3 | Apache-2.0 |
| `eslint-visitor-keys` | 5.0.1 | Apache-2.0 |
| `espree` | 11.2.0 | BSD-2-Clause |
| `esquery` | 1.7.0 | BSD-3-Clause |
| `esrecurse` | 4.3.0 | BSD-2-Clause |
| `estraverse` | 5.3.0 | BSD-2-Clause |
| `estree-walker` | 3.0.3 | MIT |
| `esutils` | 2.0.3 | BSD-2-Clause |
| `expect-type` | 1.4.0 | Apache-2.0 |
| `fast-deep-equal` | 3.1.3 | MIT |
| `fast-json-stable-stringify` | 2.1.0 | MIT |
| `fast-levenshtein` | 2.0.6 | MIT |
| `fdir` | 6.5.0 | MIT |
| `fflate` | 0.8.3 | MIT |
| `file-entry-cache` | 11.1.5 | MIT |
| `find-up` | 5.0.0 | MIT |
| `flat-cache` | 6.1.23 | MIT |
| `flatted` | 3.4.4 | ISC |
| `fsevents` | 2.3.3 | MIT |
| `glob-parent` | 6.0.2 | ISC |
| `happy-dom` | 20.14.0 | MIT |
| `hashery` | 1.5.1 | MIT |
| `hookified` | 1.15.1 | MIT |
| `hookified` | 2.2.0 | MIT |
| `ignore` | 5.3.2 | MIT |
| `ignore` | 7.0.8 | MIT |
| `imurmurhash` | 0.1.4 | MIT |
| `is-extglob` | 2.1.1 | MIT |
| `is-glob` | 4.0.3 | MIT |
| `isexe` | 2.0.0 | ISC |
| `json-schema-traverse` | 0.4.1 | MIT |
| `json-stable-stringify-without-jsonify` | 1.0.1 | MIT |
| `keyv` | 5.6.0 | MIT |
| `levn` | 0.4.1 | MIT |
| `locate-path` | 6.0.0 | MIT |
| `magic-string` | 0.30.21 | MIT |
| `meshoptimizer` | 1.1.1 | MIT |
| `minimatch` | 10.2.6 | BlueOak-1.0.0 |
| `ms` | 2.1.3 | MIT |
| `nanoid` | 3.3.18 | MIT |
| `natural-compare` | 1.4.0 | MIT |
| `obug` | 2.1.4 | MIT |
| `optionator` | 0.9.4 | MIT |
| `p-limit` | 3.1.0 | MIT |
| `p-locate` | 5.0.0 | MIT |
| `path-exists` | 4.0.0 | MIT |
| `path-key` | 3.1.1 | MIT |
| `pathe` | 2.0.3 | MIT |
| `picocolors` | 1.1.1 | ISC |
| `picomatch` | 4.0.7 | MIT |
| `playwright` | 1.63.0 | Apache-2.0 |
| `playwright-core` | 1.63.0 | Apache-2.0 |
| `postcss` | 8.5.28 | MIT |
| `prelude-ls` | 1.2.1 | MIT |
| `prettier` | 3.9.6 | MIT |
| `punycode` | 2.3.1 | MIT |
| `qified` | 0.10.1 | MIT |
| `rollup` | 4.63.1 | MIT |
| `semver` | 7.8.5 | ISC |
| `shebang-command` | 2.0.0 | MIT |
| `shebang-regex` | 3.0.0 | MIT |
| `siginfo` | 2.0.0 | ISC |
| `source-map-js` | 1.2.1 | BSD-3-Clause |
| `stackback` | 0.0.2 | MIT |
| `std-env` | 4.2.0 | MIT |
| `tinybench` | 2.9.0 | MIT |
| `tinyexec` | 1.3.1 | MIT |
| `tinyglobby` | 0.2.17 | MIT |
| `tinyrainbow` | 3.1.1 | MIT |
| `ts-api-utils` | 2.5.0 | MIT |
| `type-check` | 0.4.0 | MIT |
| `typescript` | 5.8.3 | Apache-2.0 |
| `typescript-eslint` | 8.70.0 | MIT |
| `undici-types` | 6.21.0 | MIT |
| `uri-js` | 4.4.1 | BSD-2-Clause |
| `vite` | 6.4.3 | MIT |
| `vitest` | 4.1.11 | MIT |
| `whatwg-mimetype` | 3.0.0 | MIT |
| `which` | 2.0.2 | ISC |
| `why-is-node-running` | 2.3.0 | MIT |
| `word-wrap` | 1.2.5 | MIT |
| `yocto-queue` | 0.1.0 | MIT |
