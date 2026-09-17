#!/usr/bin/env node
// Regenerates THIRD-PARTY-NOTICES.md from package-lock.json.
// No dependencies, no install needed: the lockfile carries a license field per package.
// Run: npm run notices  (and `npm run notices -- --check` in CI to fail on drift)

import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'THIRD-PARTY-NOTICES.md');
const lock = JSON.parse(readFileSync(join(root, 'package-lock.json'), 'utf8'));

// Licenses that need a look before they ship in the browser bundle.
const FLAG = /GPL|MPL|EUPL|CDDL|CPL|EPL/;

const pkgs = Object.entries(lock.packages)
  .filter(([path]) => path.startsWith('node_modules/'))
  .map(([path, meta]) => ({
    name: path.slice(path.lastIndexOf('node_modules/') + 'node_modules/'.length),
    version: meta.version ?? '',
    license: meta.license ?? 'UNKNOWN',
    runtime: !meta.dev,
  }))
  .sort((a, b) => a.name.localeCompare(b.name) || a.version.localeCompare(b.version));

const dedupe = (list) => {
  const seen = new Map();
  for (const p of list) seen.set(`${p.name}@${p.version}`, p);
  return [...seen.values()];
};

const runtime = dedupe(pkgs.filter((p) => p.runtime));
const dev = dedupe(pkgs.filter((p) => !p.runtime));
const flagged = runtime.filter((p) => FLAG.test(p.license));

const table = (list) =>
  ['| Package | Version | License |', '| --- | --- | --- |']
    .concat(list.map((p) => `| \`${p.name}\` | ${p.version} | ${p.license} |`))
    .join('\n');

const doc = `# Third-party notices

The Construct is MIT licensed (see [LICENSE](LICENSE)). It depends on the
packages below, which carry their own licences. Those licences travel with the
code: if you ship a game built from the Construct, you are redistributing these
packages and their notice requirements apply to you.

This file is generated from \`package-lock.json\` by
\`scripts/gen-third-party-notices.mjs\`. Do not edit it by hand — run
\`npm run notices\`. Full licence texts are in each package's directory under
\`node_modules/\` after an install.

_Generated from lockfile version ${lock.lockfileVersion}. ${runtime.length} runtime packages, ${dev.length} development-only._

${
  flagged.length
    ? `## Read these before you ship

The following runtime dependencies are not under a permissive MIT/BSD/ISC
licence. They reach the browser bundle, so their terms apply to what you
distribute.

${table(flagged)}

Notes:

- \`dompurify\` is dual-licensed **MPL-2.0 OR Apache-2.0** — elect Apache-2.0 and
  the file-level copyleft in MPL does not apply to you.
- \`jschardet\` is **LGPL-2.1+**, which expects recipients to be able to replace
  the library. Bundling and minifying it into a single artifact makes that hard
  to honour. It arrives through the editor stack rather than through the game
  runtime, so if you are not shipping Crowdy Studio in your build, confirm it is
  tree-shaken out. If you are, get the position reviewed.

`
    : ''
}## Runtime dependencies

These are the packages that can reach a shipped build.

${table(runtime)}

## Development dependencies

Build, test, and tooling only. These do not ship in a production build, and
their notice requirements generally do not follow your game.

${table(dev)}
`;

if (process.argv.includes('--check')) {
  let current = '';
  try {
    current = readFileSync(out, 'utf8');
  } catch {
    /* missing file counts as drift */
  }
  if (current !== doc) {
    console.error('THIRD-PARTY-NOTICES.md is out of date. Run: npm run notices');
    process.exit(1);
  }
  console.log('THIRD-PARTY-NOTICES.md is up to date.');
} else {
  writeFileSync(out, doc);
  console.log(
    `Wrote THIRD-PARTY-NOTICES.md — ${runtime.length} runtime, ${dev.length} dev, ${flagged.length} flagged.`,
  );
}
