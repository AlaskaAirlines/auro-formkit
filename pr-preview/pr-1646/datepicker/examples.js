// Wires up the interactive examples on the Examples page. It doesn't register
// auro-datepicker: the page that loads it does (demo/examples.html imports index.min.js),
// so the docs site can load this with its own copy of the component. Call
// initExamples() after the examples are in the page.

/* eslint-disable jsdoc/require-jsdoc, no-magic-numbers, no-param-reassign */

import { blackoutLabelExample } from '../apiExamples/blackout-label.js';
import { resetStateExample } from '../apiExamples/reset-state.js';
import { errorExample } from '../apiExamples/error.js';
import { validityExample } from '../apiExamples/validity.js';

export function initExamples(initCount) {
  initCount = initCount || 0;

  try {
    blackoutLabelExample();
    resetStateExample();
    errorExample();
    validityExample();
  } catch {
    if (initCount <= 20) {
      setTimeout(() => {
        initExamples(initCount + 1);
      }, 100);
    }
  }
}
