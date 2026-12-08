// Runs after `tsc` in each component's `types` script. tsc copies import
// specifiers into the emitted .d.ts files as written in src/, so a component
// that imports another component's source (for example
// `../../layoutElement/src/auroElement.js`) ends up with a declaration that
// points at a src/ file. The package only ships components/*/dist/, so
// consumers can't resolve it and the class loses its base type.
//
// Each component's tsconfig maps src/ to dist/ with the same layout, so the
// fix is to point those specifiers at the other component's dist/ instead.
// Relative specifiers that leave the package for anything other than another
// component's src/ fail the build, because nothing outside components/*/dist/
// ships.

import fs from 'node:fs';
import path from 'node:path';

const packageDir = process.cwd();
const srcDir = path.join(packageDir, 'src');
const distDir = path.join(packageDir, 'dist');
const componentsDir = path.dirname(packageDir);

// Matches `from '…'`, `import '…'`, and `import('…')` specifiers.
const SPECIFIER_RE = /(\bfrom\s*|\bimport\s*\(\s*|\bimport\s+)(['"])(\.{1,2}\/[^'"]+)\2/gu;

const listDeclarations = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
  const fullPath = path.join(dir, entry.name);
  if (entry.isDirectory()) return listDeclarations(fullPath);
  return entry.name.endsWith('.d.ts') ? [fullPath] : [];
});

const toPosix = (value) => value.split(path.sep).join('/');

const isInside = (child, parent) => {
  const relative = path.relative(parent, child);
  return relative !== '' && !relative.startsWith('..') && !path.isAbsolute(relative);
};

if (!fs.existsSync(distDir)) {
  process.exit(0);
}

const errors = [];
let rewritten = 0;

for (const file of listDeclarations(distDir)) {
  const original = fs.readFileSync(file, 'utf8');
  // The specifier was written relative to the matching file in src/.
  const sourceDir = path.join(srcDir, path.relative(distDir, path.dirname(file)));

  const updated = original.replace(SPECIFIER_RE, (match, prefix, quote, specifier) => {
    const target = path.resolve(sourceDir, specifier);

    if (isInside(target, srcDir)) return match;

    const [component, folder, ...rest] = path.relative(componentsDir, target).split(path.sep);
    if (isInside(target, componentsDir) && folder === 'src' && rest.length) {
      const distTarget = path.join(componentsDir, component, 'dist', ...rest);
      let next = toPosix(path.relative(path.dirname(file), distTarget));
      if (!next.startsWith('.')) next = `./${next}`;
      rewritten += 1;
      return `${prefix}${quote}${next}${quote}`;
    }

    errors.push(`${toPosix(path.relative(packageDir, file))}: '${specifier}' points outside components/*/src, which isn't published`);
    return match;
  });

  if (updated !== original) fs.writeFileSync(file, updated);
}

if (errors.length) {
  console.error('✗ Declaration files reference files that are not published:');
  for (const error of errors) console.error(`  ${error}`);
  process.exit(1);
}

if (rewritten) {
  console.log(`Pointed ${rewritten} declaration import${rewritten === 1 ? '' : 's'} at published dist/ files.`);
}
