// Wires up the interactive examples on the Examples page. It doesn't register
// auro-select: the page that loads it does (demo/examples.html imports index.min.js),
// so the docs site can load this with its own copy of the component. Call
// initExamples() after the examples are in the page.

/* eslint-disable jsdoc/require-jsdoc, no-magic-numbers, no-param-reassign */

import { resetStateExample } from '../apiExamples/reset-state.js';
import { auroSelectLoadingExample } from '../apiExamples/loading.js';

export async function initExamples(initCount) {
  initCount = initCount || 0;

  try {
    resetStateExample();
    await auroSelectLoadingExample();
  } catch {
    if (initCount <= 20) {
      setTimeout(() => {
        initExamples(initCount + 1);
      }, 100);
    }
  }
}
