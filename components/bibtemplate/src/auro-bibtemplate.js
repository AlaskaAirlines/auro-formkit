// Copyright (c) 2025 Alaska Airlines. All right reserved. Licensed under the Apache-2.0 license
// See LICENSE in the project root for license information.

// ---------------------------------------------------------------------


/* eslint-disable lit/no-invalid-html, lit/binding-positions */

import { LitElement } from "lit";
import { html } from "lit/static-html.js";

import colorCss from "./styles/color-css.js";
import styleCss from "./styles/style-css.js";
import tokenCss from "./styles/tokens-css.js";

import AuroLibraryRuntimeUtils from '@aurodesignsystem/auro-library/scripts/utils/runtimeUtils.mjs';
import { AuroDependencyVersioning } from '@aurodesignsystem/auro-library/scripts/runtime/dependencyTagVersioning.mjs';

import { AuroButton } from "@aurodesignsystem/auro-button/class";
import buttonVersion from './buttonVersion.js';

import { AuroIcon } from '@aurodesignsystem/auro-icon/class';
import iconVersion from './iconVersion.js';

import { AuroHeader } from '@aurodesignsystem/auro-header/class';
import headerVersion from './headerVersion.js';

/**
 * Lays out the content of a dropdown bib, adding a headline, close button, and footer when the bib is shown fullscreen on small screens. Auro form elements such as `auro-select`, `auro-combobox`, `auro-datepicker`, and `auro-counter-group` use it inside their bibs.
 *
 * **Key capabilities**
 * - **Fullscreen layout**: `isFullscreen` adds a header row with the `header` slot and a close button, the `subheader` region, and the footer.
 * - **Large headline**: `large` shows the fullscreen headline in the larger display heading style.
 * - **Footer outside fullscreen**: `showFooter` shows the `footer` slot when the bib isn't fullscreen.
 * - **Close button**: In the fullscreen layout, clicking the close button fires `close-click`, and the `ariaLabel.close` slot sets its accessible name.
 *
 * **Example**
 * ```html
 * <auro-bibtemplate isfullscreen>
 *   <span slot="header">Choose a departure city</span>
 *   <span slot="ariaLabel.close">Close city list</span>
 *   <p>Bib content</p>
 * </auro-bibtemplate>
 * ```
 * @summary A layout for dropdown bib content that adds a headline, close button, and footer when the bib is fullscreen.
 * @customElement auro-bibtemplate
 * @internal
 *
 * @slot default - Main content of the bib, such as a menu or calendar. {@requiredWhen always} {@category ui}
 * @slot header - Headline text shown at the top of the fullscreen layout, next to the close button. {@relevantWhen isFullscreen} {@requiredWhen isFullscreen} {@category ui}
 * @slot subheader - Content shown below the headline in the fullscreen layout. {@relevantWhen isFullscreen} {@category ui}
 * @slot footer - Content shown at the bottom of the bib. Appears only when `isFullscreen` or `showFooter` is set. {@category ui}
 * @slot ariaLabel.close - Text screen readers announce for the close button in the fullscreen layout, for example "Close city list". Defaults to "Close". {@relevantWhen isFullscreen} {@category a11y}
 * @csspart bibtemplate - The outermost container `<div>`, which wraps the header, body, and footer.
 * @event close-click - Notifies when the close button is clicked.
 * @event auro-bibtemplate-connected - Notifies once, after the bibtemplate first renders, passing a reference to the element in `detail.element`.
 */
export class AuroBibtemplate extends LitElement {

  constructor() {
    super();

    this.large = false;

    AuroLibraryRuntimeUtils.prototype.handleComponentTagRename(this, 'auro-bibtemplate');

    const versioning = new AuroDependencyVersioning();

    /**
     * @private
     */
    this.iconTag = versioning.generateTag('auro-formkit-bibtemplate-icon', iconVersion, AuroIcon);

    /**
     * @private
     */
    this.headerTag = versioning.generateTag('auro-formkit-bibtemplate-header', headerVersion, AuroHeader);

    /**
     * @private
     */
    this.buttonTag = versioning.generateTag('auro-formkit-bibtemplate-button', buttonVersion, AuroButton);
  }

  static get styles() {
    return [
      colorCss,
      styleCss,
      tokenCss
    ];
  }

