#!/usr/bin/env node
// Verifies that the type declarations auro-formkit publishes work in a strict
// TypeScript project. It copies only the files `npm pack` would publish into a
// throwaway project, links the package's runtime `dependencies`, and runs tsc
// with `skipLibCheck: false` against a file that checks every custom element
// class is assignable to HTMLElement.
//
// This catches declarations that point at files the package doesn't ship (for
// example another component's src/ folder or a private workspace package),
// which TypeScript can't follow, so the class silently loses its base type.

import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REPO_MODULES = path.join(REPO_ROOT, 'node_modules');
const TSC = path.join(REPO_MODULES, 'typescript', 'bin', 'tsc');
const MODULE_RESOLUTIONS = [
  { module: 'ESNext', moduleResolution: 'bundler' },
  { module: 'NodeNext', moduleResolution: 'NodeNext' },
];

const rootPkg = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, 'package.json'), 'utf8'));
const manifestPath = path.join(REPO_ROOT, 'custom-elements.json');

if (!fs.existsSync(manifestPath)) {
  console.error('✗ published-types check failed: custom-elements.json is missing. Run `npm run build` first.');
  process.exit(1);
}

// Each custom element in the manifest, paired with the `/class` entry point
// that should export it.
function collectElements() {
  const classEntries = Object.entries(rootPkg.exports)
    .filter(([key, value]) => key.endsWith('/class') && value && typeof value === 'object' && value.types);

  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const elements = [];
  const failures = [];

  for (const mod of manifest.modules) {
    for (const declaration of mod.declarations ?? []) {
      if (!declaration.customElement || !declaration.tagName) continue;

      const [, component] = mod.path.match(/^components\/([^/]+)\//u) ?? [];
      const entry = classEntries.find(([, value]) => value.types.startsWith(`./components/${component}/dist/`));

      if (!entry) {
        failures.push(`${declaration.name} (${mod.path}) has no "/class" entry in package.json exports`);
        continue;
      }

      elements.push({ name: declaration.name, specifier: `${rootPkg.name}/${entry[0].slice(2)}` });
    }
  }

  return { elements, failures };
}

// Symlinks a dependency and everything it depends on from the repo's
// node_modules, so the throwaway project resolves exactly what a consumer
// installing auro-formkit would get, and nothing else.
function linkDependency(name, modulesDir, linked) {
  if (linked.has(name)) return;
  linked.add(name);

  const source = path.join(REPO_MODULES, name);
  if (!fs.existsSync(source)) {
    throw new Error(`dependency "${name}" isn't installed in node_modules; run \`npm install\``);
  }

  const destination = path.join(modulesDir, name);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.symlinkSync(fs.realpathSync(source), destination, 'dir');

  const pkg = JSON.parse(fs.readFileSync(path.join(source, 'package.json'), 'utf8'));
  for (const dependency of Object.keys(pkg.dependencies ?? {})) {
    linkDependency(dependency, modulesDir, linked);
  }
}

function createConsumer(elements) {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'auro-formkit-types-')));
  const modulesDir = path.join(dir, 'node_modules');
  const packageDir = path.join(modulesDir, ...rootPkg.name.split('/'));

  const packOutput = execFileSync('npm', ['pack', '--dry-run', '--json', '--ignore-scripts'], {
    cwd: REPO_ROOT,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
  });
  const [{ files }] = JSON.parse(packOutput);

  for (const { path: file } of files) {
    const destination = path.join(packageDir, file);
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    fs.copyFileSync(path.join(REPO_ROOT, file), destination);
  }

  const linked = new Set();
  for (const dependency of Object.keys(rootPkg.dependencies ?? {})) {
    linkDependency(dependency, modulesDir, linked);
  }

  fs.writeFileSync(path.join(dir, 'package.json'), JSON.stringify({ name: 'consumer', private: true, type: 'module' }));

  const imports = elements.map(({ name, specifier }) => `import type { ${name} } from '${specifier}';`);
  const checks = elements.map(({ name }) => `export type Check${name} = IsHTMLElement<${name}>;`);
  fs.writeFileSync(
    path.join(dir, 'check.ts'),
    [...imports, '', 'type IsHTMLElement<T extends HTMLElement> = T;', '', ...checks, ''].join('\n'),
  );

  return dir;
}

function typecheck(dir, { module, moduleResolution }) {
  const tsconfig = path.join(dir, `tsconfig.${moduleResolution.toLowerCase()}.json`);
  fs.writeFileSync(tsconfig, JSON.stringify({
    compilerOptions: {
      strict: true,
      noEmit: true,
      skipLibCheck: false,
      module,
      moduleResolution,
      target: 'ES2022',
      lib: ['ES2022', 'DOM', 'DOM.Iterable'],
      types: [],
    },
    files: ['check.ts'],
  }, null, 2));

  const result = spawnSync(process.execPath, [TSC, '--project', tsconfig, '--pretty', 'false'], {
    cwd: dir,
    encoding: 'utf8',
  });

  return { status: result.status, output: `${result.stdout}${result.stderr}`.trim() };
}

const { elements, failures } = collectElements();

if (failures.length) {
  console.error('✗ published-types check failed:\n');
  for (const failure of failures) console.error(`  ${failure}`);
  process.exit(1);
}

const consumerDir = createConsumer(elements);
let failed = false;

try {
  for (const options of MODULE_RESOLUTIONS) {
    const { status, output } = typecheck(consumerDir, options);
    if (status !== 0) {
      failed = true;
      console.error(`✗ published-types check failed with moduleResolution "${options.moduleResolution}":\n`);
      console.error(output.replaceAll(`${consumerDir}${path.sep}`, ''));
      console.error('');
    }
  }
} finally {
  fs.rmSync(consumerDir, { recursive: true, force: true });
}

if (failed) {
  console.error(
    'A strict TypeScript project (skipLibCheck: false) can\'t use the published declarations.\n' +
    'Declarations must only reference files that ship in the package (components/*/dist/)\n' +
    'or packages listed in "dependencies" in package.json.\n'
  );
  process.exit(1);
}

console.log(`✓ published-types check passed (${elements.length} elements, moduleResolution: ${MODULE_RESOLUTIONS.map((o) => o.moduleResolution).join(', ')})`);
for (const { name, specifier } of elements) console.log(`  ${name} from ${specifier}`);
