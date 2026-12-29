// Wires up the interactive examples on the Examples page. It doesn't register
// auro-menu: the page that loads it does (demo/index.js imports this file,
// registers the component, and calls initExamples()), so the docs site can load
// this with its own copy of the component. Call initExamples() after the
// examples are in the page.

/* eslint-disable jsdoc/require-jsdoc, no-magic-numbers, no-param-reassign */

import { auroMenuLoadingExample } from '../apiExamples/loading.js';
import { auroMenuMatchWordExample } from '../apiExamples/match-word.js';
import { auroMenuResetExample } from '../apiExamples/reset.js';
import { auroMenuEventAttributeExample } from '../apiExamples/event-attribute.js';
import { auroMenuEventsExample } from '../apiExamples/events.js';
import { auroMenuPersistentExample } from '../apiExamples/persistent.js';
import { auroMenuSelectByValueExample } from '../apiExamples/select-by-value.js';

const examples = [
  auroMenuLoadingExample,
  auroMenuMatchWordExample,
  auroMenuResetExample,
  auroMenuEventAttributeExample,
  auroMenuEventsExample,
  auroMenuPersistentExample,
  auroMenuSelectByValueExample
];

export function initExamples(pending, initCount) {
  pending = pending || examples.slice();
  initCount = initCount || 0;
  const stillPending = [];

  for (const fn of pending) {
    try {
      fn();
    } catch {
      stillPending.push(fn);
    }
  }

  if (stillPending.length && initCount <= 20) {
    setTimeout(() => {
      initExamples(stillPending, initCount + 1);
    }, 100);
  }
}
