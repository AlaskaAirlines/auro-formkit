// Wires up the interactive examples on the Examples page. It doesn't register
// auro-form: the page that loads it does (demo/examples.html imports index.min.js),
// so the docs site can load this with its own copy of the component. Call
// initExamples() after the examples are in the page.

/* eslint-disable jsdoc/require-jsdoc, no-magic-numbers, no-param-reassign */

import { complexExample } from '../apiExamples/complex.js';
import { disabledExample } from '../apiExamples/disabled.js';
import { disableAfterEditExample } from '../apiExamples/disabled-after-edit.js';

export async function initExamples(initCount) {
  initCount = initCount || 0;

  try {
    await complexExample();
    await disabledExample();
    await disableAfterEditExample();
  } catch {
    if (initCount <= 20) {
      setTimeout(() => {
        initExamples(initCount + 1);
      }, 100);
    }
  }
}
