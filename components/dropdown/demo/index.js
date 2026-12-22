/* eslint-disable jsdoc/require-jsdoc, no-magic-numbers, no-param-reassign */

import { classicExample } from '../apiExamples/classic/basic.js';
import { classicInverseExample } from '../apiExamples/classic/appearance-inverse.js';
import { customExample } from '../apiExamples/custom.js';

import { AuroDropdown } from '../src/auro-dropdown.js';
import { AuroInput } from '@aurodesignsystem/auro-input';
AuroDropdown.register();
AuroDropdown.register('custom-dropdown');
// The Examples page (examples.html) loads this file, and its programmatic show example uses auro-input.
AuroInput.register();

export function initExamples(initCount) {
  // javascript example function calls to be added here upon creation to test examples
  initCount = initCount || 0;

  try {
    classicExample();
    classicInverseExample();
    customExample();
  } catch {
    if (initCount <= 20) {
      setTimeout(() => {
        initExamples(initCount + 1);
      }, 100);
    }
  }
}
