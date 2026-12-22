// Wires up the interactive examples on the Examples page. It doesn't register
// auro-dropdown: the page that loads it does (demo/examples.html imports index.min.js),
// so the docs site can load this with its own copy of the component. Call
// initExamples() after the examples are in the page.

/* eslint-disable jsdoc/require-jsdoc, no-magic-numbers, no-param-reassign */

import { classicExample } from '../apiExamples/classic/basic.js';
import { showExample } from '../apiExamples/programmatically-show.js';
import { hideExample } from '../apiExamples/programmatically-hide.js';
import { fullscreenBreakpointExample } from '../apiExamples/fullscreen-breakpoint.js';
import { errorExample } from '../apiExamples/error.js';
import { matchWidthExample } from '../apiExamples/match-width.js';
import { inverseErrorExample } from '../apiExamples/appearance-inverse-error.js';

export function initExamples(initCount) {
  initCount = initCount || 0;

  try {
    classicExample();
    showExample();
    hideExample();
    fullscreenBreakpointExample();
    errorExample();
    matchWidthExample();
    inverseErrorExample();
  } catch {
    if (initCount <= 20) {
      setTimeout(() => {
        initExamples(initCount + 1);
      }, 100);
    }
  }
}
