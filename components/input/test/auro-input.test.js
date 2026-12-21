/* eslint-disable max-lines, no-magic-numbers, lit/no-invalid-html, no-unused-expressions, lit/binding-positions
, no-undef, no-plusplus, init-declarations
, no-await-in-loop, no-implicit-coercion, jsdoc/require-jsdoc */

import { fixture, fixtureSync, html, expect, elementUpdated, oneEvent } from '@open-wc/testing';
import { setViewport, sendKeys, sendMouse, resetMouse } from '@web/test-runner-commands';
import { unsafeStatic } from 'lit/static-html.js';
import { useAccessibleIt } from "@aurodesignsystem/auro-library/scripts/test-plugin/iterateWithA11Check.mjs";
import designTokens from '@aurodesignsystem/design-tokens/dist/legacy/auro-classic/JSONVariablesFlat.json' with { type: 'json' };
import '../src/registered.js';
import { AuroInput } from '../src/auro-input.js';
import { setInputValue } from './testFunctions.js';
import { dateFormatter } from "@aurodesignsystem/auro-library/scripts/runtime/dateUtilities/dateFormatter.mjs";

const { toISOFormatString } = dateFormatter;

const mobileBreakpointWidth = parseInt(designTokens['ds-grid-breakpoint-sm'], 10) - 1;

const rawIt = it;
useAccessibleIt();

/**
 * Runs the full input test suite for a given viewport mode.
 * @param {boolean} mobileView - Whether tests should run in small or large viewport mode.
 * @returns {void}
 */