  // function to define props used within the scope of this component
  static get properties() {
    return {

      /**
       * Shows the fullscreen layout, with a header row that holds the `header` slot and a close button, plus the `subheader` and `footer` regions. The dropdown bib turns this on while the bib is shown fullscreen.
       * @category ui
       */
      isFullscreen: {
        type: Boolean,
        attribute: 'isfullscreen',
        reflect: true
      },

      /**
       * Shows the fullscreen headline in the larger display heading style. Applies only when `isFullscreen` is set.
       * @relevantWhen isFullscreen
       * @category ui
       */
      large: {
        type: Boolean,
        reflect: true
      },

      /**
       * Shows the `footer` slot even when the bib isn't fullscreen. The fullscreen layout always shows it.
       * @relevantWhen !isFullscreen
       * @category ui
       */
      showFooter: {
        type: Boolean,
        attribute: 'showfooter',
        reflect: true
      }
    };
  }

  // function to define props used within the scope of this component
  /**
   * Registers the element with the browser under a tag name.
   * @param {string} [name="auro-bibtemplate"] - The tag name to register the element under.
   *
   * @example
   * AuroBibtemplate.register("custom-bibtemplate") // registers as <custom-bibtemplate>
   *
   */
  static register(name = "auro-bibtemplate") {
    AuroLibraryRuntimeUtils.prototype.registerComponent(name, AuroBibtemplate);
  }

  /**
   * Called when a `touchmove` event reaches the element. Stops the page behind the bib from scrolling when the touch is on the bibtemplate's own layout, such as its padding, instead of on slotted content.
   * @param {Event} event - The `touchmove` event.
   * @returns {void}
   */
  preventBodyScroll(event) {
    if (event.target === this) {
      event.preventDefault();
    }
  }

  connectedCallback() {
    super.connectedCallback();

    this.preventBodyScroll = this.preventBodyScroll.bind(this);
    this.addEventListener('touchmove', this.preventBodyScroll, { passive: false });
  }

  disconnectedCallback() {
    super.disconnectedCallback();

    this.removeEventListener('touchmove', this.preventBodyScroll, { passive: false });
  }

  /**
   * Moves keyboard focus to the close button. Parent components such as `auro-select` call it when the fullscreen layout opens, so focus starts on the close button. Does nothing when `isFullscreen` isn't set.
   * @returns {void}
   */
  focusCloseButton() {
    const closeBtn = this.shadowRoot.querySelector('#closeButton');
    if (closeBtn) {
      closeBtn.focus();
    }
  }

  /**
   * Called when the close button is clicked, and fires `close-click`.
   * @returns {void}
   */
  onCloseButtonClick() {
    this.dispatchEvent(new Event("close-click", { bubbles: true,
      composed: true }));
  }

  /**
   * Exports the `bibtemplate` part as `dropdownBibTemplate`, so a parent component's styles can reach it.
   * @returns {void}
   */
  exposeCssParts() {
    this.setAttribute('exportparts', 'bibtemplate:dropdownBibTemplate');
  }

  firstUpdated(changedProperties) {
    super.firstUpdated(changedProperties);

    this.dispatchEvent(new CustomEvent("auro-bibtemplate-connected", {
      bubbles: true,
      composed: true,
      detail: {
        element: this
      }
    }));
  }

  // function that renders the HTML and CSS into  the scope of the component
  render() {
    return html`
      <div id="bibTemplate" part="bibtemplate">
      ${this.isFullscreen ? html`
        <div id="headerContainer">
          <div class="titleRow">
            <${this.headerTag} class="header" display="${this.large ? 'display' : '600'}" level="3" size="none" id="header" no-margin-block>
              <slot name="header"></slot>
            </${this.headerTag}>
            <${this.buttonTag} id="closeButton" variant="ghost" shape="circle" size="sm" @click="${this.onCloseButtonClick}">
              <span><slot name="ariaLabel.close">Close</slot></span>
              <${this.iconTag} aria-hidden="true" category="interface" name="x-lg"></${this.iconTag}>
            </${this.buttonTag}>
          </div>
          <span class="subheader">
            <slot name="subheader"></slot>
          </span>
        </div>` : null}

        <div id="bodyContainer">
          <slot></slot>
        </div>

      ${this.isFullscreen || this.showFooter ? html`
        <div id="footerContainer">
          <slot name="footer"></slot>
        </div>` : null}
      </div>
      `;
  }
}
