#!/usr/bin/env node
// Verifies the event types in custom-elements.json, so every custom element's
// events tell consumers what `event.detail` holds:
//
// 1. No event is typed as a bare `CustomEvent`, which gives handlers `detail`
//    as `any`. A custom event with no type at all fails for the same reason.
//    Events whose names are all lowercase letters, such as `input`, are
//    treated as native DOM events and may stay untyped.
// 2. A namespaced event (any name with a `-`, such as
//    `auroFormElement-validated`) documented on more than one element uses
//    the same type text on each one. The generated JSX and Svelte typings
//    can't resolve a shared @typedef name, so each element repeats the type
//    inline, and this check keeps those copies from drifting apart.
//
// Run `npm run analyze` first to generate custom-elements.json.

import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const MANIFEST = resolve(REPO_ROOT, 'custom-elements.json');
const NATIVE_EVENT_NAME_RE = /^[a-z]+$/u;

if (!existsSync(MANIFEST)) {
  console.error('✗ custom-elements.json not found. Run `npm run analyze` first.');
  process.exit(1);
}

const manifest = JSON.parse(readFileSync(MANIFEST, 'utf8'));
const failures = [];

// Maps each namespaced event name to { typeText -> [tagName, ...] }.
const namespacedTypes = new Map();

for (const module of manifest.modules ?? []) {
  for (const declaration of module.declarations ?? []) {
    const { tagName } = declaration;
    if (!tagName) continue;

    for (const event of declaration.events ?? []) {
      const { name } = event;
      if (!name) continue;
      const typeText = event.type?.text?.trim() ?? '';

      if (typeText === 'CustomEvent') {
        failures.push(`${tagName} \`${name}\`: typed as a bare \`CustomEvent\`. Declare the detail, such as \`@event {CustomEvent<{ value: string; }>} ${name}\`, or \`@event {Event} ${name}\` when it has none.`);
      } else if (typeText === '' && !NATIVE_EVENT_NAME_RE.test(name)) {
        failures.push(`${tagName} \`${name}\`: has no type. Declare the detail, such as \`@event {CustomEvent<{ value: string; }>} ${name}\`, or \`@event {Event} ${name}\` when it has none.`);
      }

      if (name.includes('-') && typeText !== '') {
        if (!namespacedTypes.has(name)) namespacedTypes.set(name, new Map());
        const byType = namespacedTypes.get(name);
        if (!byType.has(typeText)) byType.set(typeText, []);
        byType.get(typeText).push(tagName);
      }
    }
  }
}

for (const [name, byType] of namespacedTypes) {
  if (byType.size < 2) continue;
  const variants = [...byType].
    map(([typeText, tags]) => `    ${typeText}  (${tags.join(', ')})`).
    join('\n');
  failures.push(`\`${name}\` has ${byType.size} different types. Use the same type on every element:\n${variants}`);
}

if (failures.length > 0) {
  console.error(`✗ event-types check failed (${failures.length}):`);
  for (const failure of failures) console.error(`  ${failure}`);
  process.exit(1);
}

const sharedCount = [...namespacedTypes.values()].
  filter((byType) => [...byType.values()][0].length > 1).length;
console.log(`✓ event-types check passed (${namespacedTypes.size} namespaced events, ${sharedCount} shared across elements)`);
