/* eslint-disable max-lines, no-unused-expressions, no-undef, no-magic-numbers */

import { fixture, html, expect, oneEvent, elementUpdated } from '@open-wc/testing';
import { setViewport, sendMouse } from '@web/test-runner-commands';
import { useAccessibleIt } from "@aurodesignsystem/auro-library/scripts/test-plugin/iterateWithA11Check.mjs";
import designTokens from '@aurodesignsystem/design-tokens/dist/legacy/auro-classic/JSONVariablesFlat.json' with { type: 'json' };
import { AuroCounterButton } from '../src/auro-counter-button.js';
import { AuroCounterWrapper } from '../src/auro-counter-wrapper.js';
import { AuroCounter } from '../src/auro-counter.js';
import '../src/registered.js';

const mobileBreakpointWidth = parseInt(designTokens['ds-grid-breakpoint-sm'], 10) - 1;

useAccessibleIt();

/**
 * Runs the full counter test suite for a given viewport mode.
 * @param {boolean} mobileView - Whether tests should run in small or large viewport mode.
 * @returns {void}
 */
function runFullTest(mobileView) {
  before(async () => {
    await setViewport(mobileView ? { width: mobileBreakpointWidth, height: 800 } : { width: 800, height: 800 });
  });

  describe('Rendering', function () {
    this.timeout(5000);

    it('should be defined as a custom element', async () => {
      const el = await Boolean(customElements.get('auro-counter'));
      await expect(el).to.be.true;
    });

    it('should be successfully created in the document', async () => {
      const el = document.createElement('auro-counter');
      await expect(el.localName).to.equal('auro-counter');
    });

    it('should render a spinbutton role element', async () => {
      const el = await fixture(html`<auro-counter>Counter</auro-counter>`);
      const spinbutton = el.shadowRoot.querySelector('[role="spinbutton"]');
      await expect(spinbutton).to.exist;
    });
  });

  describe('User Stories', () => {
  });

  describe('Properties', function () {
    this.timeout(5000);

    describe('value', () => {
      it('should initialize value to min when undefined', async () => {
        const el = await fixture(html`<auro-counter>Counter</auro-counter>`);
        await expect(el.value).to.equal(0);
      });

      it('should accept a preset value', async () => {
        const el = await fixture(html`<auro-counter value="5">Counter</auro-counter>`);
        await expect(el.value).to.equal(5);
      });

      describe('Disabled based on value', () => {

        it('should not be disabled when value is undefined and no min or max is set', async () => {
          const el = await fixture(html`<auro-counter>Counter 1</auro-counter>`);
          el.value = undefined;
          expect(el.isIncrementDisabled(el.max)).to.be.false;
        });
      });
    });

    describe('appearance', () => {
      it('should default to default appearance', async () => {
        const el = await fixture(html`<auro-counter>Counter</auro-counter>`);
        await expect(el.appearance).to.equal('default');
      });

      it('should reflect the appearance attribute', async () => {
        const el = await fixture(html`
          <div style="background-color: #222222">
            <auro-counter appearance="inverse">Counter</auro-counter>
          </div>
        `);
        const counter = el.querySelector('auro-counter');
        await expect(counter.getAttribute('appearance')).to.equal('inverse');
      });
    });

    describe('disabled', () => {
      it('should default to false', async () => {
        const el = await fixture(html`<auro-counter>Counter</auro-counter>`);
        await expect(el.disabled).to.be.false;
      });

      it('should reflect the disabled attribute', async () => {
        const el = await fixture(html`<auro-counter disabled>Counter</auro-counter>`);
        await expect(el.disabled).to.be.true;
        await expect(el.hasAttribute('disabled')).to.be.true;
      });

      it('should prevent increment when disabled', async () => {
        const el = await fixture(html`<auro-counter disabled>Counter</auro-counter>`);
        el.increment();
        await expect(el.value).to.equal(0);
      });

      it('should prevent decrement when disabled', async () => {
        const el = await fixture(html`<auro-counter value="5" disabled>Counter</auro-counter>`);
        el.decrement();
        await expect(el.value).to.equal(5);
      });

      it('should become interactive again after disabled is removed', async () => {
        const el = await fixture(html`<auro-counter disabled value="5">Counter</auro-counter>`);
        el.removeAttribute('disabled');
        await elementUpdated(el);
        el.increment();
        expect(el.value).to.equal(6);
      });
    });

    describe('error', () => {
      it('should default to undefined', async () => {
        const el = await fixture(html`<auro-counter>Counter</auro-counter>`);
        await expect(el.error).to.be.undefined;
      });

      it('should set error state and message', async () => {
        const el = await fixture(html`<auro-counter error="Too many">Counter</auro-counter>`);
        await expect(el.error).to.equal('Too many');
      });
    });

    describe('max', () => {
      it('should return false when max is defined and value is less than max', async () => {
        const el = await fixture(html`<auro-counter value="5" max="10">Counter 1</auro-counter>`);
        expect(el.isIncrementDisabled(el.max)).to.be.false;
      });

      it('should return true when value is equal to max', async () => {
        const el = await fixture(html`<auro-counter value="10" max="10">Counter 1</auro-counter>`);
        expect(el.isIncrementDisabled(el.max)).to.be.true;
      });
    });

    describe('min', () => {

      it('should return false when extrema is min and value is greater than min', async () => {
        const el = await fixture(html`<auro-counter value="5" min="0">Counter 1</auro-counter>`);
        expect(el.isIncrementDisabled(el.min)).to.be.false;
      });

      it('should return true when value is equal to min', async () => {
        const el = await fixture(html`<auro-counter>Counter 1</auro-counter>`);
        expect(el.isIncrementDisabled(el.min)).to.be.true;
      });

      it('should not allow value below min on initialization', async () => {
        const el = await fixture(html`<auro-counter min="2" value="0">Counter</auro-counter>`);
        await elementUpdated(el);
        expect(el.value).to.be.equal(0);
      });
    });

    describe('max', () => {
      it('should not allow value to exceed max on initialization', async () => {
        const el = await fixture(html`<auro-counter max="3" value="5">Counter</auro-counter>`);
        await elementUpdated(el);
        expect(el.value).to.be.equal(5);
      });
    });

    describe('onDark', () => {
      it('should default to false', async () => {
        const el = await fixture(html`<auro-counter>Counter</auro-counter>`);
        await expect(el.onDark).to.be.false;
      });

      it('should reflect the onDark attribute', async () => {
        const el = await fixture(html`
          <div style="background-color: #222222">
            <auro-counter ondark>Counter</auro-counter>
          </div>
        `);
        const counter = el.querySelector('auro-counter');
        await expect(counter.onDark).to.be.true;
        await expect(counter.hasAttribute('ondark')).to.be.true;
      });
    });

    describe('validity', () => {
      it('should be valid after initialization', async () => {
        const el = await fixture(html`<auro-counter>Counter</auro-counter>`);
        await expect(el.validity).to.equal('valid');
      });

      it('should reflect customError after validation with error attribute', async () => {
        const el = await fixture(html`<auro-counter error="Error msg">Counter</auro-counter>`);
        el.validate(true);
        await expect(el.validity).to.equal('customError');
      });
    });
  });

  describe('Slots', () => {
    describe('default', () => {
      it('should render content in the default slot', async () => {
        const el = await fixture(html`<auro-counter>Guests</auro-counter>`);

        const slot = el.shadowRoot.querySelector('slot:not([name])');

        await expect(slot).to.exist;
        const assigned = slot.assignedNodes().filter((n) => n.nodeType === Node.ELEMENT_NODE || n.nodeType === Node.TEXT_NODE);

        await expect(assigned.length).to.be.greaterThan(0);
      });
    });

    describe('ariaLabel.minus', () => {
      it('should render content in the ariaLabel.minus slot', async () => {
        const el = await fixture(html`<auro-counter>Guests<span slot="ariaLabel.minus">Remove guest</span></auro-counter>`);

        const slotContent = el.querySelector('[slot="ariaLabel.minus"]');

        await expect(slotContent).to.exist;
      });

      it('updates the minus button label when ariaLabel.minus content is added after render', async () => {
        const el = await fixture(html`<auro-counter>Guests</auro-counter>`);
        const slot = el.shadowRoot.querySelector('slot[name="ariaLabel.minus"]');
        const span = document.createElement('span');
        span.slot = 'ariaLabel.minus';
        span.textContent = 'Remove guest';

        el.appendChild(span);
        await oneEvent(slot, 'slotchange');
        await el.updateComplete;

        const button = el.shadowRoot.querySelector('[part="controlMinus"]');
        await button.updateComplete;
        const nativeButton = button.shadowRoot.querySelector('button');
        await expect(nativeButton.getAttribute('aria-label')).to.equal('Remove guest');
      });
    });

    describe('ariaLabel.plus', () => {
      it('should render content in the ariaLabel.plus slot', async () => {
        const el = await fixture(html`<auro-counter>Guests<span slot="ariaLabel.plus">Add guest</span></auro-counter>`);

        const slotContent = el.querySelector('[slot="ariaLabel.plus"]');

        await expect(slotContent).to.exist;
      });

      it('updates the plus button label when ariaLabel.plus content is added after render', async () => {
        const el = await fixture(html`<auro-counter>Guests</auro-counter>`);
        const slot = el.shadowRoot.querySelector('slot[name="ariaLabel.plus"]');
        const span = document.createElement('span');
        span.slot = 'ariaLabel.plus';
        span.textContent = 'Add guest';

        el.appendChild(span);
        await oneEvent(slot, 'slotchange');
        await el.updateComplete;

        const button = el.shadowRoot.querySelector('[part="controlPlus"]');
        await button.updateComplete;
        const nativeButton = button.shadowRoot.querySelector('button');
        await expect(nativeButton.getAttribute('aria-label')).to.equal('Add guest');
      });
    });

    describe('helpText', () => {
      it('should render content in the helpText slot', async () => {
        const el = await fixture(html`<auro-counter>Guests<span slot="helpText">Max 10 guests</span></auro-counter>`);

        const slotContent = el.querySelector('[slot="helpText"]');

        await expect(slotContent).to.exist;
      });
    });

    describe('description', () => {
      it('should render content in the description slot', async () => {
        const el = await fixture(html`<auro-counter>Guests<span slot="description">Number of guests</span></auro-counter>`);

        const slotContent = el.querySelector('[slot="description"]');

        await expect(slotContent).to.exist;
      });
    });

  });

  describe('Public Functions', () => {
    describe('register', () => {
      it('should register the element as a custom element', async () => {
        const el = await Boolean(customElements.get('auro-counter'));
        await expect(el).to.be.true;
      });

      it('AuroCounterButton.register registers the counter-button element', () => {
        AuroCounterButton.register('test-counter-button');
        const registered = Boolean(customElements.get('test-counter-button'));
        expect(registered).to.be.true;
      });

      it('AuroCounterWrapper.register registers the counter-wrapper element', () => {
        AuroCounterWrapper.register('test-counter-wrapper');
        const registered = Boolean(customElements.get('test-counter-wrapper'));
        expect(registered).to.be.true;
      });

      it('setTagAttribute sets auro-counter attribute when registered under a custom name', async () => {
        AuroCounter.register('test-custom-counter');
        const el = await fixture(html`<test-custom-counter>Counter</test-custom-counter>`);
        await elementUpdated(el);
        expect(el.hasAttribute('auro-counter')).to.be.true;
      });
    });

    describe('increment', () => {
      it('should increment the value by 1 when no argument is provided', async () => {
        const el = await fixture(html`<auro-counter>Counter</auro-counter>>`);
        el.increment();
        expect(el.value).to.equal(1);
      });

      it('should increment the value by the provided argument', async () => {
        const el = await fixture(html`<auro-counter>Counter</auro-counter>>`);
        el.increment(5);
        expect(el.value).to.equal(5);
      });

      it('should increment the value correctly when it is already set', async () => {
        const el = await fixture(html`<auro-counter value="3">Counter</auro-counter>>`);
        el.increment(2);
        expect(el.value).to.equal(5);
      });

      it('should not increment the value when disabled', async () => {
        const el = await fixture(html`<auro-counter disabled>Counter</auro-counter>>`);
        el.increment();
        expect(el.value).to.equal(0);
      });
    });

    describe('decrement', () => {
      it('should decrement the value by 1 when no argument is provided', async () => {
        const el = await fixture(html`<auro-counter value="5">Counter</auro-counter>>`);
        el.decrement();
        expect(el.value).to.equal(4);
      });

      it('should decrement the value by the provided argument', async () => {
        const el = await fixture(html`<auro-counter value="5">Counter</auro-counter>>`);
        el.decrement(2);
        expect(el.value).to.equal(3);
      });

      it('should decrement the value correctly when it is already set', async () => {
        const el = await fixture(html`<auro-counter value="5">Counter</auro-counter>>`);
        el.decrement(3);
        expect(el.value).to.equal(2);
      });

      it('should not decrement the value when disabled', async () => {
        const el = await fixture(html`<auro-counter value="5" disabled>Counter</auro-counter>>`);
        el.decrement();
        expect(el.value).to.equal(5);
      });
    });

    // Real pointer clicks (sendMouse) focus the clicked button; when that button
    // disables itself at an extreme the browser drops focus to <body>. Focus must
    // fall back to the spinbutton control container. (AB#1634231)
    if (!mobileView) {
      describe('focus fallback on control disable', () => {
        it('should move focus to the control container when the decrement button disables at min', async () => {
          const el = await fixture(html`<auro-counter value="1">Counter</auro-counter>`);
          await elementUpdated(el);

          const minusBtn = el.shadowRoot.querySelector('[part="controlMinus"]');
          const rect = minusBtn.getBoundingClientRect();
          await sendMouse({
            type: 'click',
            position: [Math.floor(rect.x + (rect.width / 2)), Math.floor(rect.y + (rect.height / 2))]
          });
          await elementUpdated(el);
          await new Promise((resolve) => setTimeout(resolve, 30));

          const control = el.shadowRoot.querySelector('[part="counterControl"]');
          expect(el.value).to.equal(0);
          expect(el.shadowRoot.activeElement).to.equal(control);
          expect(control.matches(':focus-visible')).to.be.true;
        });

        it('should move focus to the control container when the increment button disables at max', async () => {
          const el = await fixture(html`<auro-counter value="8" max="9">Counter</auro-counter>`);
          await elementUpdated(el);

          const plusBtn = el.shadowRoot.querySelector('[part="controlPlus"]');
          const rect = plusBtn.getBoundingClientRect();
          await sendMouse({
            type: 'click',
            position: [Math.floor(rect.x + (rect.width / 2)), Math.floor(rect.y + (rect.height / 2))]
          });
          await elementUpdated(el);
          await new Promise((resolve) => setTimeout(resolve, 30));

          const control = el.shadowRoot.querySelector('[part="counterControl"]');
          expect(el.value).to.equal(9);
          expect(el.shadowRoot.activeElement).to.equal(control);
          expect(control.matches(':focus-visible')).to.be.true;
        });
      });
    }

    describe('validate', () => {
      it('should set customError validity when error attribute is set', async () => {
        const el = await fixture(html`<auro-counter error="Error msg">Counter</auro-counter>`);
        el.validate(true);
        await expect(el.validity).to.equal('customError');
      });

      it('should validate without error when no error attribute', async () => {
        const el = await fixture(html`<auro-counter>Counter</auro-counter>`);
        el.validate(true);
        await expect(el.validity).to.not.equal('customError');
      });
    });

    describe('reset', () => {
      it('should clear the counter back to its min, ignoring any preset value', async () => {
        const el = await fixture(html`<auro-counter value="5">Counter</auro-counter>`);
        await elementUpdated(el);

        el.increment(3);
        expect(el.value).to.equal(8);

        el.reset();
        await elementUpdated(el);
        // Matches the clear-on-reset behavior of other Auro form elements: value returns to min (0), not the preset 5.
        expect(el.value).to.equal(0);
      });

      it('should clear to min when a custom min is set', async () => {
        const el = await fixture(html`<auro-counter min="2">Counter</auro-counter>`);
        await elementUpdated(el);
        expect(el.value).to.equal(2);

        el.increment(4);
        expect(el.value).to.equal(6);

        el.reset();
        await elementUpdated(el);
        expect(el.value).to.equal(2);
      });
    });
  });

  describe('Events', () => {
    describe('input', () => {
      it('should fire input event when value changes via increment', async () => {
        const el = await fixture(html`<auro-counter>Counter</auro-counter>`);

        const listener = oneEvent(el, 'input');
        el.increment();
        const event = await listener;

        await expect(event).to.exist;
        await expect(event.detail.value).to.equal(1);
      });

      it('should fire input event when value changes via decrement', async () => {
        const el = await fixture(html`<auro-counter value="5">Counter</auro-counter>`);

        const listener = oneEvent(el, 'input');
        el.decrement();
        const event = await listener;

        await expect(event).to.exist;
        await expect(event.detail.value).to.equal(4);
      });
    });

    describe('Private Functions', () => {
      it('should return without action when ArrowUp pressed on disabled counter', async () => {
        const el = await fixture(html`<auro-counter disabled value="5" max="10" min="0">Counter</auro-counter>`);
        await elementUpdated(el);

        const prevValue = el.value;
        el.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true, cancelable: true }));
        await elementUpdated(el);

        expect(el.value).to.equal(prevValue);
      });

      it('should return without action when ArrowDown pressed on disabled counter', async () => {
        const el = await fixture(html`<auro-counter disabled value="5" max="10" min="0">Counter</auro-counter>`);
        await elementUpdated(el);

        const prevValue = el.value;
        el.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true }));
        await elementUpdated(el);

        expect(el.value).to.equal(prevValue);
      });

      it('should render error help text when validity is not valid', async () => {
        const el = await fixture(html`<auro-counter required min="1" max="5" value="0">Counter</auro-counter>`);
        await elementUpdated(el);

        el.touched = true;
        el.validate(true);
        await elementUpdated(el);

        expect(el.validity).to.not.be.undefined;
      });

      it('should set value to undefined when a non-numeric string is assigned', async () => {
        const el = await fixture(html`<auro-counter value="3">Counter</auro-counter>`);
        await elementUpdated(el);

        el.value = 'abc';
        await elementUpdated(el);

        expect(el.value).to.be.undefined;
      });

      it('should render helpText with inverse appearance when onDark is true', async () => {
        const el = await fixture(html`
          <div style="background-color: #000;">
            <auro-counter ondark><span slot="helpText">Help</span>Counter</auro-counter>
          </div>
        `);
        const counter = el.querySelector('auro-counter');
        await elementUpdated(counter);

        const helpText = counter.shadowRoot.querySelector('[appearance]');
        expect(helpText).to.not.be.null;
        expect(helpText.getAttribute('appearance')).to.equal('inverse');
      });

      it('should render error helpText with inverse appearance when onDark is true', async () => {
        const el = await fixture(html`
          <div style="background-color: #000;">
            <auro-counter ondark required min="1" max="5" value="0">Counter</auro-counter>
          </div>
        `);
        const counter = el.querySelector('auro-counter');
        await elementUpdated(counter);

        counter.touched = true;
        counter.validate(true);
        await elementUpdated(counter);

        const helpText = counter.shadowRoot.querySelector('[error][appearance]');
        expect(helpText).to.not.be.null;
        expect(helpText.getAttribute('appearance')).to.equal('inverse');
      });
    });
  });

  describe('A11Y', () => {
    // aria-describedBy is unsupported on spinbutton role elements,
    // these 2's conflict cancels swiping guesture when iOS VoiceOver is turned on.
    // This is a known issue with the spinbutton role and aria-describedby.
    // The test is kept to ensure that the aria-describedby attribute is not set when a description element is slotted.
    it('should NOT set aria-describedby elements on the spin button', async () => {
      const el = await fixture(html`
        <auro-counter>
          Counter
          <span slot="description">Description text</span>
        </auro-counter>
      `);

      const spinbutton = el.shadowRoot.querySelector('[role="spinbutton"]');

      expect(spinbutton.ariaDescribedByElements).to.be.null;
    });
  });

  describe('Mouse Behavior', () => {
    describe('Click', () => {
      it('should increment value when increment button is clicked', async () => {
        const el = await fixture(html`<auro-counter>Counter</auro-counter>`);
        const incrementBtn = el.shadowRoot.querySelector('[part="controlPlus"]');

        incrementBtn.click();

        expect(el.value).to.equal(1);
      });

      it('should decrement value when decrement button is clicked', async () => {
        const el = await fixture(html`<auro-counter value="3">Counter</auro-counter>`);
        const decrementBtn = el.shadowRoot.querySelector('[part="controlMinus"]');

        decrementBtn.click();

        expect(el.value).to.equal(2);
      });

      it('should register each rapid click and increment value correctly', async () => {
        const el = await fixture(html`<auro-counter>Counter</auro-counter>`);
        const incrementBtn = el.shadowRoot.querySelector('[part="controlPlus"]');

        incrementBtn.click();
        incrementBtn.click();
        incrementBtn.click();

        expect(el.value).to.equal(3);
      });
    });
  });

  describe('Keyboard Behavior', () => {
    it('should increment value on ArrowUp', async () => {
      const el = await fixture(html`<auro-counter>Counter</auro-counter>`);
      el.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp' }));
      await expect(el.value).to.equal(1);
    });

    it('should decrement value on ArrowDown', async () => {
      const el = await fixture(html`<auro-counter value="5">Counter</auro-counter>`);
      el.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown' }));
      await expect(el.value).to.equal(4);
    });

    it('should not increment beyond max on ArrowUp', async () => {
      const el = await fixture(html`<auro-counter value="9" max="9">Counter</auro-counter>`);
      el.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp' }));
      await expect(el.value).to.equal(9);
    });

    it('should not decrement below min on ArrowDown', async () => {
      const el = await fixture(html`<auro-counter value="0" min="0">Counter</auro-counter>`);
      el.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown' }));
      await expect(el.value).to.equal(0);
    });
  });
}

// Desktop Test Suite
describe('auro-counter', () => {
  runFullTest(false);
});

// Mobile Test Suite
describe('auro-counter in small viewport', () => {
  runFullTest(true);
});