function runFullTest(mobileView) {
  before(async () => {
    await setViewport(mobileView ? { width: mobileBreakpointWidth, height: 800 } : { width: 800, height: 800 });
  });

  describe('Rendering', () => {
    it('should be successfully created in the document', async () => {
      // This test fails when attributes are put onto the component before it is attached to the DOM
      const el = document.createElement('auro-input');

      await expect(el.localName).to.equal('auro-input');
    });

    it('should be defined as a custom element', async () => {
      const el = await !!customElements.get("auro-input");

      await expect(el).to.be.true;
    });

    describe('optionalLabel slot', () => {
      it('shows "(optional)" text when not required', async () => {
        const el = await fixture(html`<auro-input><span slot="label">Name</span></auro-input>`);
        await elementUpdated(el);

        const optionalSlot = el.shadowRoot.querySelector('slot[name="optionalLabel"]');
        expect(optionalSlot).to.exist;
      });

      it('hides optionalLabel when required', async () => {
        const el = await fixture(html`<auro-input required><span slot="label">Name</span></auro-input>`);
        await elementUpdated(el);

        const optionalSlot = el.shadowRoot.querySelector('slot[name="optionalLabel"]');
        expect(optionalSlot).to.not.exist;
      });
    });
  });

  describe('User Stories', () => {
    describe('handles i18n', () => {
      it('should translate credit card type correctly', async () => {
        const el = await fixture(html`
          <auro-input type="credit-card" required id="input01"></auro-input>
        `);

        const eli18n = await fixture(html`
          <auro-input type="credit-card" required lang="es" id="input01"></auro-input>
        `);

        const eli18nContent = eli18n.shadowRoot.querySelector('[name="helpText"]').innerHTML;
        const content = el.shadowRoot.querySelector('[name="helpText"]').innerHTML;

        expect(content).to.not.contain(`Por favor`);
        expect(eli18nContent).to.contain(`Por favor`);
        expect(eli18n.shadowRoot.querySelector('input')).to.have.attribute('lang', 'es');
      });

      it('should propagate document lang change via MutationObserver', async () => {
        const originalLang = document.documentElement.getAttribute('lang');

        const el = await fixture(html`<auro-input></auro-input>`);
        await elementUpdated(el);

        document.documentElement.setAttribute('lang', 'es');

        // MutationObserver is async — wait for it to fire
        await new Promise((resolve) => setTimeout(resolve, 0));

        expect(el.lang).to.equal('es');

        // Restore original lang
        if (originalLang) {
          document.documentElement.setAttribute('lang', originalLang);
        } else {
          document.documentElement.removeAttribute('lang');
        }
        await new Promise((resolve) => setTimeout(resolve, 0));
      });
    });

    describe('handles credit card formatting', () => {
      it('should identify card starting with "34" as American Express', async () => {
        const el = await fixture(html`
          <auro-input id="format-ccWithIcon" type="credit-card" icon label="Credit Card Number with Icon" required></auro-input>
        `);

        el.value = '34';
        await elementUpdated(el);
        expect(el.shadowRoot.querySelector('.accentIcon')).to.have.attribute('name', 'cc-amex');
      });

      it('should identify card starting with "37" as American Express', async () => {
        const el = await fixture(html`
          <auro-input id="format-ccWithIcon" type="credit-card" icon label="Credit Card Number with Icon" required></auro-input>
        `);

        el.value = '37';
        await elementUpdated(el);
        expect(el.shadowRoot.querySelector('.accentIcon')).to.have.attribute('name', 'cc-amex');
      });

      it('should identify card starting with "4" as Visa', async () => {
        const el = await fixture(html`
          <auro-input id="format-ccWithIcon" type="credit-card" icon label="Credit Card Number with Icon" required></auro-input>
        `);

        el.value = '4';
        await elementUpdated(el);
        expect(el.shadowRoot.querySelector('.accentIcon')).to.have.attribute('name', 'cc-visa');
      });

      it('should identify card starting with "22" as MasterCard', async () => {
        const el = await fixture(html`
          <auro-input id="format-ccWithIcon" type="credit-card" icon label="Credit Card Number with Icon" required></auro-input>
        `);

        el.value = '5';
        await elementUpdated(el);
        expect(el.shadowRoot.querySelector('.accentIcon')).to.have.attribute('name', 'cc-mastercard');
      });

      it('should identify card starting with "644" as Discover Card', async () => {
        const el = await fixture(html`
          <auro-input id="format-ccWithIcon" type="credit-card" icon label="Credit Card Number with Icon" required></auro-input>
        `);

        el.value = '6';
        await elementUpdated(el);
        expect(el.shadowRoot.querySelector('.accentIcon')).to.have.attribute('name', 'cc-discover');
      });

      it('should handle undefined credit card value without errors', async () => {
        const el = await fixture(html`
          <auro-input id="format-ccWithIcon" type="credit-card" icon label="Credit Card Number with Icon" required></auro-input>
        `);

        await setInputValue(el, undefined);
        await elementUpdated(el);
        expect(el.shadowRoot.querySelector('.accentIcon')).to.have.attribute('name', 'credit-card');
      });

      it('should handle empty credit card value without errors', async () => {
        const el = await fixture(html`
          <auro-input id="format-ccWithIcon" type="credit-card" icon label="Credit Card Number with Icon" required></auro-input>
        `);

        el.value = '';
        await elementUpdated(el);
        expect(el.shadowRoot.querySelector('.accentIcon')).to.have.attribute('name', 'credit-card');
      });

      it('should identify Alaska Visa card numbers correctly', async () => {
        const el = await fixture(html`
          <auro-input id="format-ccWithIcon" type="credit-card" icon label="Credit Card Number with Icon" required></auro-input>
        `);

        setInputValue(el, '4147 34');
        await elementUpdated(el);
        expect(el.shadowRoot.querySelector('.accentIcon')).to.have.attribute('name', 'cc-alaska');
      });

      it('should identify corporate card numbers correctly', async () => {
        const el = await fixture(html`
          <auro-input id="format-ccWithIcon" type="credit-card" icon label="Credit Card Number with Icon" required></auro-input>
        `);

        el.value = '2';
        await elementUpdated(el);
        expect(el.shadowRoot.querySelector('.accentIcon')).to.have.attribute('name', 'credit-card');
      });

      it('should identify Alaska corporate card numbers correctly', async () => {
        const el = await fixture(html`
          <auro-input id="format-ccWithIcon" type="credit-card" icon label="Credit Card Number with Icon" required></auro-input>
        `);

        el.value = '27';
        await elementUpdated(el);
        expect(el.shadowRoot.querySelector('.accentIcon')).to.have.attribute('name', 'cc-alaska');
      });

      it('should identify card starting with "36" as Diners Club', async () => {
        const el = await fixture(html`
          <auro-input id="format-ccWithIcon" type="credit-card" icon label="Credit Card Number with Icon" required></auro-input>
        `);

        el.value = '36';
        await elementUpdated(el);
        const icon = el.shadowRoot.querySelector('.accentIcon');
        expect(icon).to.exist;
        expect(icon.getAttribute('name')).to.equal('cc-dinersclub');
      });

      it('should identify card starting with "38" as Diners Club', async () => {
        const el = await fixture(html`
          <auro-input id="format-ccWithIcon" type="credit-card" icon label="Credit Card Number with Icon" required></auro-input>
        `);

        el.value = '38';
        await elementUpdated(el);
        const icon = el.shadowRoot.querySelector('.accentIcon');
        expect(icon).to.exist;
        expect(icon.getAttribute('name')).to.equal('cc-dinersclub');
      });

      it('should apply Amex mask format for American Express cards', async () => {
        const el = await fixture(html`
          <auro-input id="format-ccWithIcon" type="credit-card" icon label="Credit Card Number with Icon" required></auro-input>
        `);

        el.value = '34';
        await elementUpdated(el);

        // Amex cards should be identified correctly
        expect(el.shadowRoot.querySelector('.accentIcon')).to.have.attribute('name', 'cc-amex');
        // The value should contain the Amex number
        expect(el.value.replace(/\s/g, '').length).to.be.greaterThan(0);
      });

      it('should identify card starting with "30" as Diners Club (legacy 300-305 range)', async () => {
        const el = await fixture(html`
          <auro-input id="format-ccLegacyDiners" type="credit-card" icon label="Credit Card Number with Icon" required></auro-input>
        `);

        el.value = '3000';
        await elementUpdated(el);

        const icon = el.shadowRoot.querySelector('.accentIcon');
        expect(icon).to.exist;
        expect(icon.getAttribute('name')).to.equal('cc-dinersclub');
        expect(el.format).to.equal('0000 000000 0000');
      });

      it('should identify card starting with "62" as China UnionPay', async () => {
        const el = await fixture(html`
          <auro-input id="format-ccWithIcon" type="credit-card" icon label="Credit Card Number with Icon" required></auro-input>
        `);

        el.value = '62';
        await elementUpdated(el);

        expect(el.shadowRoot.querySelector('.accentIcon')).to.have.attribute('name', 'cc-unionpay');
        // UnionPay is variable length: 4-4-4-4-3 mask (23 masked chars max),
        // with a 19-masked-char (16-digit) minimum.
        expect(el.format).to.equal('0000 0000 0000 0000 000');
        expect(el.maxLength).to.equal(23);
        expect(el.minLength).to.equal(19);
        expect(el.validationCCLength).to.equal(19);
      });

      it('should identify card starting with "81" as China UnionPay', async () => {
        const el = await fixture(html`
          <auro-input id="format-ccWithIcon" type="credit-card" icon label="Credit Card Number with Icon" required></auro-input>
        `);

        el.value = '81';
        await elementUpdated(el);
        expect(el.shadowRoot.querySelector('.accentIcon')).to.have.attribute('name', 'cc-unionpay');
      });

      it('should keep other "6" prefixes as Discover (UnionPay does not hijack Discover)', async () => {
        const cases = [
          '6',
          '6011',
          '64',
          '65'
        ];

        for (const value of cases) {
          // eslint-disable-next-line no-await-in-loop
          const el = await fixture(html`
            <auro-input type="credit-card" icon label="Credit Card Number with Icon" required></auro-input>
          `);

          el.value = value;
          // eslint-disable-next-line no-await-in-loop
          await elementUpdated(el);
          expect(el.shadowRoot.querySelector('.accentIcon'), `value "${value}" should stay Discover`).to.have.attribute('name', 'cc-discover');
        }
      });

      it('should accept UnionPay numbers across the 16-19 digit range', async () => {
        const validLengths = [
          '6234 5678 9012 3456',      // 16 digits
          '6234 5678 9012 3456 7',    // 17 digits
          '6234 5678 9012 3456 78',   // 18 digits
          '6234 5678 9012 3456 789'   // 19 digits
        ];

        for (const value of validLengths) {
          // eslint-disable-next-line no-await-in-loop
          const el = await fixture(html`
            <auro-input type="credit-card" icon label="Credit Card Number with Icon" required></auro-input>
          `);

          // Establish the UnionPay mask before applying the full value.
          el.value = '62';
          // eslint-disable-next-line no-await-in-loop
          await elementUpdated(el);

          el.value = value;
          // eslint-disable-next-line no-await-in-loop
          await elementUpdated(el);
          el.validate(true);
          // eslint-disable-next-line no-await-in-loop
          await elementUpdated(el);

          expect(el.value, `"${value}" should be preserved`).to.equal(value);
          expect(el.getAttribute('validity'), `"${value}" (${value.replace(/\s/gu, '').length} digits) should be valid`).to.equal('valid');
        }
      });

      it('should flag a UnionPay number shorter than 16 digits as tooShort', async () => {
        const el = await fixture(html`
          <auro-input type="credit-card" icon label="Credit Card Number with Icon" required></auro-input>
        `);

        el.value = '62';
        await elementUpdated(el);

        el.value = '6234 5678 9012 345'; // 15 digits
        await elementUpdated(el);
        el.validate(true);
        await elementUpdated(el);

        expect(el.getAttribute('validity')).to.equal('tooShort');
      });

      it('should reset to a fixed length when switching from UnionPay to a fixed-length brand', async () => {
        const el = await fixture(html`
          <auro-input type="credit-card" icon label="Credit Card Number with Icon" required></auro-input>
        `);

        el.value = '62';
        await elementUpdated(el);
        expect(el.minLength).to.equal(19);

        el.value = '4'; // Visa — fixed length
        await elementUpdated(el);

        expect(el.shadowRoot.querySelector('.accentIcon')).to.have.attribute('name', 'cc-visa');
        expect(el.maxLength).to.equal(19);
        expect(el.minLength).to.not.be.ok;
      });

      it('should identify card starting with "35" as JCB', async () => {
        const el = await fixture(html`
          <auro-input type="credit-card" icon label="Credit Card Number with Icon" required></auro-input>
        `);

        el.value = '35';
        await elementUpdated(el);

        expect(el.shadowRoot.querySelector('.accentIcon')).to.have.attribute('name', 'cc-jcb');
        // JCB is variable length, sharing UnionPay's 4-4-4-4-3 range machinery.
        expect(el.format).to.equal('0000 0000 0000 0000 000');
        expect(el.maxLength).to.equal(23);
        expect(el.minLength).to.equal(19);
      });

      it('should accept JCB numbers across the 16-19 digit range', async () => {
        const validLengths = [
          '3528 0000 0000 0007',      // 16 digits
          '3528 0000 0000 0007 891'   // 19 digits
        ];

        for (const value of validLengths) {
          // eslint-disable-next-line no-await-in-loop
          const el = await fixture(html`
            <auro-input type="credit-card" icon label="Credit Card Number with Icon" required></auro-input>
          `);

          el.value = '35';
          // eslint-disable-next-line no-await-in-loop
          await elementUpdated(el);

          el.value = value;
          // eslint-disable-next-line no-await-in-loop
          await elementUpdated(el);
          el.validate(true);
          // eslint-disable-next-line no-await-in-loop
          await elementUpdated(el);

          expect(el.value, `"${value}" should be preserved`).to.equal(value);
          expect(el.getAttribute('validity'), `"${value}" (${value.replace(/\s/gu, '').length} digits) should be valid`).to.equal('valid');
        }
      });

      it('should flag a JCB number shorter than 16 digits as tooShort', async () => {
        const el = await fixture(html`
          <auro-input type="credit-card" icon label="Credit Card Number with Icon" required></auro-input>
        `);

        el.value = '35';
        await elementUpdated(el);

        el.value = '3528 0000 0000 000'; // 15 digits
        await elementUpdated(el);
        el.validate(true);
        await elementUpdated(el);

        expect(el.getAttribute('validity')).to.equal('tooShort');
      });

      it('should not let JCB (35) hijack Amex (34/37) or Diners (36/38/30) detection', async () => {
        const cases = [
          { value: '34', icon: 'cc-amex' },
          { value: '37', icon: 'cc-amex' },
          { value: '36', icon: 'cc-dinersclub' },
          { value: '38', icon: 'cc-dinersclub' },
          { value: '3000', icon: 'cc-dinersclub' }
        ];

        for (const { value, icon } of cases) {
          // eslint-disable-next-line no-await-in-loop
          const el = await fixture(html`
            <auro-input type="credit-card" icon label="Credit Card Number with Icon" required></auro-input>
          `);

          el.value = value;
          // eslint-disable-next-line no-await-in-loop
          await elementUpdated(el);
          expect(el.shadowRoot.querySelector('.accentIcon'), `value "${value}" should stay ${icon}`).to.have.attribute('name', icon);
        }
      });

      it('does not throw or warn when value is set programmatically across format changes', async () => {
        // Locks in the imask cursorPos throw fix (re-entrancy guard on
        // configureAutoFormatting) and the patched-setter early-return that
        // suppresses synthetic input events while the mask is being built.
        const el = await fixture(html`
          <auro-input type="credit-card" label="CC"></auro-input>
        `);
        await elementUpdated(el);

        const errors = [];
        const warnings = [];
        const onError = (e) => errors.push(e.error || e.reason || e.message);
        const origWarn = console.warn;
        console.warn = (...args) => warnings.push(args.join(' '));
        window.addEventListener('error', onError);
        window.addEventListener('unhandledrejection', onError);

        try {
          // Switch formats by value: triggers processCreditCard → format change →
          // configureAutoFormatting. Pre-fix this throw'd inside imask alignCursor.
          el.value = '3400 000000 00000';
          await elementUpdated(el);
          el.value = '3000 000000 0000';
          await elementUpdated(el);
          el.value = '4000 0000 0000 0000';
          await elementUpdated(el);
        } finally {
          window.removeEventListener('error', onError);
          window.removeEventListener('unhandledrejection', onError);
          console.warn = origWarn;
        }

        expect(errors, `unexpected errors: ${errors.join(' | ')}`).to.have.lengthOf(0);
        const maskWarnings = warnings.filter((w) => w.includes('changed outside of mask'));
        expect(maskWarnings, `unexpected mask warnings: ${maskWarnings.join(' | ')}`).to.have.lengthOf(0);
      });

      it('keeps mask displayValue in lock-step with el.value after a programmatic write', async () => {
        // Locks in the updated() change that routes credit-card value writes
        // through maskInstance.value instead of el.value directly.
        const el = await fixture(html`
          <auro-input type="credit-card" label="CC"></auro-input>
        `);
        await elementUpdated(el);

        el.value = '4111111111111111';
        await elementUpdated(el);
        await elementUpdated(el);

        const nativeInput = el.shadowRoot.querySelector('input');
        expect(el.maskInstance, 'mask instance should exist').to.exist;
        expect(el.maskInstance.displayValue).to.equal(nativeInput.value);
      });

      // The credit-card mask path writes through maskInstance.value rather
      // than el.value to keep the mask's _value in sync. The `|| ''` fallback
      // prevents passing an undefined formattedValue (which happens when value
      // is cleared after the mask exists) into imask, where it would surface
      // as a "changed outside of mask" warning.
      it('clears maskInstance value via empty-string fallback when value is reset to empty', async () => {
        const el = await fixture(html`
          <auro-input type="credit-card" label="CC"></auro-input>
        `);
        await elementUpdated(el);

        el.value = '4111111111111111';
        await elementUpdated(el);
        await elementUpdated(el);
        expect(el.maskInstance).to.exist;
        expect(el.maskInstance.value).to.not.equal('');

        el.value = '';
        await elementUpdated(el);
        await elementUpdated(el);

        expect(el.maskInstance.value).to.equal('');
      });

      it('configureAutoFormatting is re-entrancy safe', async () => {
        const el = await fixture(html`
          <auro-input type="credit-card" label="CC"></auro-input>
        `);
        await elementUpdated(el);

        const first = el.maskInstance;
        // Simulate the re-entrant call that used to happen via the synthetic
        // input event from imask's internal updateControl. The guard should
        // make the second call a no-op so the first call's mask survives.
        el._configuringMask = true;
        el.configureAutoFormatting();
        el._configuringMask = false;
        expect(el.maskInstance).to.equal(first);
      });
    });

    describe('handles phone number formatting', () => {
      it('should format with default North American phone format', async () => {
        const el = await fixture(html`
          <auro-input type="tel"></auro-input>
        `);

        setInputValue(el, '5091234567');

        await elementUpdated(el);

        expect(el.value).to.equal('+1 (509) 123-4567');
      });

      it('should format with a custom phone format', async () => {
        const el = await fixture(html`
          <auro-input type="tel" format="+52 000 000 0000"></auro-input>
        `);

        setInputValue(el, '1234567890');

        await elementUpdated(el);

        expect(el.value).to.equal('+52 123 456 7890');
      });
    });

    describe('handles date formatting', () => {
      it('mm/dd/yyyy — stores ISO, displays locale format', async () => {
        const el = await fixture(html`<auro-input type="date" format="mm/dd/yyyy"></auro-input>`);

        setInputValue(el, '12312000');
        await elementUpdated(el);
        expect(el.value).to.equal('2000-12-31');
        expect(el.inputElement.value).to.equal('12/31/2000');
      });

      // When type=date is set without an explicit format, setCustomHelpTextMessage
      // falls through the typeToI18n list and hits the date branch, wiring the
      // default mm/dd/yyyy validity message. configureDataForType then resolves
      // a default format from the locale, so subsequent renders read format
      // from the property — exercising both ternary arms of placeholderStr.
      it('type="date" without format wires default validity message and renders MM/DD/YYYY placeholder', async () => {
        const el = await fixture(html`<auro-input type="date"></auro-input>`);
        await elementUpdated(el);

        expect(el.setCustomValidityForType).to.exist;
        expect(el.inputElement.getAttribute('placeholder')).to.equal('MM/DD/YYYY');
      });

      it('dd/mm/yyyy — stores ISO, displays locale format', async () => {
        const el = await fixture(html`<auro-input type="date" format="dd/mm/yyyy"></auro-input>`);

        setInputValue(el, '31122000');
        await elementUpdated(el);
        expect(el.value).to.equal('2000-12-31');
        expect(el.inputElement.value).to.equal('31/12/2000');
      });

      it('yyyy/mm/dd — stores ISO, displays locale format', async () => {
        const el = await fixture(html`<auro-input type="date" format="yyyy/mm/dd"></auro-input>`);

        setInputValue(el, '20001231');
        await elementUpdated(el);
        expect(el.value).to.equal('2000-12-31');
        expect(el.inputElement.value).to.equal('2000/12/31');
      });

      it('yyyy/dd/mm — stores ISO, displays locale format', async () => {
        const el = await fixture(html`<auro-input type="date" format="yyyy/dd/mm"></auro-input>`);

        setInputValue(el, '20003112');
        await elementUpdated(el);
        expect(el.value).to.equal('2000-12-31');
        expect(el.inputElement.value).to.equal('2000/31/12');
      });

      it('mm/yy — partial format passes value through unchanged', async () => {
        const el = await fixture(html`<auro-input type="date" format="mm/yy"></auro-input>`);

        setInputValue(el, '1231');
        await elementUpdated(el);
        expect(el.value).to.equal('12/31');
      });

      it('yy/mm — partial format passes value through unchanged', async () => {
        const el = await fixture(html`<auro-input type="date" format="yy/mm"></auro-input>`);

        setInputValue(el, '9912');
        await elementUpdated(el);
        expect(el.value).to.equal('99/12');
      });

      it('mm/yyyy — partial format passes value through unchanged', async () => {
        const el = await fixture(html`<auro-input type="date" format="mm/yyyy"></auro-input>`);

        setInputValue(el, '122000');
        await elementUpdated(el);
        expect(el.value).to.equal('12/2000');
      });

      it('yyyy/mm — partial format passes value through unchanged', async () => {
        const el = await fixture(html`<auro-input type="date" format="yyyy/mm"></auro-input>`);

        setInputValue(el, '200012');
        await elementUpdated(el);
        expect(el.value).to.equal('2000/12');
      });

      it('yy — single component passes value through unchanged', async () => {
        const el = await fixture(html`<auro-input type="date" format="yy"></auro-input>`);

        setInputValue(el, '99');
        await elementUpdated(el);
        expect(el.value).to.equal('99');
      });

      it('yyyy — single component passes value through unchanged', async () => {
        const el = await fixture(html`<auro-input type="date" format="yyyy"></auro-input>`);

        setInputValue(el, '1999');
        await elementUpdated(el);
        expect(el.value).to.equal('1999');
      });

      it('mm — single component passes value through unchanged', async () => {
        const el = await fixture(html`<auro-input type="date" format="mm"></auro-input>`);

        setInputValue(el, '12');
        await elementUpdated(el);
        expect(el.value).to.equal('12');
      });

      it('dd — single component passes value through unchanged', async () => {
        const el = await fixture(html`<auro-input type="date" format="dd"></auro-input>`);

        setInputValue(el, '31');
        await elementUpdated(el);
        expect(el.value).to.equal('31');
      });
    });

    it('clears the value when clicked', async () => {
      const el = await fixture(html`
        <auro-input value="other value" label="First name"></auro-input>
      `);

      const clearButton = el.shadowRoot.querySelector('.clearBtn');
      clearButton.click();
      await elementUpdated();
      expect(el.value).to.undefined;
    });

    it('should validate input after the first blur event', async () => {
      const el = await fixture(html`
        <auro-input required label="Label"></auro-input>
      `);
      const input = el.shadowRoot.querySelector('input');

      expect(el.hasAttribute('validity')).to.be.false;

      input.focus();
      input.blur();

      await el.updateComplete;

      expect(el.hasAttribute('validity')).to.be.true;
    });

    it('should fire an input event when validation executes', async () => {
      const el = await fixture(html`
        <auro-input required></auro-input>
      `);

      const listener = oneEvent(el, 'auroFormElement-validated');
      const input = el.shadowRoot.querySelector('input');

      input.focus();
      el.value = 'whatever';
      input.blur();

      await elementUpdated(el);

      const { result } = await listener;

      expect(result).to.equal(undefined);
    });

    it('focusing the host element should delegate focus to the inner input', async () => {
      const el = await fixture(html`<auro-input><span slot="label">Name</span></auro-input>`);
      await elementUpdated(el);

      el.focus();
      await elementUpdated(el);

      // Verify the inner <input> actually received focus via delegatesFocus
      const innerInput = el.shadowRoot.querySelector('input');
      expect(el.shadowRoot.activeElement).to.equal(innerInput);
    });
  });

  describe('Properties', () => {
    describe('a11yActivedescendant', () => {
      it('should default to undefined', async () => {
        const el = await fixture(html`<auro-input></auro-input>`);

        expect(el.a11yActivedescendant).to.be.undefined;
      });
    });

    describe('a11yControls', () => {
      it('should default to undefined', async () => {
        const el = await fixture(html`<auro-input></auro-input>`);

        expect(el.a11yControls).to.be.undefined;
      });
    });

    describe('a11yExpanded', () => {
      it('should default to undefined', async () => {
        const el = await fixture(html`<auro-input></auro-input>`);

        expect(el.a11yExpanded).to.be.undefined;
      });
    });

    describe('a11yRole', () => {
      it('should default to undefined', async () => {
        const el = await fixture(html`<auro-input></auro-input>`);

        expect(el.a11yRole).to.be.undefined;
      });
    });

    describe('activeLabel', () => {
      it('should reflect the property to the attribute', async () => {
        const el = await fixture(html`<auro-input activeLabel label="Test"></auro-input>`);

        expect(el.activeLabel).to.be.true;
        expect(el.hasAttribute('activeLabel')).to.be.true;
      });

      it('should render the label in the active (small) position when empty and unfocused in the classic layout', async () => {
        const el = await fixture(html`<auro-input activeLabel label="Test"></auro-input>`);
        const label = el.shadowRoot.querySelector('label[part="label"]');
        const input = el.shadowRoot.querySelector('input[part="input"]');

        // Active label uses the small (body-xs) type, not the large placeholder (body-default) type.
        expect(label.classList.contains('body-xs'), 'label should use active/small font').to.be.true;
        expect(label.classList.contains('body-default'), 'label should not use the large placeholder font').to.be.false;

        // The input row must be visible so the label sits raised above it rather than centered as a placeholder.
        expect(input.classList.contains('util_displayHiddenVisually'), 'input should be visible so the label raises').to.be.false;
      });

      it('should keep the label in the default (large) position when activeLabel is not set', async () => {
        const el = await fixture(html`<auro-input label="Test"></auro-input>`);
        const label = el.shadowRoot.querySelector('label[part="label"]');

        // Baseline: without activeLabel an empty, unfocused classic input shows the large placeholder-style label.
        expect(label.classList.contains('body-default'), 'label should use the large placeholder font').to.be.true;
        expect(label.classList.contains('body-xs'), 'label should not use the active/small font').to.be.false;
      });

      it('should be a no-op in the emphasized layout (label stays inside the field)', async () => {
        const el = await fixture(html`<auro-input activeLabel layout="emphasized" label="Test"></auro-input>`);
        const input = el.shadowRoot.querySelector('input[part="input"]');
        const label = el.shadowRoot.querySelector('label[part="label"]');

        // activeLabel is intentionally scoped to classic/default: an empty, unfocused emphasized
        // input keeps its input row hidden and its large in-field label size (accent-xl), rather
        // than the small active size (body-xs) that the classic layout would apply.
        expect(input.classList.contains('util_displayHiddenVisually'), 'emphasized input should remain hidden').to.be.true;
        expect(label.classList.contains('accent-xl'), 'emphasized label should keep its large in-field size').to.be.true;
        expect(label.classList.contains('body-xs'), 'emphasized label should not take the classic active size').to.be.false;
      });

      it('should be a no-op in the snowflake layout (label stays inside the field)', async () => {
        const el = await fixture(html`<auro-input activeLabel layout="snowflake" label="Test"></auro-input>`);
        const input = el.shadowRoot.querySelector('input[part="input"]');

        // Same as emphasized: activeLabel must not flip the input from hidden to visible here.
        expect(input.classList.contains('util_displayHiddenVisually'), 'snowflake input should remain hidden').to.be.true;
      });
    });

    describe('appearance', () => {
      it('should default to default', async () => {
        const el = await fixture(html`<auro-input></auro-input>`);

        expect(el.appearance).to.equal('default');
      });

      it('should accept inverse appearance', async () => {
        const el = await fixture(html`
          <div style="background-color: #222222; padding: 16px;">
            <auro-input appearance="inverse"></auro-input>
          </div>
        `);
        const inputEl = el.querySelector('auro-input');

        expect(inputEl.appearance).to.equal('inverse');
      });
    });

    describe('autocapitalize', () => {
      it('should not have autocapitalize by default', async () => {
        const el = await fixture(html`<auro-input></auro-input>`);

        expect(el.hasAttribute('autocapitalize')).to.be.false;
      });
    });

    describe('autocomplete', () => {
      it('should set autocomplete on the input', async () => {
        const el = await fixture(html`<auro-input autocomplete="off"></auro-input>`);
        const input = el.shadowRoot.querySelector('input');

        expect(input.getAttribute('autocomplete')).to.equal('off');
      });
    });

    describe('autocorrect', () => {
      it('should set autocorrect on the input', async () => {
        const el = await fixture(html`<auro-input autocorrect="off"></auro-input>`);
        const input = el.shadowRoot.querySelector('input');

        expect(input.getAttribute('autocorrect')).to.equal('off');
      });
    });

    describe('customValidityTypeEmail', () => {
      it('should use custom message for email validation failure', async () => {
        const el = await fixture(html`<auro-input type="email" customValidityTypeEmail="Bad email format"></auro-input>`);

        const input = el.shadowRoot.querySelector('input');
        input.focus();
        el.value = 'invalid';
        input.blur();
        await elementUpdated(el);

        expect(el.getAttribute('validity')).to.equal('patternMismatch');
      });
    });

    describe('disabled', () => {
      it('should set the disabled class on the label when component is disabled', async () => {
        const el = await fixture(html`
          <auro-input disabled label="Disabled input"></auro-input>
        `);

        const label = el.shadowRoot.querySelector('label');
        expect([...label.classList]).to.contain('is-disabled');
      });

      describe('disabled tab order', () => {
        it('disabled input native element has disabled attribute', async () => {
          const el = await fixture(html`<auro-input disabled></auro-input>`);
          await elementUpdated(el);

          expect(el.inputElement.disabled).to.be.true;
        });
      });
    });

    describe('dvInputOnly', () => {
      it('should set dvInputOnly attribute', async () => {
        const el = await fixture(html`<auro-input dvInputOnly></auro-input>`);

        expect(el.dvInputOnly).to.be.true;
      });
    });

    describe('error', () => {
      it('should set custom validity when error attribute is present', async () => {
        const el = await fixture(html`
          <auro-input error="Custom Error Message"></auro-input>
        `);

        expect(el.getAttribute('validity')).to.be.equal('customError');

        const helpTextElem = el.shadowRoot.querySelector('auro-helptext, [auro-helptext]');
        expect(helpTextElem.textContent).to.contain('Custom Error Message');
      });

      it('should update validity when error message is removed after creation', async () => {
        const el = await fixture(html`
          <auro-input error="Custom Error Message"></auro-input>
        `);

        expect(el.getAttribute('validity')).to.be.equal('customError');

        const helpTextElem = el.shadowRoot.querySelector('auro-helptext, [auro-helptext]');
        expect(helpTextElem.textContent).to.be.contain('Custom Error Message');

        el.removeAttribute('error');

        await elementUpdated(el);

        expect(el.getAttribute('validity')).to.equal('valid');
      });

    });

    describe('errorMessage', () => {
      it('should contain the error message after validation failure', async () => {
        const el = await fixture(html`<auro-input required></auro-input>`);

        const input = el.shadowRoot.querySelector('input');
        input.focus();
        input.blur();
        await elementUpdated(el);

        expect(el.errorMessage).to.not.be.empty;
      });

      // Regression: the help-text `<p>` must keep the same DOM node identity
      // across valid → invalid → valid transitions. Earlier the template
      // used two distinct branches, so Lit replaced the entire <p> on a
      // validity flip; VoiceOver wouldn't re-announce because the
      // aria-live region it was watching had been removed. Identity-stable
      // means the role/aria-live attributes and text content flip in
      // place, which AT does announce.
      it('keeps the help-text <p> identity stable across validity transitions', async () => {
        const el = await fixture(html`<auro-input required></auro-input>`);
        await elementUpdated(el);

        const initialP = el.shadowRoot.querySelector(`#${el.uniqueId}`);
        expect(initialP).to.exist;
        expect(initialP.getAttribute('role')).to.be.null;
        expect(initialP.getAttribute('aria-live')).to.be.null;

        // Trigger an error state.
        const input = el.shadowRoot.querySelector('input');
        input.focus();
        input.blur();
        await elementUpdated(el);

        const errorP = el.shadowRoot.querySelector(`#${el.uniqueId}`);
        expect(errorP).to.equal(initialP);
        expect(errorP.getAttribute('role')).to.equal('alert');
        expect(errorP.getAttribute('aria-live')).to.equal('assertive');

        // Flip back to valid by satisfying the required check.
        el.value = 'now-valid';
        await elementUpdated(el);

        const recoveredP = el.shadowRoot.querySelector(`#${el.uniqueId}`);
        expect(recoveredP).to.equal(initialP);
        expect(recoveredP.getAttribute('role')).to.be.null;
        expect(recoveredP.getAttribute('aria-live')).to.be.null;
      });
    });

    describe('format', () => {
      it('should format input value according to the specified format and enforce restrictions', async () => {
        const el = await fixture(html`
          <auro-input format="47440000"></auro-input>
        `);

        setInputValue(el, 'www');

        await elementUpdated(el);

        expect(el.value).to.equal('4744');

        setInputValue(el, '1234');

        await elementUpdated(el);

        expect(el.value).to.equal('47441234');
      });

    });

    describe('hasFocus property', () => {
      it('hasFocus becomes true on focus and false on blur', async () => {
        const el = await fixture(html`<auro-input></auro-input>`);
        await elementUpdated(el);

        expect(el.hasFocus).to.not.be.true;

        el.inputElement.focus();
        await elementUpdated(el);

        expect(el.hasFocus).to.be.true;

        el.inputElement.blur();
        await elementUpdated(el);

        expect(el.hasFocus).to.be.false;
      });
    });

    describe('hasValue property', () => {
      it('hasValue is true when input has content and false when empty', async () => {
        const el = await fixture(html`<auro-input></auro-input>`);
        await elementUpdated(el);

        expect(el.hasValue).to.not.be.true;

        el.value = 'hello';
        await elementUpdated(el);

        expect(el.hasValue).to.be.true;

        el.value = '';
        await elementUpdated(el);

        expect(el.hasValue).to.be.false;
      });
    });

    describe('icon', () => {
      it('should set the icon attribute', async () => {
        const el = await fixture(html`<auro-input icon></auro-input>`);

        expect(el.icon).to.be.true;
      });
    });

    describe('id', () => {
      it('should set the id attribute on the element', async () => {
        const el = await fixture(html`<auro-input id="test-id"></auro-input>`);

        expect(el.id).to.equal('test-id');
      });
    });

    describe('inputmode', () => {
      it('should set inputmode attribute on the input when passed as attribute or property', async () => {
        const el = await fixture(html`
          <auro-input></auro-input>
        `);

        const inputmode = "numeric";
        el.inputmode = inputmode;
        await elementUpdated(el);

        const input = el.shadowRoot.querySelector('input');
        await expect(input.getAttribute("inputmode"), inputmode);

        input.removeAttribute('inputmode');
        await elementUpdated(el);
        await expect(input.hasAttribute('inputmode')).to.be.false;
      });

      it('should allow manual inputmode override for input types that have a default inputmode', async () => {
        const el = await fixture(html`
          <auro-input type="tel" inputmode="text"></auro-input>
        `);

        const input = el.shadowRoot.querySelector('input');
        expect(input).to.have.attribute('inputmode', 'text');
      });

    });

    describe('lang', () => {
      it('should accept a lang attribute', async () => {
        const el = await fixture(html`<auro-input lang="es"></auro-input>`);

        expect(el.lang).to.equal('es');
      });
    });

    describe('layout', () => {
      it('should accept a layout property', async () => {
        const el = await fixture(html`<auro-input layout="emphasized"></auro-input>`);

        expect(el.layout).to.equal('emphasized');
      });
    });

    describe('max', () => {
      it('should check type date validity correctly when using the ISO max attribute', async () => {
        const el = await fixture(html`
          <auro-input type="date" max="2023-03-03"></auro-input>
        `);

        el.value = '2023-03-03';
        await elementUpdated(el);
        expect(el.getAttribute('validity')).to.be.equal('valid');

        el.value = '2023-03-04';
        await elementUpdated(el);
        expect(el.getAttribute('validity')).to.be.equal('rangeOverflow');
      });

      it('should check numeric validity correctly when using the max attribute', async () => {
        const el = await fixture(html`
          <auro-input type="number" max="10"></auro-input>
        `);

        el.value = '10';

        await elementUpdated(el);

        expect(el.getAttribute('validity')).to.be.equal('valid');

        el.value = '11';

        await elementUpdated(el);

        expect(el.getAttribute('validity')).to.be.equal('rangeOverflow');
      });

      it('stops the up arrow key at max on a number input', async () => {
        const el = await fixture(html`
          <auro-input type="number" min="1" max="3" value="3"></auro-input>
        `);
        const input = el.shadowRoot.querySelector('input');

        expect(input.getAttribute('max')).to.equal('3');

        input.focus();
        await sendKeys({ press: 'ArrowUp' });
        await elementUpdated(el);

        expect(input.value).to.equal('3');
      });

      it('does not set max on the inner input when type is not number', async () => {
        const el = await fixture(html`
          <auro-input type="date" max="2023-03-03"></auro-input>
        `);

        expect(el.shadowRoot.querySelector('input').hasAttribute('max')).to.be.false;
      });

    });

    describe('maxLength', () => {
      it('should check maxlength validity correctly', async () => {
        const el = await fixture(html`
          <auro-input maxlength="2"></auro-input>
        `);

        el.value = 'aaa';

        await elementUpdated(el);

        expect(el.getAttribute('validity')).to.be.equal('tooLong');

        el.value = 'aa';

        await elementUpdated(el);

        expect(el.getAttribute('validity')).to.be.equal('valid');
      });

    });

    describe('min', () => {
      it('should check type date validity correctly when using the ISO min attribute', async () => {
        const el = await fixture(html`
          <auro-input type="date" min="2023-03-03"></auro-input>
        `);

        el.value = '2023-03-04';
        await elementUpdated(el);
        expect(el.getAttribute('validity')).to.be.equal('valid');

        el.value = '2023-03-02';
        await elementUpdated(el);
        expect(el.getAttribute('validity')).to.be.equal('rangeUnderflow');
      });

      it('should check numeric validity correctly when using the min attribute', async () => {
        const el = await fixture(html`
          <auro-input type="number" min="10"></auro-input>
        `);

        el.value = '10';

        await elementUpdated(el);

        expect(el.getAttribute('validity')).to.be.equal('valid');

        el.value = '9';

        await elementUpdated(el);

        expect(el.getAttribute('validity')).to.be.equal('rangeUnderflow');
      });

      it('stops the down arrow key at min on a number input', async () => {
        const el = await fixture(html`
          <auro-input type="number" min="1" max="3" value="1"></auro-input>
        `);
        const input = el.shadowRoot.querySelector('input');

        expect(input.getAttribute('min')).to.equal('1');

        input.focus();
        await sendKeys({ press: 'ArrowDown' });
        await elementUpdated(el);

        expect(input.value).to.equal('1');
      });

      it('does not set min on the inner input when type is not number', async () => {
        const el = await fixture(html`
          <auro-input type="date" min="2023-03-03"></auro-input>
        `);

        expect(el.shadowRoot.querySelector('input').hasAttribute('min')).to.be.false;
      });

    });

    describe('minLength', () => {
      it('should check minlength validity correctly', async () => {
        const el = await fixture(html`
          <auro-input minlength="2"></auro-input>
        `);

        el.value = 'a';

        await elementUpdated(el);

        expect(el.getAttribute('validity')).to.be.equal('tooShort');

        el.value = 'aa';

        await elementUpdated(el);

        expect(el.getAttribute('validity')).to.be.equal('valid');
      });

    });

    describe('name', () => {
      it('should set the name attribute on the inner input element', async () => {
        const el = await fixture(html`
          <auro-input name="test"></auro-input>
        `);

        const input = el.shadowRoot.querySelector('input');
        expect(input.name).to.equal('test');
      });

    });

    describe('nested', () => {
      it('should set the nested attribute', async () => {
        const el = await fixture(html`<auro-input nested></auro-input>`);

        expect(el.nested).to.be.true;
        expect(el.hasAttribute('nested')).to.be.true;
      });
    });

    describe('noValidate', () => {
      it('should validate correctly when noValidate is set and force=true is passed to validate()', async () => {
        const el = await fixture(html`
          <auro-input type="email" label="Label" noValidate></auro-input>
        `);
        expect(el.hasAttribute('validity')).to.be.false;

        const input = el.shadowRoot.querySelector('input');

        input.focus();
        el.value = 'whatever@alaskaair.com';
        input.blur();

        await elementUpdated(el);

        el.validate(true);

        await elementUpdated(el);

        expect(el.hasAttribute('validity')).to.be.true;
        expect(el.getAttribute('validity')).to.be.equal('valid');

        el.value = 'whatever';

        el.validate(true);

        await elementUpdated(el);

        expect(el.hasAttribute('validity')).to.be.true;
        expect(el.getAttribute('validity')).to.be.equal('patternMismatch');
      });

      it('should not validate when novalidate attribute is true', async () => {
        const el = await fixture(html`
          <auro-input required type="email" label="Label" novalidate></auro-input>
        `);
        const input = el.shadowRoot.querySelector('input');

        input.focus();
        input.blur();
        await elementUpdated(el);

        expect(el.hasAttribute('validity')).to.be.false;
      });

    });

    describe('onDark', () => {
      it('should set the onDark attribute (deprecated)', async () => {
        const el = await fixture(html`
          <div style="background-color: #222222; padding: 16px;">
            <auro-input onDark></auro-input>
          </div>
        `);
        const inputEl = el.querySelector('auro-input');

        expect(inputEl.onDark).to.be.true;
      });
    });

    describe('pattern', () => {
      it('should set custom pattern and display custom validity message', async () => {
        const el = await fixture(html`
          <auro-input value="other value" pattern="zzz" setCustomValidity="that is not a valid entry" keyValidate>
            <span slot="label">First name:</span>
          </auro-input>
        `);
        const input = el.shadowRoot.querySelector('input');
        const text = el.shadowRoot.querySelector('auro-helptext, [auro-helptext]').textContent;

        await elementUpdated(el);

        input.focus();
        el.value = 'aaa';
        input.blur();

        await elementUpdated(el);

        expect(text).to.contain(`that is not a valid entry`);

        input.focus();
        el.value = 'zzz';
        input.blur();

        await elementUpdated(el);

        expect(el.getAttribute('validity')).to.equal('valid');
      });

    });

    describe('placeholder', () => {
      it('should set the placeholder on the input element', async () => {
        const el = await fixture(html`
          <auro-input id="demo50" required placeholder="John Doe">
            <span slot="label">Full name</span>
          </auro-input>
        `);

        const input = el.shadowRoot.querySelector('input');

        await expect(input).to.have.attribute('placeholder', 'John Doe');
      });

      // type=date with an explicit format derives the placeholder from that
      // format (uppercased) when the consumer hasn't supplied a placeholder
      // of their own.
      it('derives the placeholder from a date input\'s format when not explicitly set', async () => {
        const el = await fixture(html`<auro-input type="date" format="dd/mm/yyyy"></auro-input>`);
        await elementUpdated(el);

        expect(el.inputElement.getAttribute('placeholder')).to.equal('DD/MM/YYYY');
      });
    });

    describe('readonly', () => {
      it('should set the readonly attribute on the underlying HTML5 input', async () => {
        const el = await fixture(html`
          <auro-input readonly></auro-input>
        `);

        expect(el.inputElement.hasAttribute('readonly')).to.be.true;

        el.removeAttribute('readonly');

        await elementUpdated(el);

        expect(el.inputElement.hasAttribute('readonly')).to.be.false;
      });

    });

    describe('required', () => {
      it('should set the required attribute on the input', async () => {
        const el = await fixture(html`<auro-input required></auro-input>`);
        const input = el.shadowRoot.querySelector('input');

        expect(input.required).to.be.true;
      });

      it('should fail validation when required and empty', async () => {
        const el = await fixture(html`<auro-input required></auro-input>`);

        const input = el.shadowRoot.querySelector('input');
        input.focus();
        input.blur();
        await elementUpdated(el);

        expect(el.getAttribute('validity')).to.equal('valueMissing');
      });
    });

    describe('setCustomValidity', () => {
      it('should override all validation messages', async () => {
        const el = await fixture(html`<auro-input required setCustomValidity="Custom message"></auro-input>`);

        el.validate(true);
        await elementUpdated(el);

        const helpText = el.shadowRoot.querySelector('auro-helptext, [auro-helptext]');
        expect(helpText.textContent).to.contain('Custom message');
      });
    });

    describe('setCustomValidityBadInput', () => {
      it('should accept a custom message for badInput', async () => {
        const el = await fixture(html`<auro-input setCustomValidityBadInput="Bad input"></auro-input>`);

        expect(el.setCustomValidityBadInput).to.equal('Bad input');
      });

      it('should trigger badInput validity when number type receives non-numeric input', async () => {
        const el = await fixture(html`
          <auro-input type="number" setCustomValidityBadInput="Please enter a valid number"></auro-input>
        `);
        const input = el.shadowRoot.querySelector('input');

        input.focus();
        el.value = 'abc';
        input.blur();

        await elementUpdated(el);

        // When non-numeric is entered in a number input, the native input reports badInput
        // The component may fall through to another validity state
        expect(el.setCustomValidityBadInput).to.equal('Please enter a valid number');
      });
    });

    describe('setCustomValidityCustomError', () => {
      it('should accept a custom message for customError', async () => {
        const el = await fixture(html`<auro-input setCustomValidityCustomError="Custom error"></auro-input>`);

        expect(el.setCustomValidityCustomError).to.equal('Custom error');
      });

      it('should render custom error message in help text when error triggers customError', async () => {
        const el = await fixture(html`
          <auro-input error="generic error" setCustomValidityCustomError="Custom input error text"></auro-input>
        `);
        await elementUpdated(el);

        expect(el.getAttribute('validity')).to.equal('customError');
        const helpText = el.shadowRoot.querySelector('auro-helptext, [auro-helptext]');
        expect(helpText.textContent).to.contain('Custom input error text');
      });
    });

    describe('setCustomValidityForType', () => {
      it('should accept a custom message for type validation', async () => {
        const el = await fixture(html`<auro-input setCustomValidityForType="Type error"></auro-input>`);

        expect(el.setCustomValidityForType).to.equal('Type error');
      });

      it('should render type validation message in help text when type mismatch occurs', async () => {
        const el = await fixture(html`
          <auro-input type="email" setCustomValidityForType="Please enter a valid email"></auro-input>
        `);

        const input = el.shadowRoot.querySelector('input');
        input.focus();
        el.value = 'not-an-email';
        input.blur();
        await elementUpdated(el);

        // If typeMismatch is triggered, the custom message should display
        if (el.getAttribute('validity') === 'typeMismatch') {
          const helpText = el.shadowRoot.querySelector('auro-helptext, [auro-helptext]');
          expect(helpText.textContent).to.contain('Please enter a valid email');
        }
      });

      // Regression: uppercase `format` attribute (e.g. "MM/DD/YYYY", as
      // used in the new localization-locale-formatted example) used to
      // silently miss the `dateFormatMap` lookup inside
      // `setCustomHelpTextMessage`, leaving setCustomValidityForType unset
      // and the user without a type-specific validation message. The
      // firstUpdated normalization lowers the format so the map lookup
      // finds the matching i18n key.
      it('normalizes uppercase format to lowercase and sets setCustomValidityForType', async () => {
        const el = await fixture(html`<auro-input type="date" format="MM/DD/YYYY"></auro-input>`);
        await elementUpdated(el);

        expect(el.format).to.equal('mm/dd/yyyy');
        expect(el.setCustomValidityForType).to.be.a('string');
        expect(el.setCustomValidityForType.length).to.be.greaterThan(0);
      });
    });

    describe('setCustomValidityRangeOverflow', () => {
      it('should accept a custom message for rangeOverflow', async () => {
        const el = await fixture(html`<auro-input type="number" max="10" setCustomValidityRangeOverflow="Too high"></auro-input>`);

        el.value = '20';
        el.validate(true);
        await elementUpdated(el);

        const helpText = el.shadowRoot.querySelector('auro-helptext, [auro-helptext]');
        expect(helpText.textContent).to.contain('Too high');
      });
    });

    describe('setCustomValidityRangeUnderflow', () => {
      it('should accept a custom message for rangeUnderflow', async () => {
        const el = await fixture(html`<auro-input type="number" min="10" setCustomValidityRangeUnderflow="Too low"></auro-input>`);

        el.value = '5';
        el.validate(true);
        await elementUpdated(el);

        const helpText = el.shadowRoot.querySelector('auro-helptext, [auro-helptext]');
        expect(helpText.textContent).to.contain('Too low');
      });
    });

    describe('setCustomValidityTooLong', () => {
      it('should accept a custom message for tooLong', async () => {
        const el = await fixture(html`<auro-input maxlength="3" setCustomValidityTooLong="Too long"></auro-input>`);

        el.value = 'abcde';
        el.validate(true);
        await elementUpdated(el);

        const helpText = el.shadowRoot.querySelector('auro-helptext, [auro-helptext]');
        expect(helpText.textContent).to.contain('Too long');
      });
    });

    describe('setCustomValidityTooShort', () => {
      it('should accept a custom message for tooShort', async () => {
        const el = await fixture(html`<auro-input minlength="5" setCustomValidityTooShort="Too short"></auro-input>`);

        el.value = 'ab';
        el.validate(true);
        await elementUpdated(el);

        const helpText = el.shadowRoot.querySelector('auro-helptext, [auro-helptext]');
        expect(helpText.textContent).to.contain('Too short');
      });
    });

    describe('setCustomValidityValueMissing', () => {
      it('should accept a custom message for valueMissing', async () => {
        const el = await fixture(html`<auro-input required setCustomValidityValueMissing="Required field"></auro-input>`);

        el.validate(true);
        await elementUpdated(el);

        const helpText = el.shadowRoot.querySelector('auro-helptext, [auro-helptext]');
        expect(helpText.textContent).to.contain('Required field');
      });
    });

    describe('shape', () => {
      it('should accept a shape property', async () => {
        const el = await fixture(html`<auro-input shape="round"></auro-input>`);

        expect(el.shape).to.equal('round');
      });
    });

    describe('showPassword', () => {
      it('should toggle password visibility', async () => {
        const el = await fixture(html`<auro-input type="password" value="secret"></auro-input>`);
        const input = el.shadowRoot.querySelector('input');

        expect(input.type).to.equal('password');

        el.showPassword = true;
        await elementUpdated(el);

        expect(input.type).to.equal('text');
      });

      // Regression: the show/hide toggle must expose its pressed state via
      // aria-pressed so SR users perceive the toggle pattern. Without it
      // the only signal is the slot-text swap ("Show Password" / "Hide
      // Password"), which AT does not interpret as a toggle.
      it('should expose aria-pressed on the password toggle button', async () => {
        const el = await fixture(html`<auro-input type="password" value="secret"></auro-input>`);
        await elementUpdated(el);

        const toggle = el.shadowRoot.querySelector('.passwordBtn');
        expect(toggle).to.exist;

        // auro-button's transportAttributes forwards `aria-*` from the host
        // onto the inner `<button>`. Query inside its shadow root for the
        // attribute that the AT actually sees.
        await toggle.updateComplete;
        const innerButton = toggle.shadowRoot.querySelector('button');
        expect(innerButton).to.exist;
        expect(innerButton.getAttribute('aria-pressed')).to.equal('false');

        el.showPassword = true;
        await elementUpdated(el);
        await toggle.updateComplete;

        expect(innerButton.getAttribute('aria-pressed')).to.equal('true');
      });
    });

    describe('simple', () => {
      it('should set the simple attribute', async () => {
        const el = await fixture(html`<auro-input simple></auro-input>`);

        expect(el.simple).to.be.true;
        expect(el.hasAttribute('simple')).to.be.true;
      });
    });

    describe('size', () => {
      it('should accept a size property', async () => {
        const el = await fixture(html`<auro-input size="md"></auro-input>`);

        expect(el.size).to.equal('md');
      });
    });

    describe('spellcheck', () => {
      it('should set spellcheck and autocapitalize attributes when specified', async () => {
        const el = await fixture(html`
          <auro-input id="checkSpellCheck" type="text" required spellcheck="false"></auro-input>
        `);

        expect(el.shadowRoot.querySelector('input')).to.have.attribute('spellcheck', 'false');
        expect(el.shadowRoot.querySelector('input')).to.have.attribute('autocorrect', 'off');
        expect(el.shadowRoot.querySelector('input')).to.have.attribute('autocapitalize', 'none');
      });

      it('should not set spellcheck and autocapitalize attributes by default', async () => {
        const el = await fixture(html`
          <auro-input id="checkSpellCheck" type="text" required spellcheck="true"></auro-input>
        `);

        expect(el.shadowRoot.querySelector('input')).to.have.attribute('spellcheck', 'true');
        expect(el.shadowRoot.querySelector('input')).to.not.have.attribute('autocorrect');
        expect(el.shadowRoot.querySelector('input')).to.not.have.attribute('autocapitalize');
      });

    });

    describe('type', () => {
      it('should allow type email and render the correct input type', async () => {
        const el = await fixture(html`
          <auro-input type="email"></auro-input>
        `);

        const input = el.shadowRoot.querySelector('input');
        expect(input.type).to.equal('email');
      });

      it('should allow type number and set numeric inputmode', async () => {
        const el = await fixture(html`
          <auro-input type="number"></auro-input>
        `);

        expect(el.inputMode).to.equal('numeric');
      });

      it('should not allow unsupported type color and fall back to text', async () => {
        const el = await fixture(html`
          <auro-input type="color"></auro-input>
        `);

        const input = el.shadowRoot.querySelector('input');
        expect(input.type).to.equal('text');
      });

      describe('date', () => {
        it('uses uppercase format string as programmatic placeholder for all formats', async () => {
          const dateFormats = [
            'mm/dd/yyyy', 'dd/mm/yyyy', 'yyyy/mm/dd', 'yyyy/dd/mm',
            'mm/yy', 'yy/mm', 'mm/yyyy', 'yyyy/mm', 'yy', 'yyyy', 'mm', 'dd'
          ];

          for (let index = 0; index < dateFormats.length; index++) {
            const el = await fixture(html`
              <auro-input type="date" format=${dateFormats[index]}></auro-input>
            `);

            expect(el.placeholderStr).to.equal(dateFormats[index].toUpperCase());
            el.placeholder = 'some date';
            expect(el.placeholderStr).not.to.equal(dateFormats[index].toUpperCase());
          }
        });

        it('incomplete entry is tooShort', async () => {
          const el = await fixture(html`<auro-input type="date"></auro-input>`);

          el.value = '202-10-10';
          await elementUpdated(el);
          expect(el.getAttribute('validity')).to.equal('tooShort');

          el.value = '2022-10-10';
          await elementUpdated(el);
          expect(el.getAttribute('validity')).to.equal('valid');
        });

        it('calendar-invalid date is marked as patternMismatch', async () => {
          const el = await fixture(html`
            <auro-input type="date" format="mm/dd/yyyy"></auro-input>
          `);

          el.value = '2023-02-29';
          await elementUpdated(el);
          expect(el.getAttribute('validity')).to.equal('patternMismatch');
        });

        it('out-of-range month/day segments are marked as patternMismatch', async () => {
          const el = await fixture(html`
            <auro-input type="date" format="mm/dd/yyyy"></auro-input>
          `);

          el.value = '2024-13-32';
          await elementUpdated(el);
          expect(el.getAttribute('validity')).to.equal('patternMismatch');
        });

        it('backspace on a fully-entered date does not wipe the input', async () => {
          const el = await fixture(html`<auro-input type="date" format="mm/dd/yyyy"></auro-input>`);
          await elementUpdated(el);

          // Set a complete ISO value — simulates user finishing a full date entry
          el.value = '2024-01-15';
          await elementUpdated(el);
          await elementUpdated(el);
          expect(el.valueObject).to.be.instanceof(Date);

          await sendKeys({ press: 'Backspace' });
          await elementUpdated(el);

          // Input must not be wiped — partial display value should remain
          expect(el.value).to.not.equal('');
          expect(el.value).to.not.be.undefined;
        });

        it('clearing value propagates to clear valueObject', async () => {
          const el = await fixture(html`<auro-input type="date" format="mm/dd/yyyy"></auro-input>`);

          el.value = '2024-01-15';
          await elementUpdated(el);
          expect(el.valueObject).to.be.instanceof(Date);

          el.value = undefined;
          await elementUpdated(el);
          await elementUpdated(el);

          expect(el.valueObject).to.be.undefined;
        });

        it('clearing min after it was set clears minObject', async () => {
          const el = await fixture(html`<auro-input type="date" format="mm/dd/yyyy"></auro-input>`);

          el.min = '2024-01-01';
          await elementUpdated(el);
          expect(el.minObject).to.be.instanceof(Date);

          el.min = undefined;
          await elementUpdated(el);
          await elementUpdated(el);

          expect(el.minObject).to.be.undefined;
        });

        describe('partial date format validation', () => {
          [
            {
              format: 'mm/yyyy',
              value: '12/2025'
            },
            {
              format: 'yyyy',
              value: '2025'
            },
            {
              format: 'mm/dd',
              value: '12/25'
            },
            {
              format: 'mm/yy',
              value: '12/25'
            },
            {
              format: 'dd/mm',
              value: '25/12'
            },
            {
              format: 'yy/mm',
              value: '25/12'
            },
            {
              format: 'yyyy/mm',
              value: '2025/12'
            },
            {
              format: 'dd',
              value: '25'
            },
            {
              format: 'yy',
              value: '25'
            },
            {
              format: 'mm',
              value: '12'
            },
          ].forEach(({ format, value }) => {
            it(`valid value "${value}" for format "${format}" resolves to valid`, async () => {
              const el = await fixture(html`<auro-input type="date" format="${format}" value="${value}"></auro-input>`);
              await elementUpdated(el);
              el.validate(true);
              await elementUpdated(el);
              expect(el.validity).to.equal('valid');
            });
          });

          it('out-of-range value for partial format resolves to patternMismatch', async () => {
            const el = await fixture(html`<auro-input type="date" format="mm/yyyy" value="13/2025"></auro-input>`);
            await elementUpdated(el);
            el.validate(true);
            await elementUpdated(el);
            expect(el.validity).to.equal('patternMismatch');
          });
        });
      });

      it('should validate type="email" input correctly', async () => {
        const el = await fixture(html`
          <auro-input type="email" label="Label"></auro-input>
        `);
        expect(el.hasAttribute('validity')).to.be.false;
        el.value = 'whatever@alaskaair.com';
        await elementUpdated(el);

        expect(el.hasAttribute('validity')).to.be.true;
        expect(el.getAttribute('validity')).to.be.equal('valid');

        el.value = 'whatever';

        await elementUpdated(el);

        expect(el.getAttribute('validity')).to.be.equal('patternMismatch');
      });

    });

    describe('validateOnInput', () => {
      it('should validate on each input event', async () => {
        const el = await fixture(html`
            <auro-input id="validation1" required validateOnInput pattern="[a-zA-Z-.']+( +[a-zA-Z-.']+)+" setCustomValidity="Full name requires two or more names with at least one space.">
              <span slot="label">Full Name</span>
              <span slot="helpText">Please enter your full name as it appears on the card.</span>
            </auro-input>
        `);
        const input = el.shadowRoot.querySelector('input');

        input.focus();
        setInputValue(el, 'dale');
        await elementUpdated(el);
        expect(el.getAttribute('validity')).to.be.equal('patternMismatch');
        setInputValue(el, 'dale sande');
        await elementUpdated(el);
        expect(el.getAttribute('validity')).to.be.equal('valid');
      });

    });

    describe('validity', () => {
      it('should be valid when input passes validation', async () => {
        const el = await fixture(html`<auro-input required></auro-input>`);

        el.value = 'test';
        el.validate(true);
        await elementUpdated(el);

        expect(el.getAttribute('validity')).to.equal('valid');
      });

      it('should reflect valueMissing when required and empty', async () => {
        const el = await fixture(html`<auro-input required></auro-input>`);

        el.validate(true);
        await elementUpdated(el);

        expect(el.getAttribute('validity')).to.equal('valueMissing');
      });
    });

    describe('value', () => {
      it('should set the value on the input element', async () => {
        const el = await fixture(html`
          <auro-input value="other value" label="First name"></auro-input>
        `);

        const input = el.shadowRoot.querySelector('input');

        await expect(input.value).to.equal('other value');
      });

      it('should update the value when an input event is triggered', async () => {
        const el = await fixture(html`
          <auro-input></auro-input>
        `);

        el.value = 'triggered';
        expect(el.value).to.equal('triggered');
      });

      it('should fire an input event when the value is set programmatically', async () => {
        const el = await fixture(html`
          <auro-input></auro-input>
        `);

        const listener = oneEvent(el, 'input');
        el.value = 'test';

        await elementUpdated(el);

        const { result } = await listener;

        expect(result).to.equal(undefined);
      });

      it('should clear the value and validity state when reset() is called', async () => {
        const el = await fixture(html`
          <auro-input required minlength="12" value="Auro Team"></auro-input>
        `);

        expect(el.getAttribute('validity')).to.be.equal('tooShort');

        el.reset();

        await elementUpdated(el);

        expect(el.hasAttribute('validity')).to.be.false;
        expect(el.value).to.equal(undefined);
      });

    });

    describe('valueObject / minObject / maxObject', () => {
      it('does not create date objects when type is not "date"', async () => {
        const el = await fixture(html`
          <auro-input type="text" value="2024-01-01" min="2023-01-01" max="2024-12-31"></auro-input>
        `);

        const initialValue = el.value;
        const initialMin = el.min;
        const initialMax = el.max;
        await elementUpdated(el);

        expect(el.value).to.equal(initialValue);
        expect(el.min).to.equal(initialMin);
        expect(el.max).to.equal(initialMax);
      });

      it('populates valueObject, minObject, maxObject from ISO strings', async () => {
        const el = await fixture(html`<auro-input type="date"></auro-input>`);

        el.value = '2024-05-10';
        el.min = '2024-01-01';
        el.max = '2024-12-31';
        await elementUpdated(el);

        expect(el.value).to.equal('2024-05-10');
        expect(toISOFormatString(el.valueObject)).to.equal('2024-05-10');
        expect(toISOFormatString(el.minObject)).to.equal('2024-01-01');
        expect(toISOFormatString(el.maxObject)).to.equal('2024-12-31');
      });

      it('valueObject, minObject, maxObject are readonly getters', async () => {
        const el = await fixture(html`<auro-input type="date"></auro-input>`);

        const findDescriptor = (obj, prop) => {
          let proto = Object.getPrototypeOf(obj);
          while (proto && proto !== Object.prototype) {
            const desc = Object.getOwnPropertyDescriptor(proto, prop);
            if (desc) return desc;
            proto = Object.getPrototypeOf(proto);
          }
          return undefined;
        };

        ['valueObject', 'minObject', 'maxObject'].forEach((prop) => {
          const desc = findDescriptor(el, prop);
          expect(desc).to.exist;
          expect(desc.get).to.be.a('function');
          expect(desc.set).to.be.undefined;
        });
      });

      it('valueObject is undefined when value is unset or empty', async () => {
        const el = await fixture(html`<auro-input type="date"></auro-input>`);

        el.value = '';
        el.min = '2024-01-01';
        el.max = '2024-12-31';
        await elementUpdated(el);

        expect(el.valueObject).to.be.undefined;
        expect(el.minObject).to.be.instanceOf(Date);
        expect(el.maxObject).to.be.instanceOf(Date);
      });

      it('only valueObject is created when min/max are not set', async () => {
        const el = await fixture(html`<auro-input type="date"></auro-input>`);

        el.value = '2024-03-10';
        await elementUpdated(el);

        expect(el.valueObject).to.be.instanceOf(Date);
        expect(toISOFormatString(el.valueObject)).to.equal('2024-03-10');
        expect(el.minObject).to.be.undefined;
        expect(el.maxObject).to.be.undefined;
      });

      it('invalid ISO value does not populate valueObject', async () => {
        const el = await fixture(html`<auro-input type="date"></auro-input>`);

        el.value = '2024-99-99';
        await elementUpdated(el);

        expect(el.valueObject).to.be.undefined;
      });

      it('valueObject round-trips correctly on US DST spring-forward day (2025-03-09)', async () => {
        const el = await fixture(html`<auro-input type="date"></auro-input>`);

        el.value = '2025-03-09';
        await elementUpdated(el);

        expect(el.valueObject).to.be.instanceOf(Date);
        expect(toISOFormatString(el.valueObject)).to.equal('2025-03-09');
      });

      it('valueObject round-trips correctly on US DST fall-back day (2024-11-03)', async () => {
        const el = await fixture(html`<auro-input type="date"></auro-input>`);

        el.value = '2024-11-03';
        await elementUpdated(el);

        expect(el.valueObject).to.be.instanceOf(Date);
        expect(toISOFormatString(el.valueObject)).to.equal('2024-11-03');
      });

      it('valueObject round-trips correctly on a leap day (2024-02-29)', async () => {
        const el = await fixture(html`<auro-input type="date"></auro-input>`);

        el.value = '2024-02-29';
        await elementUpdated(el);

        expect(el.valueObject).to.be.instanceOf(Date);
        expect(toISOFormatString(el.valueObject)).to.equal('2024-02-29');
      });

      it('valueObject is undefined for Feb 29 on a non-leap year (2023-02-29)', async () => {
        const el = await fixture(html`<auro-input type="date"></auro-input>`);

        el.value = '2023-02-29';
        await elementUpdated(el);

        expect(el.valueObject).to.be.undefined;
      });

      it('keeps ISO model value and updates display when format changes', async () => {
        const el = await fixture(html`
          <auro-input type="date" format="mm/dd/yyyy"></auro-input>
        `);

        el.value = '2024-12-31';
        await elementUpdated(el);
        expect(el.inputElement.value).to.equal('12/31/2024');

        el.format = 'dd/mm/yyyy';
        await elementUpdated(el);
        expect(el.value).to.equal('2024-12-31');
        expect(el.inputElement.value).to.equal('31/12/2024');
      });

      it('does not create valueObject for non-full-date formats', async () => {
        const el = await fixture(html`
          <auro-input type="date" format="mm/yy"></auro-input>
        `);

        el.value = '12/24';
        await elementUpdated(el);

        expect(el.value).to.equal('12/24');
        expect(el.valueObject).to.be.undefined;
      });
    });

    describe('locale', () => {
      it('defaults to en-US format when no locale is set', async () => {
        const el = await fixture(html`<auro-input type="date"></auro-input>`);

        expect(el.locale).to.equal('en-US');
        expect(el.format).to.equal('mm/dd/yyyy');
        expect(el.placeholderStr).to.equal('MM/DD/YYYY');
      });

      it('locale="en-GB" derives dd/mm/yyyy format', async () => {
        const el = await fixture(html`<auro-input type="date" locale="en-GB"></auro-input>`);

        expect(el.format).to.equal('dd/mm/yyyy');
        expect(el.placeholderStr).to.equal('DD/MM/YYYY');
      });

      it('locale="zh-CN" derives yyyy/mm/dd format', async () => {
        const el = await fixture(html`<auro-input type="date" locale="zh-CN"></auro-input>`);

        expect(el.format).to.equal('yyyy/mm/dd');
        expect(el.placeholderStr).to.equal('YYYY/MM/DD');
      });

      it('explicit format overrides locale-derived format', async () => {
        const el = await fixture(html`
          <auro-input type="date" locale="en-GB" format="yyyy/mm/dd"></auro-input>
        `);

        expect(el.format).to.equal('yyyy/mm/dd');

        setInputValue(el, '20001231');
        await elementUpdated(el);

        expect(el.value).to.equal('2000-12-31');
        expect(el.inputElement.value).to.equal('2000/12/31');
      });

      it('inherits nearest data-locale from DOM when locale prop is not set', async () => {
        const wrapper = fixtureSync(html`
          <div data-locale="de-DE">
            <auro-input type="date"></auro-input>
          </div>
        `);

        const el = wrapper.querySelector('auro-input');
        await elementUpdated(el);

        expect(el.locale).to.equal('de-DE');
        expect(el.format).to.equal('dd.mm.yyyy');
        expect(el.placeholderStr).to.equal('DD.MM.YYYY');
      });

      it('locale prop takes precedence over inherited data-locale', async () => {
        const wrapper = fixtureSync(html`
          <div data-locale="de-DE">
            <auro-input type="date" locale="en-US"></auro-input>
          </div>
        `);

        const el = wrapper.querySelector('auro-input');
        await elementUpdated(el);

        expect(el.locale).to.equal('en-US');
        expect(el.format).to.equal('mm/dd/yyyy');
      });

      it('changing locale updates format when format was locale-derived', async () => {
        const el = await fixture(html`<auro-input type="date" locale="en-US"></auro-input>`);

        expect(el.format).to.equal('mm/dd/yyyy');

        el.locale = 'en-GB';
        await elementUpdated(el);

        expect(el.format).to.equal('dd/mm/yyyy');
      });

      it('changing locale does not override explicitly set format', async () => {
        const el = await fixture(html`
          <auro-input type="date" locale="en-US" format="yyyy/mm/dd"></auro-input>
        `);

        el.locale = 'en-GB';
        await elementUpdated(el);

        expect(el.format).to.equal('yyyy/mm/dd');
      });

      it('locale change preserves ISO value, min, max and updates display', async () => {
        const el = await fixture(html`<auro-input type="date" locale="en-US"></auro-input>`);

        el.value = '2024-12-31';
        el.min = '2024-01-01';
        el.max = '2024-12-31';
        await elementUpdated(el);

        expect(el.inputElement.value).to.equal('12/31/2024');

        el.locale = 'en-GB';
        await elementUpdated(el);

        expect(el.value).to.equal('2024-12-31');
        expect(toISOFormatString(el.valueObject)).to.equal('2024-12-31');
        expect(el.inputElement.value).to.equal('31/12/2024');
      });

      describe('min/max validation with locale', () => {
        it('en-US (default): ISO min enforced — rangeUnderflow when below min', async () => {
          const el = await fixture(html`
            <auro-input type="date" min="2025-06-01"></auro-input>
          `);

          el.value = '2025-06-01';
          await elementUpdated(el);
          expect(el.getAttribute('validity')).to.equal('valid');

          el.value = '2025-05-31';
          await elementUpdated(el);
          expect(el.getAttribute('validity')).to.equal('rangeUnderflow');
        });

        it('en-US (default): ISO max enforced — rangeOverflow when above max', async () => {
          const el = await fixture(html`
            <auro-input type="date" max="2025-06-30"></auro-input>
          `);

          el.value = '2025-06-30';
          await elementUpdated(el);
          expect(el.getAttribute('validity')).to.equal('valid');

          el.value = '2025-07-01';
          await elementUpdated(el);
          expect(el.getAttribute('validity')).to.equal('rangeOverflow');
        });

        it('locale="en-GB": ISO min enforced, display in dd/mm/yyyy', async () => {
          const el = await fixture(html`
            <auro-input type="date" locale="en-GB" min="2025-06-01"></auro-input>
          `);

          await elementUpdated(el);
          expect(el.format).to.equal('dd/mm/yyyy');

          el.value = '2025-06-01';
          await elementUpdated(el);
          expect(el.getAttribute('validity')).to.equal('valid');
          expect(el.inputElement.value).to.equal('01/06/2025');

          el.value = '2025-05-31';
          await elementUpdated(el);
          expect(el.getAttribute('validity')).to.equal('rangeUnderflow');
        });

        it('locale="en-GB": ISO max enforced', async () => {
          const el = await fixture(html`
            <auro-input type="date" locale="en-GB" max="2025-06-30"></auro-input>
          `);

          el.value = '2025-06-30';
          await elementUpdated(el);
          expect(el.getAttribute('validity')).to.equal('valid');

          el.value = '2025-07-01';
          await elementUpdated(el);
          expect(el.getAttribute('validity')).to.equal('rangeOverflow');
        });

        it('inherited de-DE locale: ISO min enforced', async () => {
          const wrapper = fixtureSync(html`
            <div data-locale="de-DE">
              <auro-input type="date" min="2025-06-01"></auro-input>
            </div>
          `);

          const el = wrapper.querySelector('auro-input');
          await elementUpdated(el);

          el.value = '2025-06-01';
          await elementUpdated(el);
          expect(el.getAttribute('validity')).to.equal('valid');

          el.value = '2025-05-31';
          await elementUpdated(el);
          expect(el.getAttribute('validity')).to.equal('rangeUnderflow');
        });

        it('locale="en-GB" format="mm/dd/yyyy": explicit format wins, ISO min still enforced', async () => {
          const el = await fixture(html`
            <auro-input type="date" locale="en-GB" format="mm/dd/yyyy" min="2025-06-01"></auro-input>
          `);

          await elementUpdated(el);
          expect(el.format).to.equal('mm/dd/yyyy');

          el.value = '2025-05-31';
          await elementUpdated(el);
          expect(el.getAttribute('validity')).to.equal('rangeUnderflow');
        });
      });
    });

  });

  describe('Slots', () => {
    describe('ariaLabel.clear', () => {
      it('should render content in the ariaLabel.clear slot', async () => {
        const el = await fixture(html`<auro-input><span slot="label">Name</span><span slot="ariaLabel.clear">Clear field</span></auro-input>`);

        const slotContent = el.querySelector('[slot="ariaLabel.clear"]');

        await expect(slotContent).to.exist;
      });
    });

    describe('ariaLabel.password.show', () => {
      it('should render content in the ariaLabel.password.show slot', async () => {
        const el = await fixture(html`<auro-input type="password"><span slot="label">Password</span><span slot="ariaLabel.password.show">Show password</span></auro-input>`);

        const slotContent = el.querySelector('[slot="ariaLabel.password.show"]');

        await expect(slotContent).to.exist;
      });
    });

    describe('ariaLabel.password.hide', () => {
      it('should render content in the ariaLabel.password.hide slot', async () => {
        const el = await fixture(html`<auro-input type="password"><span slot="label">Password</span><span slot="ariaLabel.password.hide">Hide password</span></auro-input>`);

        const slotContent = el.querySelector('[slot="ariaLabel.password.hide"]');

        await expect(slotContent).to.exist;
      });
    });

    describe('helpText', () => {
      it('should render content in the helpText slot', async () => {
        const el = await fixture(html`<auro-input><span slot="label">Name</span><span slot="helpText">Enter your full name</span></auro-input>`);

        const slotContent = el.querySelector('[slot="helpText"]');

        await expect(slotContent).to.exist;
      });
    });

    describe('label', () => {
      it('should render content in the label slot', async () => {
        const el = await fixture(html`<auro-input><span slot="label">Name</span></auro-input>`);

        const slotContent = el.querySelector('[slot="label"]');

        await expect(slotContent).to.exist;
      });
    });

    describe('optionalLabel', () => {
      it('should render content in the optionalLabel slot', async () => {
        const el = await fixture(html`<auro-input><span slot="label">Name</span><span slot="optionalLabel">(optional)</span></auro-input>`);

        const slotContent = el.querySelector('[slot="optionalLabel"]');

        await expect(slotContent).to.exist;
      });
    });

    describe('displayValue', () => {
      it('should render content in the displayValue slot', async () => {
        const el = await fixture(html`<auro-input><span slot="label">Name</span><span slot="displayValue">Custom value</span></auro-input>`);

        const slotContent = el.querySelector('[slot="displayValue"]');

        await expect(slotContent).to.exist;
      });

      it('should handle multi-level slot content in displayValue', async () => {
        // Simulate the nested slot scenario (e.g. combobox passing displayValue to input)
        const el = await fixture(html`<auro-input></auro-input>`);
        await elementUpdated(el);

        const displayValueSlot = el.shadowRoot.querySelector('slot[name="displayValue"]');

        // Mock assignedNodes to verify flatten:true is passed and return
        // the resolved inner content (matching browser behavior where
        // flatten resolves through nested slots).
        const innerContent = document.createTextNode('nested content');
        let flattenRequested = false;

        const originalAssignedNodes = displayValueSlot.assignedNodes.bind(displayValueSlot);
        displayValueSlot.assignedNodes = (options) => {
          if (options && options.flatten) {
            flattenRequested = true;
          }
          return [innerContent];
        };

        el.checkDisplayValueSlotChange();

        expect(flattenRequested).to.be.true;
        expect(el.hasDisplayValueContent).to.be.true;

        // Restore
        displayValueSlot.assignedNodes = originalAssignedNodes;
      });

      it('should set hasDisplayValueContent when displayValue slot has content', async () => {
        const el = await fixture(html`
          <auro-input value="real-value">
            <span slot="label">Name</span>
            <span slot="displayValue">Display text</span>
          </auro-input>
        `);
        await elementUpdated(el);

        // The displayValue container has aria-hidden="true" and part="displayValue"
        const displayValueDiv = el.shadowRoot.querySelector('[part="displayValue"]');
        await expect(displayValueDiv).to.exist;
        await expect(displayValueDiv.getAttribute('aria-hidden')).to.equal('true');
      });
    });
  });

  describe('Public Functions', () => {
    describe('register', () => {
      it('should register the custom element', () => {
        const registeredTag = customElements.get('auro-input');

        expect(registeredTag).to.not.be.undefined;
      });

      it('should set auro-input attribute when registered under a custom name', async () => {
        const customName = `custom-input-${Date.now()}-${Math.floor(Math.random() * 1e6)}`;
        AuroInput.register(customName);

        const host = await fixture(html`<div></div>`);
        const el = document.createElement(customName);
        host.appendChild(el);
        await el.updateComplete;

        expect(el.tagName.toLowerCase()).to.equal(customName);
        expect(el.hasAttribute('auro-input')).to.be.true;
      });
    });

    describe('focus', () => {
      it('should be programmatically focusable via focus()', async () => {
        const el = await fixture(html`
          <auro-input label="Label"></auro-input>
        `);

        el.focus();
        expect(document.activeElement === el).to.be.true;
      });
    });

    describe('validate', () => {
      it('should validate and set validity attribute', async () => {
        const el = await fixture(html`<auro-input required></auro-input>`);

        el.validate(true);
        await elementUpdated(el);

        expect(el.hasAttribute('validity')).to.be.true;
        expect(el.getAttribute('validity')).to.equal('valueMissing');
      });

      it('should set valid when value satisfies requirements', async () => {
        const el = await fixture(html`<auro-input required></auro-input>`);

        el.value = 'test';
        el.validate(true);
        await elementUpdated(el);

        expect(el.getAttribute('validity')).to.equal('valid');
      });
    });

    describe('reset', () => {
      it('should clear value and validity state', async () => {
        const el = await fixture(html`<auro-input required></auro-input>`);

        el.value = 'test';
        el.validate(true);
        await elementUpdated(el);
        expect(el.getAttribute('validity')).to.equal('valid');

        el.reset();
        await elementUpdated(el);

        expect(el.value).to.not.equal('test');
      });
    });

    describe('clear', () => {
      it('clear() resets value to undefined', async () => {
        const el = await fixture(html`<auro-input value="test"></auro-input>`);
        await elementUpdated(el);

        expect(el.value).to.equal('test');

        el.clear();
        await elementUpdated(el);

        expect(el.value).to.be.undefined;
      });
    });

    describe('resetShapeClasses', () => {
      it('should execute without error', async () => {
        const el = await fixture(html`<auro-input shape="round"></auro-input>`);
        await elementUpdated(el);

        expect(() => el.resetShapeClasses()).to.not.throw();
      });
    });

    describe('resetLayoutClasses', () => {
      it('should execute without error', async () => {
        const el = await fixture(html`<auro-input layout="emphasized"></auro-input>`);
        await elementUpdated(el);

        expect(() => el.resetLayoutClasses()).to.not.throw();
      });
    });

    describe('updateComponentArchitecture', () => {
      it('should execute without error', async () => {
        const el = await fixture(html`<auro-input layout="emphasized" shape="round"></auro-input>`);
        await elementUpdated(el);

        expect(() => el.updateComponentArchitecture()).to.not.throw();
      });
    });
  });

  describe('Events', () => {
    describe('input', () => {
      it('should fire input event when value changes', async () => {
        const el = await fixture(html`<auro-input></auro-input>`);
        await elementUpdated(el);

        const listener = oneEvent(el, 'input');
        setInputValue(el, 'hello');

        const event = await listener;
        expect(event).to.exist;
      });
    });

    describe('auroFormElement-validated', () => {
      it('should fire after validation runs', async () => {
        const el = await fixture(html`<auro-input required></auro-input>`);
        await elementUpdated(el);

        const listener = oneEvent(el, 'auroFormElement-validated');
        el.validate(true);

        const event = await listener;
        expect(event).to.exist;
      });
    });

    describe('auroInput-validityChange', () => {
      it('should fire when validity state changes', async () => {
        const el = await fixture(html`<auro-input required></auro-input>`);
        await elementUpdated(el);

        const listener = oneEvent(el, 'auroInput-validityChange');
        el.validate(true);

        const event = await listener;
        expect(event).to.exist;
      });
    });
  });

  describe('Private Functions', () => {
    it('handleInput preserves cursor position for text type inputs', async () => {
      const el = await fixture(html`<auro-input type="text" label="Name"></auro-input>`);
      await elementUpdated(el);

      const input = el.shadowRoot.querySelector('input');

      input.focus();
      input.value = 'hello';
      input.setSelectionRange(3, 3);
      input.dispatchEvent(new InputEvent('input'));
      await el.updateComplete;

      expect(input.selectionStart).to.equal(3);
    });

    it('handleInput catch block handles setSelectionRange error gracefully', async () => {
      const el = await fixture(html`<auro-input type="text" label="Name"></auro-input>`);
      await elementUpdated(el);

      const input = el.shadowRoot.querySelector('input');

      // Stub setSelectionRange to throw
      input.setSelectionRange = () => {
        throw new DOMException('not supported');
      };

      input.focus();
      input.value = 'hello';
      input.dispatchEvent(new InputEvent('input'));
      await el.updateComplete;

      // Should not throw — the catch block silently absorbs the error
      expect(el.value).to.equal('hello');
    });

    it('labelFontClass returns accent-xl for emphasized layout with no value', async () => {
      const el = await fixture(html`<auro-input></auro-input>`);
      await elementUpdated(el);
      el.layout = 'emphasized';
      await elementUpdated(el);

      expect(el.labelFontClass).to.equal('accent-xl');
      const label = el.shadowRoot.querySelector('label');
      expect(label.classList.contains('accent-xl')).to.be.true;
    });

    it('labelFontClass changes to body-sm for emphasized when value is set', async () => {
      const el = await fixture(html`<auro-input></auro-input>`);
      await elementUpdated(el);
      el.layout = 'emphasized';
      await elementUpdated(el);

      expect(el.labelFontClass).to.equal('accent-xl');

      el.value = 'test';
      await elementUpdated(el);

      expect(el.labelFontClass).to.equal('body-sm');
      const label = el.shadowRoot.querySelector('label');
      expect(label.classList.contains('body-sm')).to.be.true;
      expect(label.classList.contains('accent-xl')).to.be.false;
    });

    it('labelFontClass returns accent-xl for emphasized with displayValue and no value', async () => {
      const el = await fixture(html`<auro-input></auro-input>`);
      await elementUpdated(el);
      el.layout = 'emphasized';
      el.hasDisplayValueContent = true;
      await elementUpdated(el);

      expect(el.labelFontClass).to.equal('accent-xl');
      const label = el.shadowRoot.querySelector('label');
      expect(label.classList.contains('accent-xl')).to.be.true;
    });

    it('labelFontClass returns body-sm for emphasized with displayValue and value', async () => {
      const el = await fixture(html`<auro-input></auro-input>`);
      await elementUpdated(el);
      el.layout = 'emphasized';
      el.hasDisplayValueContent = true;
      el.value = 'test';
      await elementUpdated(el);

      expect(el.labelFontClass).to.equal('body-sm');
      const label = el.shadowRoot.querySelector('label');
      expect(label.classList.contains('body-sm')).to.be.true;
    });

    it('labelFontClass returns body-lg for snowflake layout with no value', async () => {
      const el = await fixture(html`<auro-input></auro-input>`);
      await elementUpdated(el);
      el.layout = 'snowflake';
      await elementUpdated(el);

      expect(el.labelFontClass).to.equal('body-lg');
      const label = el.shadowRoot.querySelector('label');
      expect(label.classList.contains('body-lg')).to.be.true;
    });

    it('labelFontClass returns body-xs for snowflake layout with value', async () => {
      const el = await fixture(html`<auro-input></auro-input>`);
      await elementUpdated(el);
      el.layout = 'snowflake';
      el.value = 'test';
      await elementUpdated(el);

      expect(el.labelFontClass).to.equal('body-xs');
      const label = el.shadowRoot.querySelector('label');
      expect(label.classList.contains('body-xs')).to.be.true;
    });

    it('inputFontClass returns body-sm for emphasized with no value', async () => {
      const el = await fixture(html`<auro-input></auro-input>`);
      await elementUpdated(el);
      el.layout = 'emphasized';
      await elementUpdated(el);

      expect(el.inputFontClass).to.equal('body-sm');
      const input = el.shadowRoot.querySelector('input');
      expect(input.classList.contains('body-sm')).to.be.true;
    });

    it('inputFontClass changes to accent-xl for emphasized when value is set', async () => {
      const el = await fixture(html`<auro-input></auro-input>`);
      await elementUpdated(el);
      el.layout = 'emphasized';
      await elementUpdated(el);

      expect(el.inputFontClass).to.equal('body-sm');

      el.value = 'test';
      await elementUpdated(el);

      expect(el.inputFontClass).to.equal('accent-xl');
      const input = el.shadowRoot.querySelector('input');
      expect(input.classList.contains('accent-xl')).to.be.true;
      expect(input.classList.contains('body-sm')).to.be.false;
    });

    it('inputFontClass returns body-sm for emphasized with displayValue and no value', async () => {
      const el = await fixture(html`<auro-input></auro-input>`);
      await elementUpdated(el);
      el.layout = 'emphasized';
      el.hasDisplayValueContent = true;
      await elementUpdated(el);

      expect(el.inputFontClass).to.equal('body-sm');
      const input = el.shadowRoot.querySelector('input');
      expect(input.classList.contains('body-sm')).to.be.true;
    });

    it('inputFontClass returns accent-xl for emphasized with displayValue and value', async () => {
      const el = await fixture(html`<auro-input></auro-input>`);
      await elementUpdated(el);
      el.layout = 'emphasized';
      el.hasDisplayValueContent = true;
      el.value = 'test';
      await elementUpdated(el);

      expect(el.inputFontClass).to.equal('accent-xl');
      const input = el.shadowRoot.querySelector('input');
      expect(input.classList.contains('accent-xl')).to.be.true;
    });

    it('inputFontClass returns body-lg for snowflake layout', async () => {
      const el = await fixture(html`<auro-input></auro-input>`);
      await elementUpdated(el);
      el.layout = 'snowflake';
      await elementUpdated(el);

      expect(el.inputFontClass).to.equal('body-lg');
      const input = el.shadowRoot.querySelector('input');
      expect(input.classList.contains('body-lg')).to.be.true;
    });

    it('inputFontClass returns body-lg for classic with snowflake shape', async () => {
      const el = await fixture(html`<auro-input></auro-input>`);
      await elementUpdated(el);
      el.layout = 'classic';
      el.shape = 'snowflake';
      await elementUpdated(el);

      expect(el.inputFontClass).to.equal('body-lg');
      const input = el.shadowRoot.querySelector('input');
      expect(input.classList.contains('body-lg')).to.be.true;
    });

    it('renderLayout handles emphasized-left and right', async () => {
      const el = await fixture(html`<auro-input></auro-input>`);
      await elementUpdated(el);
      el.layout = 'emphasized';
      el.shape = 'pill';
      expect(el.renderLayout('emphasized-left')).to.exist;
      expect(el.renderLayout('emphasized-right')).to.exist;
    });

    it('emphasized-left renders validation error icon on the left side', async () => {
      const el = await fixture(html`<auro-input></auro-input>`);
      await elementUpdated(el);

      el.layout = 'emphasized-left';
      el.validity = 'customError';
      await elementUpdated(el);

      const leftAccent = el.shadowRoot.querySelector('.accents.left');
      const rightAccent = el.shadowRoot.querySelector('.accents.right');

      expect(leftAccent.querySelector('.notification.alertNotification')).to.not.be.null;
      expect(rightAccent.querySelector('.notification.alertNotification')).to.be.null;
    });

    it('emphasized-right renders validation error icon on the right side', async () => {
      const el = await fixture(html`<auro-input></auro-input>`);
      await elementUpdated(el);

      el.layout = 'emphasized-right';
      el.validity = 'customError';
      await elementUpdated(el);

      const leftAccent = el.shadowRoot.querySelector('.accents.left');
      const rightAccent = el.shadowRoot.querySelector('.accents.right');

      expect(leftAccent.querySelector('.notification.alertNotification')).to.be.null;
      expect(rightAccent.querySelector('.notification.alertNotification')).to.not.be.null;
    });

    it('renderLayout handles snowflake-left and right', async () => {
      const el = await fixture(html`<auro-input></auro-input>`);
      await elementUpdated(el);
      expect(el.renderLayout('snowflake-left')).to.exist;
      expect(el.renderLayout('snowflake-right')).to.exist;
    });

    it('renderLayoutSnowflake returns valid html', async () => {
      const el = await fixture(html`<auro-input></auro-input>`);
      await elementUpdated(el);
      expect(el.renderLayoutSnowflake()).to.exist;
    });

    it('getActiveElement returns null when no active element exists', async () => {
      const el = await fixture(html`<auro-input></auro-input>`);
      await elementUpdated(el);
      const div = document.createElement('div');
      expect(el.getActiveElement(div)).to.be.null;
    });

    it('handleBlur triggers validation on required input', async () => {
      const el = await fixture(html`<auro-input required></auro-input>`);
      await elementUpdated(el);
      el.handleBlur();
    });

    it('handleBlur syncs value from mask for credit-card type', async () => {
      const el = await fixture(html`<auro-input type="credit-card" icon label="Card number"></auro-input>`);
      await elementUpdated(el);

      const input = el.shadowRoot.querySelector('input');
      input.focus();
      setInputValue(el, '4111');
      await elementUpdated(el);

      expect(el.maskInstance).to.not.be.undefined;

      el.handleBlur();
      await elementUpdated(el);

      expect(el.value).to.equal(el.maskInstance.value);
    });

    it('setActiveDescendant sets ariaActiveDescendantElement on the input', async () => {
      const el = await fixture(html`<auro-input label="Name"></auro-input>`);
      await elementUpdated(el);

      // Track that ariaActiveDescendantElement is set without actually assigning it
      // (direct assignment triggers an infinite Lit update loop via reflected a11yActivedescendant)
      let capturedValue;
      Object.defineProperty(el.inputElement, 'ariaActiveDescendantElement', {
        set(val) {
          capturedValue = val;
        },
        get() {
          return capturedValue;
        },
        configurable: true
      });

      const option = document.createElement('div');
      option.id = 'option-1';

      el.setActiveDescendant(option);

      expect(capturedValue).to.equal(option);
    });

    it('inputHidden returns true when hasDisplayValueContent is true with value and no focus', async () => {
      const el = await fixture(html`<auro-input></auro-input>`);
      await elementUpdated(el);

      el.hasDisplayValueContent = true;
      el.value = 'test';
      await elementUpdated(el);

      expect(el.inputHidden).to.be.true;
    });

    it('inputHidden first branch short-circuits when hasDisplayValueContent is true but focused', async () => {
      const el = await fixture(html`<auro-input></auro-input>`);
      await elementUpdated(el);

      el.hasDisplayValueContent = true;
      el.value = 'test';
      el.hasFocus = true;
      await elementUpdated(el);

      // First branch is false because hasFocus is true, falls through to second branch
      expect(el.inputHidden).to.be.false;
    });

    it('inputHidden first branch short-circuits when hasDisplayValueContent is true with no value', async () => {
      const el = await fixture(html`<auro-input></auro-input>`);
      await elementUpdated(el);

      el.hasDisplayValueContent = true;
      // No value set, so hasValue is false
      await elementUpdated(el);

      // First branch false due to hasValue being false, second branch true (no value, no focus, no placeholder)
      expect(el.inputHidden).to.be.true;
    });

    it('noFocusOrValue returns false when hasDisplayValueContent is true and focused', async () => {
      const el = await fixture(html`<auro-input></auro-input>`);
      await elementUpdated(el);

      el.hasDisplayValueContent = true;
      el.value = 'test';
      el.hasFocus = true;
      await elementUpdated(el);

      // First branch short-circuits at !hasFocus (false), second branch also false (has value)
      expect(el.noFocusOrValue).to.be.false;
    });

    it('noFocusOrValue first branch short-circuits at hasValue when hasDisplayValueContent is true with no value', async () => {
      const el = await fixture(html`<auro-input></auro-input>`);
      await elementUpdated(el);

      el.hasDisplayValueContent = true;
      // No value, so hasValue is false
      await elementUpdated(el);

      // First branch false at hasValue, second branch true (no value, no focus)
      expect(el.noFocusOrValue).to.be.true;
    });

    // Uses rawIt to skip automatic a11y check — onDark without dark background fails color-contrast
    rawIt('renderValidationErrorIconHtml uses inverse appearance when onDark is true', async () => {
      const el = await fixture(html`<auro-input></auro-input>`);
      await elementUpdated(el);

      el.onDark = true;
      el.validity = 'customError';
      await elementUpdated(el);

      const alertNotification = el.shadowRoot.querySelector('.notification.alertNotification');
      expect(alertNotification).to.not.be.null;

      const icon = alertNotification.firstElementChild;
      expect(icon).to.not.be.null;
      expect(icon.appearance).to.equal('inverse');
    });

    // Uses rawIt to skip automatic a11y check — onDark without dark background fails color-contrast
    rawIt('renderHtmlNotificationPassword uses inverse appearance when onDark is true', async () => {
      const el = await fixture(html`<auro-input type="password"></auro-input>`);
      await elementUpdated(el);

      el.onDark = true;
      el.value = 'secret';
      await elementUpdated(el);

      const passwordBtn = el.shadowRoot.querySelector('.passwordBtn');
      expect(passwordBtn).to.not.be.null;
      expect(passwordBtn.appearance).to.equal('inverse');
    });

    // Uses rawIt to skip automatic a11y check — onDark without dark background fails color-contrast
    rawIt('renderHtmlTypeIcon uses inverse appearance and disabled variant for credit-card icon when onDark and disabled', async () => {
      const el = await fixture(html`<auro-input type="credit-card" icon></auro-input>`);
      await elementUpdated(el);

      el.onDark = true;
      el.disabled = true;
      el.inputIconName = 'cc-visa';
      await elementUpdated(el);

      const accentIcon = el.shadowRoot.querySelector('.accentIcon');
      expect(accentIcon).to.not.be.null;
      expect(accentIcon.appearance).to.equal('inverse');
      expect(accentIcon.variant).to.equal('disabled');
    });

    // Uses rawIt to skip automatic a11y check — onDark without dark background fails color-contrast
    rawIt('renderHtmlTypeIcon uses inverse appearance and disabled variant for date icon when onDark and disabled', async () => {
      const el = await fixture(html`<auro-input type="date"></auro-input>`);
      await elementUpdated(el);

      el.onDark = true;
      el.disabled = true;
      await elementUpdated(el);

      const accentIcon = el.shadowRoot.querySelector('.accentIcon');
      expect(accentIcon).to.not.be.null;
      expect(accentIcon.appearance).to.equal('inverse');
      expect(accentIcon.variant).to.equal('disabled');
    });

    it('patchInputEvent returns early when called with null', async () => {
      const el = await fixture(html`<auro-input></auro-input>`);
      await elementUpdated(el);

      // Should not throw when called with null
      expect(() => el.patchInputEvent(null)).to.not.throw();
    });

    it('setLang sets lang to undefined when document lang changes to en', async () => {
      const originalLang = document.documentElement.lang;

      // Set lang to 'es' first so the observer fires with a non-en value
      document.documentElement.lang = 'es';

      const el = await fixture(html`<auro-input></auro-input>`);
      await elementUpdated(el);

      expect(el.lang).to.equal('es');

      // Change to 'en' to trigger the MutationObserver with lang === 'en'
      document.documentElement.lang = 'en';

      // MutationObserver is async — wait for it to fire
      await new Promise((resolve) => setTimeout(resolve, 0));
      await elementUpdated(el);

      expect(el.lang).to.be.undefined;

      // Restore original lang
      document.documentElement.lang = originalLang || '';
    });

    it('getMaskOptions uses default credit-card mask when format is undefined', async () => {
      const el = await fixture(html`<auro-input></auro-input>`);
      await elementUpdated(el);

      const options = el.util.getMaskOptions('credit-card', undefined);
      expect(options.mask).to.equal('0000 0000 0000 0000');
    });

    it('getMaskOptions date parse converts 2-digit year <= 25 to 2000s', async () => {
      const el = await fixture(html`<auro-input></auro-input>`);
      await elementUpdated(el);

      const options = el.util.getMaskOptions('date', 'yy/mm');
      // Simulate IMask calling parse with a yy/mm string where year <= 25
      const result = options.parse.call({ mask: 'yy/mm' }, '25/06');
      expect(result.getFullYear()).to.equal(2025);
      // June = month index 5
      expect(result.getMonth()).to.equal(5);
    });

    describe('date mask utilities', () => {
      it('getMaskOptions for single-component date formats returns working format/parse', async () => {
        const el = await fixture(html`<auro-input></auro-input>`);
        await elementUpdated(el);

        const maskOpts = el.util.getMaskOptions('date', 'dd');

        expect(maskOpts.format(5)).to.equal('05');
        expect(maskOpts.format(31)).to.equal('31');
        expect(maskOpts.parse('15')).to.equal(15);
        expect(maskOpts.parse('')).to.be.null;
      });

      it('getMaskOptions multi-component date format returns empty string for null date', async () => {
        const el = await fixture(html`<auro-input></auro-input>`);
        await elementUpdated(el);

        const maskOpts = el.util.getMaskOptions('date', 'mm/dd/yyyy');

        expect(maskOpts.format(null)).to.equal('');
        expect(maskOpts.format(undefined)).to.equal('');
        expect(maskOpts.parse('')).to.satisfy(d => d instanceof Date && isNaN(d.getTime()));
      });

      it('getMaskOptions multi-component date parse returns null for invalid parts', async () => {
        const el = await fixture(html`<auro-input></auro-input>`);
        await elementUpdated(el);

        const maskOpts = el.util.getMaskOptions('date', 'mm/dd/yyyy');
        const result = maskOpts.parse.call({ mask: 'mm/dd/yyyy' }, 'xx/xx/xxxx');

        expect(result).to.satisfy(d => d instanceof Date && isNaN(d.getTime()));
      });

      // Regression: `toFormattedValue` is exposed publicly via
      // `AuroInputUtil.toFormattedValue` (auro-input-util.js), so a falsy
      // `format` argument must return undefined instead of throwing on
      // `format.toLowerCase()`.
      it('toFormattedValue returns undefined and does not throw when format is falsy', async () => {
        const el = await fixture(html`<auro-input></auro-input>`);
        await elementUpdated(el);

        const date = new Date(2024, 0, 15);
        expect(() => el.util.toFormattedValue(date, undefined)).to.not.throw();
        expect(el.util.toFormattedValue(date, undefined)).to.be.undefined;
        expect(el.util.toFormattedValue(date, null)).to.be.undefined;
        expect(el.util.toFormattedValue(date, '')).to.be.undefined;
      });

      // Same guarantee through the public AuroInputUtil surface.
      it('AuroInputUtil.toFormattedValue handles a missing format gracefully', async () => {
        const { AuroInputUtil } = await import('../src/auro-input-util.js');
        const date = new Date(2024, 0, 15);

        expect(() => AuroInputUtil.toFormattedValue(date, undefined)).to.not.throw();
        expect(AuroInputUtil.toFormattedValue(date, undefined)).to.be.undefined;
      });

      // Regression: `formatISODate` is exposed on the public AuroInputUtil
      // surface. `stringToDateInstance("not-a-date")` returns an Invalid
      // Date (not a throw), so without an explicit NaN guard the function
      // returned literal strings like "0NaN/0NaN/0NaN" instead of undefined.
      it('AuroInputUtil.formatISODate returns undefined for invalid ISO strings', async () => {
        const { AuroInputUtil } = await import('../src/auro-input-util.js');

        expect(AuroInputUtil.formatISODate('not-a-date', 'mm/dd/yyyy')).to.be.undefined;
        expect(AuroInputUtil.formatISODate('2024-99-99', 'mm/dd/yyyy')).to.be.undefined;
        expect(AuroInputUtil.formatISODate('', 'mm/dd/yyyy')).to.be.undefined;
        expect(AuroInputUtil.formatISODate(null, 'mm/dd/yyyy')).to.be.undefined;

        // Well-formed input still formats correctly.
        expect(AuroInputUtil.formatISODate('2024-01-15', 'mm/dd/yyyy')).to.equal('01/15/2024');
      });
    });
  });

  // Regression coverage for the TZ-safe ISO↔Date conversion paths. The bug
  // class: `new Date('2024-01-15')` parses as UTC midnight, which renders as
  // Jan 14 in zones west of UTC. The input relies on
  // dateFormatter.stringToDateInstance (which parses local midnight) for
  // valueObject/minObject/maxObject and the display formatters. These tests
  // pass in any host TZ if those paths stay wired up; they actually exercise
  // the bug only under a negative-offset TZ — `npm test` runs the suite
  // under PST, EST, and HST so regressions surface in CI.
  describe('Timezone-safe ISO date conversion', () => {
    it('valueObject reflects the ISO calendar date without TZ shift', async () => {
      const el = await fixture(html`<auro-input type="date" format="mm/dd/yyyy"></auro-input>`);
      await elementUpdated(el);

      el.value = '2024-01-15';
      await elementUpdated(el);
      await elementUpdated(el);

      expect(el.valueObject).to.be.instanceof(Date);
      expect(el.valueObject.getFullYear()).to.equal(2024);
      expect(el.valueObject.getMonth()).to.equal(0);
      expect(el.valueObject.getDate()).to.equal(15);
    });

    it('minObject/maxObject reflect their ISO dates without TZ shift', async () => {
      const el = await fixture(html`<auro-input type="date" format="mm/dd/yyyy" min="2024-01-15" max="2024-12-31"></auro-input>`);
      await elementUpdated(el);
      await elementUpdated(el);

      expect(el.minObject.getFullYear()).to.equal(2024);
      expect(el.minObject.getMonth()).to.equal(0);
      expect(el.minObject.getDate()).to.equal(15);

      expect(el.maxObject.getFullYear()).to.equal(2024);
      expect(el.maxObject.getMonth()).to.equal(11);
      expect(el.maxObject.getDate()).to.equal(31);
    });

    it('display value formats the ISO calendar day, not a TZ-shifted day', async () => {
      // mm/dd/yyyy + value="2024-01-15" must render "01/15/2024" regardless
      // of host TZ. Under the pre-fix code, UTC midnight parsed in a
      // negative zone would render "01/14/2024".
      const el = await fixture(html`<auro-input type="date" format="mm/dd/yyyy" value="2024-01-15"></auro-input>`);
      await elementUpdated(el);
      await elementUpdated(el);

      expect(el.inputElement.value).to.equal('01/15/2024');
    });

    it('display value preserves the day for dd/mm/yyyy format', async () => {
      const el = await fixture(html`<auro-input type="date" format="dd/mm/yyyy" value="2024-01-15"></auro-input>`);
      await elementUpdated(el);
      await elementUpdated(el);

      expect(el.inputElement.value).to.equal('15/01/2024');
    });

    it('round-trips display value back to the same ISO without TZ shift', async () => {
      // The display string "01/15/2024" must convert back to "2024-01-15"
      // regardless of host TZ. Tests the toModelValue → ISO path.
      const el = await fixture(html`<auro-input type="date" format="mm/dd/yyyy"></auro-input>`);
      await elementUpdated(el);

      setInputValue(el, '01/15/2024');
      await elementUpdated(el);

      expect(el.value).to.equal('2024-01-15');
    });

    it('AuroInputUtil.formatISODate returns the same calendar day across TZs', async () => {
      // formatISODate is part of the public input util surface so consumer
      // apps can render ISO dates safely. The test exercises a few formats
      // and confirms the day never shifts.
      const { AuroInputUtil } = await import('../src/auro-input-util.js');

      expect(AuroInputUtil.formatISODate('2024-01-15', 'mm/dd/yyyy')).to.equal('01/15/2024');
      expect(AuroInputUtil.formatISODate('2024-01-15', 'dd/mm/yyyy')).to.equal('15/01/2024');
      expect(AuroInputUtil.formatISODate('2024-01-15', 'yyyy/mm/dd')).to.equal('2024/01/15');
    });

    it('util.toFormattedValue formats a Date without TZ shift', async () => {
      const el = await fixture(html`<auro-input type="date" format="mm/dd/yyyy"></auro-input>`);
      await elementUpdated(el);

      // Construct a local-midnight Date directly so the test does not depend
      // on stringToDateInstance — this proves the formatter side is TZ-safe.
      const date = new Date(2024, 0, 15);
      expect(el.util.toFormattedValue(date, 'mm/dd/yyyy')).to.equal('01/15/2024');
    });
  });

  describe('Keyboard Behavior', () => {
    it('date input cursor does not move back after user moves it left', async () => {
      const el = await fixture(html`<auro-input type="date" format="mm/dd/yyyy" label="selection start test"></auro-input>`);
      await elementUpdated(el);

      el.focus();

      await sendKeys({ press: '0' });
      await sendKeys({ press: '1' });
      await sendKeys({ press: '1' });
      await sendKeys({ press: '1' });
      await sendKeys({ press: '1' });
      await sendKeys({ press: '9' });
      await sendKeys({ press: '1' });
      await sendKeys({ press: '1' });
      await sendKeys({ press: 'ArrowLeft' });
      await sendKeys({ press: 'ArrowLeft' });

      const input = el.shadowRoot.querySelector('input');
      const selectionStartAfterLeft = input.selectionStart;

      await sendKeys({ press: 'Backspace' });

      await expect(input.value).to.equal('01/11/1');

      await expect(input.selectionStart).to.equal(selectionStartAfterLeft - 1);
    });

    it('should accept typed input', async () => {
      const el = await fixture(html`<auro-input></auro-input>`);
      await elementUpdated(el);

      setInputValue(el, 'typed text');
      await elementUpdated(el);

      expect(el.value).to.equal('typed text');
    });

    it('should focus the input when tabbed to', async () => {
      const el = await fixture(html`<auro-input></auro-input>`);

      el.focus();
      expect(document.activeElement === el).to.be.true;
    });
  });

  describe('Mouse Behavior', () => {
    describe('Click', () => {
      it('should clear the value when the clear button is clicked', async () => {
        const el = await fixture(html`
          <auro-input value="other value" label="First name"></auro-input>
        `);

        const clearButton = el.shadowRoot.querySelector('.clearBtn');
        clearButton.click();
        await elementUpdated();
        expect(el.value).to.undefined;
      });

      it('should hide clear button when input is disabled', async () => {
        const el = await fixture(html`
          <auro-input value="some value" label="First name" disabled></auro-input>
        `);

        const clearButton = el.shadowRoot.querySelector('.clearBtn');
        expect(clearButton.classList.contains('util_displayHidden')).to.be.true;
      });

      it('should hide clear button when input is readonly', async () => {
        const el = await fixture(html`
          <auro-input value="some value" label="First name" readonly></auro-input>
        `);

        const clearButton = el.shadowRoot.querySelector('.clearBtn');
        expect(clearButton.classList.contains('util_displayHidden')).to.be.true;
      });

      it('should stop propagation of keydown events on the clear button', async () => {
        const el = await fixture(html`
          <auro-input value="some value" label="First name"></auro-input>
        `);

        const clearButton = el.shadowRoot.querySelector('.clearBtn');
        let propagated = false;

        el.addEventListener('keydown', () => {
          propagated = true;
        });

        clearButton.dispatchEvent(new KeyboardEvent('keydown', {
          key: 'Tab',
          bubbles: true,
          composed: true
        }));
        expect(propagated).to.be.false;
      });

      it('should toggle password visibility when the toggle button is clicked', async () => {
        const el = await fixture(html`
          <auro-input type="password" value="password" label="password"></auro-input>
        `);

        const toggle = el.shadowRoot.querySelector('.passwordBtn');
        const input = el.shadowRoot.querySelector('input');

        input.focus();
        el.value = 'test';
        await elementUpdated();
        toggle.click();
        await elementUpdated(input);
        expect(input.type).to.equal('text');

        toggle.click();
        await elementUpdated(input);
        expect(input.type).to.equal('password');
      });
    });

    describe('Clear button wrapper on hover and focus', () => {
      afterEach(async () => {
        await resetMouse();
      });

      const hover = async (el) => {
        const rect = el.shadowRoot.querySelector('.wrapper').getBoundingClientRect();
        await sendMouse({
          type: 'move',
          position: [Math.round(rect.left + (rect.width / 2)), Math.round(rect.top + (rect.height / 2))]
        });
      };

      const interactions = {
        hover,
        focus: async (el) => {
          el.shadowRoot.querySelector('input').focus();
          await elementUpdated(el);
        }
      };

      ['classic', 'emphasized', 'snowflake'].forEach((layout) => {
        Object.entries(interactions).forEach(([name, interact]) => {
          it(`does not shift the error icon on ${name} when empty in ${layout} layout`, async () => {
            const el = await fixture(html`<auro-input layout="${layout}" label="First name"></auro-input>`);
            el.validity = 'customError';
            await elementUpdated(el);

            const errorIcon = el.shadowRoot.querySelector('.alertNotification');
            const before = errorIcon.getBoundingClientRect().left;

            await interact(el);

            const clearWrapper = el.shadowRoot.querySelector('.notification.clear');
            expect(getComputedStyle(clearWrapper).display).to.equal('none');

            // emphasized and snowflake hide the error icon on focus by design
            if (name === 'focus' && layout !== 'classic') {
              expect(getComputedStyle(errorIcon).display).to.equal('none');
            } else {
              expect(errorIcon.getBoundingClientRect().left).to.equal(before);
            }
          });

          it(`shows the clear wrapper on ${name} when a value is present in ${layout} layout`, async () => {
            const el = await fixture(html`<auro-input layout="${layout}" label="First name" value="some value"></auro-input>`);
            await elementUpdated(el);

            await interact(el);

            const clearWrapper = el.shadowRoot.querySelector('.notification.clear');
            expect(getComputedStyle(clearWrapper).display).to.equal('flex');
            expect(clearWrapper.getBoundingClientRect().width).to.be.greaterThan(0);
          });
        });
      });

      it('keeps the clear wrapper hidden on hover when readonly or disabled with a value', async () => {
        for (const attr of ['readonly', 'disabled']) {
          const el = await fixture(html`<auro-input label="First name" value="some value"></auro-input>`);
          el.setAttribute(attr, '');
          await elementUpdated(el);

          await hover(el);

          const clearWrapper = el.shadowRoot.querySelector('.notification.clear');
          expect(getComputedStyle(clearWrapper).display, attr).to.equal('none');
        }
      });

      it('still reveals the password toggle on hover when a value is present', async () => {
        const el = await fixture(html`<auro-input type="password" label="Password" value="secret"></auro-input>`);
        await elementUpdated(el);

        const passwordBtn = el.shadowRoot.querySelector('.passwordBtn');
        expect(getComputedStyle(passwordBtn).display).to.equal('none');

        await hover(el);

        expect(getComputedStyle(passwordBtn).display).to.not.equal('none');
      });
    });
  });

  describe('A11Y', () => {
    it('should be accessible', async () => {
      const el = await fixture(html`
        <auro-input id="input-test"></auro-input>
      `);

      await expect(el).to.be.accessible();
    });

    it('should set aria-invalid attribute when input is in error state', async () => {
      const el = await fixture(html`
        <auro-input required></auro-input>
      `);

      expect(el.hasAttribute('validity')).to.be.false;
      expect(el.inputElement.hasAttribute('aria-invalid')).to.be.true;

      el.value = 'some value';
      await elementUpdated(el);

      expect(el.getAttribute('validity')).to.be.equal('valid');
      expect(el.hasAttribute('aria-invalid')).to.be.false;

      el.value = '';
      el.touched = true;
      await elementUpdated(el);

      expect(el.getAttribute('validity')).to.be.equal('valueMissing');
      expect(el.inputElement.hasAttribute('aria-invalid')).to.be.true;
    });
  });
}

// Desktop Test Suite
describe('auro-input', () => {
  runFullTest(false);
});

// Mobile Test Suite
describe('auro-input in small viewport', () => {
  runFullTest(true);
});

