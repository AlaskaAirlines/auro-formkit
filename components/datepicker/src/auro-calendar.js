import { html } from "lit/static-html.js";

import styleCss from './styles/style-auro-calendar-css.js';
import colorCss from './styles/color-calendar-css.js';
import tokensCss from './styles/tokens-css.js';

import './auro-calendar-month.js';
import { RangeDatepicker } from './vendor/wc-range-datepicker/range-datepicker.js';
import chevronLeft from '@alaskaairux/icons/dist/icons/interface/chevron-left.mjs';
import chevronRight from '@alaskaairux/icons/dist/icons/interface/chevron-right.mjs';

import { AuroDependencyVersioning } from '@aurodesignsystem/auro-library/scripts/runtime/dependencyTagVersioning.mjs';

import { dateFormatter } from '@aurodesignsystem/auro-library/scripts/runtime/dateUtilities/dateFormatter.mjs';
import { AuroDatepickerUtilities } from './utilities.js';
import { buildBlackoutSet } from './blackoutUtils.js';
import { CalendarUtilities } from './utilitiesCalendar.js';
import { UtilitiesCalendarRender } from './utilitiesCalendarRender.js';

import { AuroBibtemplate } from '@aurodesignsystem/auro-bibtemplate';
import formkitVersion from '@aurodesignsystem/version';

import { AuroButton } from "@aurodesignsystem/auro-button/class";
import buttonVersion from './buttonVersion.js';

/* eslint-disable no-magic-numbers, complexity, line-comment-position, no-undef-init, max-lines, line-comment-position, no-underscore-dangle, lit/binding-positions, lit/no-invalid-html, no-inline-comments */


// See https://git.io/JJ6SJ for "How to document your components using JSDoc"
/**
 * The calendar inside the datepicker's dropdown, which shows one or more months and handles date selection, range previews, and keyboard navigation.
 * @event auroCalendar-dateSelected - Notifies that someone selected a date in the calendar.
 * @event auroCalendar-centralDateChanged - Notifies that the month shown has changed. Doesn't bubble; `event.detail.date` is the new `centralDate`.
 * @event auroCalendar-dismissRequest - Notifies that someone selected the close or Done button, so the datepicker closes the dropdown.
 * @event narrow-changedProperties - Notifies once, after the calendar first renders, with `event.detail.value` set to `false`. The calendar doesn't currently track whether the screen is narrow, so the event doesn't fire again.
 * @internal
 */
export class AuroCalendar extends RangeDatepicker {
  constructor() {
    super();

    /**
     * @private
     */
    this.util = new AuroDatepickerUtilities();

    /**
     * @private
     */
    this.utilCal = new CalendarUtilities();

    /**
     * @private
     */
    this.utilCalRender = new UtilitiesCalendarRender();

    /** @internal */
    this.calendarStartDate = undefined;

    /** @internal */
    this.calendarEndDate = undefined;
    this.centralDate = undefined;

    /** @internal */
    this.showPrevMonthBtn = true;

    /** @internal */
    this.showNextMonthBtn = true;

    this.visible = false;
    this.largeFullscreenHeadline = false;
    this.isFullscreen = false;

    /**
     * The date of the currently active cell (Unix timestamp).
     * Only one cell across the entire calendar is active at a time; keyboard focus stays on the grid.
     * @private
     */
    this.activeCellDate = null;

    /**
     * Cached reference to the active cell host. Set by setActiveCell and
     * refreshed by scrollToActiveCell when its cache check misses (stale
     * or missing). Lets scrollToActiveCell skip a full cell scan on each
     * arrow key.
     * @private
     */
    this._activeCell = null;

    /**
     * Whether the #calendarGrid wrapper currently has focus.
     * Determines whether the visualFocus ring should be shown.
     * @private
     */
    this._gridHasFocus = false;

    /**
     * @private
     */
    this.firstMonthRenderable = undefined;

    /**
     * @private
     */
    this.calendarRangeMonths = null;

    // Initialize the backing field directly so the constructor's default
    // empty array doesn't trigger the deprecation warning. Assignments from
    // consumers still route through the setter below.
    /**
     * Deprecated: Use `blackoutDates` on `auro-datepicker` instead.
     * Holds the dates set with the deprecated `disabledDays`, as Unix timestamps in seconds. The calendar still honors them, and the first non-empty value logs a one-time console message.
     * @deprecated Use `blackoutDates` on `auro-datepicker` instead.
     * @private
     * @type {number[]}
     */
    this._disabledDays = [];

    /**
     * @private
     * @type {number | `${number}` | undefined}
     */
    this.numCalendars = undefined;

    /**
     * Captured light-DOM slot nodes, keyed by slot name, forwarded into the bib.
     * @private
     * @type {Record<string, Node[]>}
     */
    this.slots = {};

    const versioning = new AuroDependencyVersioning();

    /**
     * @private
     */
    this.bibtemplateTag = versioning.generateTag('auro-formkit-datepicker-bibtemplate', formkitVersion, AuroBibtemplate);

    /**
     * @private
     */
    this.buttonTag = versioning.generateTag('auro-formkit-datepicker-button', buttonVersion, AuroButton);

    this.dropdown = undefined;

    /**
     * Unique instance ID for the live region element.
     * @private
     */
    this._calendarInstanceId = Date.now().toString(36);
  }

  // The getter/setter pair exists so the one-time deprecation warning fires
  // as soon as a consumer assigns a non-empty array (empty assignments are
  // ignored, because an empty array matches the constructor default), rather
  // than only when `_getBlackoutSet()` happens to rebuild.
  /**
   * Deprecated: Use `blackoutDates` on `auro-datepicker` instead.
   * Gets the dates people can't select, as Unix timestamps in seconds. Setting a non-empty array logs a one-time console message.
   * @deprecated Use `blackoutDates` on `auro-datepicker` instead.
   * @returns {Array} The current `disabledDays` array.
   */
  get disabledDays() {
    return this._disabledDays;
  }

  /**
   * @param {Array} value - The `disabledDays` array to set.
   */
  set disabledDays(value) {
    const oldValue = this._disabledDays;
    // Coerce non-arrays to `[]`. Consumers occasionally pass `null`
    // (Lit's Array attribute converter returns null for a missing/empty
    // attribute) or misuse the API; downstream code in
    // `auro-calendar-cell.isEnabled` calls `.findIndex()` on this value
    // without an Array.isArray guard, so a truthy non-array would throw
    // at render.
    const coerced = Array.isArray(value) ? value : [];
    if (coerced.length > 0) {
      this._warnDisabledDaysDeprecated();
    }
    this._disabledDays = coerced;
    // `disabledDays` is a Lit `@property({ type: Array })` on the
    // RangeDatepicker base class; Lit's generated setter (which we've
    // overridden here to insert the warning) is what normally invalidates
    // the reactive cycle. Re-invoke requestUpdate manually so consumer
    // assignments still re-render the calendar.
    this.requestUpdate('disabledDays', oldValue);
  }

  static get styles() {
    return [
      styleCss,
      colorCss,
      tokensCss
    ];
  }

  static get properties() {
    return {

      /**
       * Doesn't currently do anything. The calendar takes its last month from `calendarEndDate` or `maxDate` on `auro-datepicker` instead.
       */
      calendarEndMonth: {
        type: String,
        attribute: 'calendarendmonth',
        reflect: true
      },

      /**
       * Doesn't currently do anything. The calendar takes its first month from `calendarStartDate` or `minDate` on `auro-datepicker` instead.
       */
      calendarStartMonth: {
        type: String,
        attribute: 'calendarstartmonth',
        reflect: true
      },

      /**
       * Sets the date whose month the calendar shows, as an ISO date string such as `2025-04-01`. The fullscreen calendar instead starts at `calendarStartDate` on `auro-datepicker`, or else at `minDate` or the current month.
       */
      centralDate: {
        type: String,
        attribute: 'centraldate',
        reflect: true
      },

      /**
       * Sets the chosen date, or the start date of a range, as a Unix timestamp in seconds.
       */
      dateFrom: {
        type: String,
        attribute: 'datefrom'
      },

      /**
       * Sets the end date of a range, as a Unix timestamp in seconds.
       */
      dateTo: {
        type: String,
        attribute: 'dateto'
      },

      /**
       * Dropdown element that contains the calendar.
       * @private
       * @type {HTMLElement}
       */
      dropdown: {
        type: Object
      },

      /**
       * Shows the calendar in its fullscreen layout. The calendar sets it from the dropdown each time it renders its months.
       */
      isFullscreen: {
        type: Boolean,
        attribute: 'isfullscreen',
        reflect: true
      },

      /**
       * Shows the fullscreen calendar's headline in a larger heading style.
       */
      largeFullscreenHeadline: {
        type: Boolean,
        attribute: 'largefullscreenheadline',
        reflect: true
      },

      /**
       * Sets the latest date people can choose, as an ISO date string such as `2025-12-31`. Later dates are turned off.
       */
      maxDate: {
        type: String,
        attribute: 'maxdate',
        reflect: true
      },

      /**
       * Sets the earliest date people can choose, as an ISO date string such as `2025-01-01`. Earlier dates are turned off.
       */
      minDate: {
        type: String,
        attribute: 'mindate',
        reflect: true
      },

      /**
       * Sets the window width, in pixels, below which `scrollMonthIntoView()` scrolls to a month. The datepicker doesn't currently set it.
       * @type {number | `${number}`}
       * @private
       */
      mobileBreakpoint: {
        type: Number,
        attribute: 'mobilebreakpoint',
        reflect: false
      },

      /**
       * Shows the month before the year in the calendar header.
       * Passed to AuroCalendarMonth via utilitiesCalendarRender.
       * @private
       */
      monthFirst: {
        type: Boolean,
        attribute: 'monthfirst'
      },

      /**
       * Number of calendars to render.
       * @type {number | `${number}`}
       * @private
       */
      numCalendars: {
        type: Number,
        attribute: 'numcalendars'
      },

      /**
       * Renders the calendar's months. The datepicker sets it while the dropdown is open.
       */
      visible: {
        type: Boolean,
        reflect: false
      },

      /**
       * Sets the language and region for the calendar's month and weekday names and its screen reader announcements, such as `en-US` (a BCP 47 language tag). It's named `localeCode` because the base class already uses `locale`.
       */
      localeCode: {
        type: String,
        attribute: 'localecode'
      },

      /**
       * Sets the 12 month names shown in the calendar, from January to December, such as translated names. When not set, the names come from `localeCode`.
       * @type {string[]}
       */
      monthNames: {
        type: Array,
        attribute: 'monthnames'
      }
    };
  }

  // ─── Read-only *Object properties ─────────────────────────────────────────

  /**
   * Gets `centralDate` as a `Date` object, or `undefined` when it isn't a valid date.
   * @returns {Date|undefined} The central date, or undefined.
   */
  get centralDateObject() {
    return this.centralDate && dateFormatter.isValidDate(this.centralDate) ? dateFormatter.stringToDateInstance(this.centralDate) : undefined;
  }

  /**
   * Gets `minDate` as a `Date` object, or `undefined` when it isn't a valid date.
   * @returns {Date|undefined} The earliest date, or undefined.
   */
  get minDateObject() {
    return this.minDate && dateFormatter.isValidDate(this.minDate) ? dateFormatter.stringToDateInstance(this.minDate) : undefined;
  }

  /**
   * Gets `maxDate` as a `Date` object, or `undefined` when it isn't a valid date.
   * @returns {Date|undefined} The latest date, or undefined.
   */
  get maxDateObject() {
    return this.maxDate && dateFormatter.isValidDate(this.maxDate) ? dateFormatter.stringToDateInstance(this.maxDate) : undefined;
  }

  /**
   * Updates the month and year when the user navigates to the previous calendar month.
   * @private
   * @param {Object} [options] - The optional settings.
   * @param {boolean} [options.skipActiveUpdate=false] - If true, keeps the active cell where it is,
   *   for arrow key handlers that move the active cell themselves. If false, moves the active cell
   *   to the first enabled date in the new month.
   * @returns {void}
   */
  handlePrevMonth(options) {
    const opts = options instanceof Event ? {} : options || {};
    this.clearRangePreview({ force: true });
    this.utilCal.handleMonthChange(this, 'prev');
    if (!opts.skipActiveUpdate) {
      this.updateActiveCellForVisibleMonth();
    }
    // clearRangePreview above strips classMap-managed range classes from
    // the DOM; classMap's private state still thinks they're applied, so
    // it won't re-add them on the post-nav re-render. Re-apply imperatively
    // after both months and their cell button caches have settled.
    this.scheduleCommittedRangeClassRefresh();
    this.announceMonthChange();
  }

  /**
   * Updates the month and year when the user navigates to the next calendar month.
   * @private
   * @param {Object} [options] - The optional settings.
   * @param {boolean} [options.skipActiveUpdate=false] - If true, keeps the active cell where it is,
   *   for arrow key handlers that move the active cell themselves. If false, moves the active cell
   *   to the first enabled date in the new month.
   * @returns {void}
   */
  handleNextMonth(options) {
    const opts = options instanceof Event ? {} : options || {};
    this.clearRangePreview({ force: true });
    this.utilCal.handleMonthChange(this, 'next');
    if (!opts.skipActiveUpdate) {
      this.updateActiveCellForVisibleMonth();
    }
    // clearRangePreview above strips classMap-managed range classes from
    // the DOM; classMap's private state still thinks they're applied, so
    // it won't re-add them on the post-nav re-render. Re-apply imperatively
    // after both months and their cell button caches have settled.
    this.scheduleCommittedRangeClassRefresh();
    this.announceMonthChange();
  }

  /**
   * Announces the current month and year via the live region after navigation.
   * @private
   * @returns {void}
   */
  announceMonthChange() {
    // Cancel any pending debounced cell announcement so it does not
    // overwrite this month navigation announcement.
    if (this._focusAnnounceTimer) {
      clearTimeout(this._focusAnnounceTimer);
      this._focusAnnounceTimer = null;
    }

    const date = this.centralDateObject;
    const formatter = new Intl.DateTimeFormat(this.localeCode, { month: 'long',
      year: 'numeric' });
    this.announceSelection(formatter.format(date));
  }

  /**
   * Updates the active cell after month navigation (prev/next buttons).
   * Always moves the active cell to the first enabled date in the newly
   * visible months so that tabbing back to the grid lands on an enabled cell.
   * @private
   * @returns {void}
   */
  updateActiveCellForVisibleMonth() {
    this._afterMonthRender(() => {
      const newDate = this.computeActiveDate({ skipDateFrom: true });

      if (newDate !== null && newDate !== undefined) {
        this.activeCellDate = newDate;
        this.setActiveCell(this.activeCellDate);
      }
    });
  }

  /**
   * Schedules `callback` two animation frames out, giving the child
   * `auro-formkit-calendar-month` and `auro-formkit-calendar-cell` elements
   * a full render-and-paint cycle to settle before the callback reads or
   * mutates DOM.
   *
   * Why two frames, not one:
   * 1. Lit batches property updates and renders in a microtask, so frame N
   *    schedules the render but the new DOM may not be painted yet.
   * 2. Cells re-cache `_cachedButton` inside their own `updateComplete.then`,
   *    which also lands a tick later. Reading buttons from frame N+1
   *    (after both renders + cache refresh have flushed) reliably hits the
   *    new month's cells.
   *
   * Used by every code path that calls `handleNextMonth`/`handlePrevMonth`
   * and then needs to inspect the freshly-rendered cells (cross-month
   * keyboard nav, boundary events, `updateActiveCellForVisibleMonth`).
   * Do NOT collapse to a single rAF: it intermittently lands before
   * `_cachedButton` is refreshed, which silently breaks focus restoration
   * and `setActiveCell` lookups.
   * @private
   * @param {() => void} callback - Runs once after the month re-render and
   * the cells' button caches have refreshed.
   * @returns {void}
   */
  _afterMonthRender(callback) {
    requestAnimationFrame(() => {
      requestAnimationFrame(callback);
    });
  }

  /**
   * Renders the calendar's `auro-formkit-calendar-month` elements, one for each month shown.
   * Renders nothing until `visible` is set.
   * @private
   * @returns {Object|undefined} The months' template, or undefined when `visible` isn't set.
   */
  renderAllCalendars() {
    let renderedHtml = undefined;

    if (this.visible) {
      this.utilCalRender.setFirstRenderableMonthDate(this);

      this.utilCal.assessNavigationButtonVisibility(this);

      this.isFullscreen = this.dropdown.bibContent.hasAttribute('isFullscreen');
      this.utilCalRender.determineNumCalendarsToRender(this, this.isFullscreen);

      // Determine which month to render first
      let dateMatches = undefined;

      if (!this.isFullscreen) {
        // On Desktop start the calendar at the central date if it exists, then minDate and finally the current date.
        if (this.centralDateObject) {
          dateMatches = this.util.datesMatch(this.firstRenderedMonth, this.util.convertDateToFirstOfMonth(this.centralDateObject));

          if (!dateMatches) {
            this.firstRenderedMonth = this.util.convertDateToFirstOfMonth(this.centralDateObject);
          }
        } else if (this.minDateObject) {
          dateMatches = this.util.datesMatch(this.firstRenderedMonth, this.util.convertDateToFirstOfMonth(this.minDateObject));

          if (!dateMatches) {
            this.firstRenderedMonth = this.util.convertDateToFirstOfMonth(this.minDateObject);
          }
        } else {
          const now = new Date();

          dateMatches = this.util.datesMatch(this.firstRenderedMonth, this.util.convertDateToFirstOfMonth(now));

          if (!dateMatches) {
            this.firstRenderedMonth = this.util.convertDateToFirstOfMonth(now);
          }
        }
      } else {
        // On mobile start the calendar at the previously determined first renderable month.
        this.firstRenderedMonth = this.firstMonthRenderable;
      }

      // Add the first calendar to the HTML
      const firstMonth = this.firstRenderedMonth.getMonth() + 1;
      const firstYear = this.firstRenderedMonth.getFullYear();

      renderedHtml = html`${renderedHtml}${this.utilCalRender.renderCalendar(this, firstMonth, firstYear)}`;

      // Loop through the number of remaining calendars to render and add the HTML
      let newMonthDate = undefined;

      for (let cal = 0; cal < this.numCalendars - 1; cal += 1) {

        const date = newMonthDate || this.firstRenderedMonth;

        const oldMonth = date.getMonth() + 1;
        const oldYear = date.getFullYear();

        let newMonth = undefined;
        let newYear = undefined;

        if (oldMonth === 12) {
          newMonth = 1;
          newYear = oldYear + 1;
        } else {
          newMonth = oldMonth + 1;
          newYear = oldYear;
        }

        const newMonthDateStr = `${String(newMonth).padStart(2, '0')}/01/${newYear}`;
        newMonthDate = dateFormatter.stringToDateInstance(newMonthDateStr, 'mm/dd/yyyy');

        renderedHtml = html`${renderedHtml}${this.utilCalRender.renderCalendar(this, newMonth, newYear)}`;
      }
    }

    return renderedHtml;
  }

  /**
   * Moves keyboard focus to the close button of the fullscreen calendar.
   * @returns {void}
   */
  focusCloseButton() {
    const bibtemplate = this.shadowRoot.querySelector(this.bibtemplateTag._$litStatic$);
    if (bibtemplate) {
      bibtemplate.focusCloseButton();
    }
  }

  /**
   * Scrolls the calendar to the month of a date when the window is narrower than the calendar's mobile breakpoint. Doesn't currently scroll inside `auro-datepicker`, which doesn't set that breakpoint.
   * @param {String} date - The date to scroll into view, such as `2025-04-21`.
   * @returns {void}
   */
  scrollMonthIntoView(date) {
    this.utilCal.scrollMonthIntoView(this, date, this.format);
  }

  /**
   * Gets all rendered month components.
   * @private
   * @returns {Array} The `auro-formkit-calendar-month` elements.
   */
  getMonthComponents() {
    return Array.from(this.shadowRoot.querySelectorAll('auro-formkit-calendar-month'));
  }

  /**
   * Picks the focusable cell whose date is closest to targetTs. Used as a
   * fallback after a month-boundary nav when the exact target date isn't
   * focusable, typically because the month re-render lagged or the date
   * was filtered out by isOutOfRange. When two cells are equidistant, the
   * navigation direction breaks the tie so the user moves the way they
   * pressed (forward → later cell, backward → earlier cell).
   * @private
   * @param {Array} cells - The focusable cells from getAllFocusableCells.
   * @param {Number} targetTs - The Unix timestamp, in seconds, of the date to move to.
   * @param {'next'|'prev'} direction - The direction someone is moving: `next` or `prev`.
   * @returns {Object|null} The nearest cell, or null when cells is empty.
   */
  pickNearestCell(cells, targetTs, direction) {
    if (!cells.length) {
      return null;
    }
    const forward = direction === 'next';
    let best = null;
    let bestDelta = Infinity;
    cells.forEach((cell) => {
      if (!cell.day) {
        return;
      }
      const distance = Math.abs(cell.day.date - targetTs);
      if (distance < bestDelta) {
        best = cell;
        bestDelta = distance;
        return;
      }
      if (distance === bestDelta && best) {
        if (forward && cell.day.date > best.day.date) {
          best = cell;
        } else if (!forward && cell.day.date < best.day.date) {
          best = cell;
        }
      }
    });
    return best;
  }

  /**
   * Gets all focusable cells across all rendered months.
   * @private
   * @returns {Array} The `auro-formkit-calendar-cell` elements.
   */
  getAllFocusableCells() {
    const months = this.getMonthComponents();
    let cells = [];
    months.forEach((month) => {
      cells = cells.concat(month.getFocusableCells());
    });
    return cells;
  }

  /**
   * Sets the active cell, the date that keyboard users act on, without re-rendering. Keyboard focus stays on the calendar grid, and the active cell shows a focus ring only while the grid has focus.
   * @param {Number} date - The Unix timestamp, in seconds, of the date to make active.
   * @returns {void}
   */
  setActiveCell(date) {
    const allCells = this.getAllFocusableCells();

    let newActiveCell = null;
    allCells.forEach((cell) => {
      if (cell.day && cell.day.date === date) {
        cell.setActive();
        newActiveCell = cell;
      } else if (cell.active) {
        cell.clearActive();
      }
    });

    this.activeCellDate = date;
    // Cache so scrollToActiveCell can scroll without re-querying all cells
    // on every arrow keypress.
    this._activeCell = newActiveCell;

    // Apply activeCell ring only when the grid currently has focus.
    if (newActiveCell && this._gridHasFocus) {
      const btn = newActiveCell._cachedButton || newActiveCell.shadowRoot.querySelector('button.day');
      if (btn) {
        btn.classList.add('activeCell');
      }
    }
  }

  /**
   * Moves keyboard focus to the calendar grid and marks the active cell again. Screen reader users hear the active date through a live region, not through focus.
   * @returns {void}
   */
  focusActiveCell() {
    if (this.activeCellDate !== null && this.activeCellDate !== undefined) {
      this.setActiveCell(this.activeCellDate);
    }

    const gridWrapper = this.shadowRoot.querySelector('#calendarGrid');
    if (gridWrapper) {
      gridWrapper.focus({ preventScroll: true,
        focusVisible: true });
    }
  }

  /**
   * Called when focus moves into the calendar grid. Shows the focus ring on the active cell
   * when the grid itself gets focus, not a cell inside it.
   * @private
   * @param {FocusEvent} [event] - The focusin event.
   * @returns {void}
   */
  handleGridFocusIn(event) {
    this._gridHasFocus = true;

    // Only apply the activeCell ring when the grid wrapper itself receives focus
    // (Tab/programmatic). When focus moves into a cell button via mousedown,
    // event.target is the cell descendant — skip the ring here. The subsequent
    // click handler calls setActiveCell on the clicked cell, which applies the
    // ring there. Without this guard, mousedown briefly flashes the ring on the
    // previously-active cell (e.g. the 1st-of-month set by month navigation
    // when the grid was not focused).
    if (event && event.target !== event.currentTarget) {
      return;
    }

    const activeCell = this.getAllFocusableCells().find((cell) => cell.active);
    if (activeCell) {
      const btn = activeCell._cachedButton || activeCell.shadowRoot.querySelector('button.day');
      if (btn) {
        btn.classList.add('activeCell');
      }
    }
  }

  /**
   * Called when the calendar grid or an element in it loses focus. Removes the focus ring from
   * every cell, and clears the range preview while the range doesn't have both dates.
   * @private
   * @returns {void}
   */
  handleGridFocusOut() {
    this._gridHasFocus = false;
    // Remove activeCell from ALL cells to prevent stale rings.
    const allCells = this.getAllFocusableCells();
    for (const cell of allCells) {
      const btn = cell._cachedButton || cell.shadowRoot.querySelector('button.day');
      if (btn) {
        btn.classList.remove('activeCell');
      }
    }
    // Clear range hover preview so no highlight lingers after focus leaves the grid.
    this.clearRangePreview();
  }

  /**
   * Gets a memoized Set of blackout timestamps (seconds) drawn from both
   * the legacy `disabledDays` array and the datepicker's ISO `blackoutDates`.
   *
   * The cache invalidates on **reference identity**: only when the
   * consumer reassigns the array (`el.blackoutDates = [...]`), matching
   * Lit's own reactivity semantics for array properties. In-place mutations
   * on the existing array (`push`, `splice`, index assignment) don't
   * invalidate the cache, and the new entries are silently ignored.
   * Consumers must reassign to update; see the JSDoc on
   * `auro-datepicker.blackoutDates` for the recommended pattern.
   *
   * A shallow-equality tier was considered but rejected: it would run
   * O(N) work on every cell render (this method is called per-cell via
   * `isBlackout()`) and still wouldn't catch same-length value swaps,
   * offering a false sense of safety.
   * @private
   * @returns {Set<Number>}
   */
  _getBlackoutSet() {
    // Normalize non-array values to a stable `null` sentinel rather than a
    // fresh `[]` per call — otherwise the reference-identity cache key
    // (`_cachedBlackoutDisabledDays === disabledDays`) never matches on
    // subsequent calls and the Set rebuilds every time. `buildBlackoutSet`
    // already treats null/non-array as "no legacy disabledDays" via its
    // own Array.isArray gate.
    const disabledDays = Array.isArray(this.disabledDays) ? this.disabledDays : null;
    const blackoutDates = this.datepicker?.blackoutDates;
    if (this._blackoutSet &&
      this._cachedBlackoutDisabledDays === disabledDays &&
      this._cachedBlackoutDates === blackoutDates) {
      return this._blackoutSet;
    }

    if (disabledDays && disabledDays.length > 0) {
      this._warnDisabledDaysDeprecated();
    }

    this._blackoutSet = buildBlackoutSet(disabledDays, blackoutDates);
    this._cachedBlackoutDisabledDays = disabledDays;
    this._cachedBlackoutDates = blackoutDates;
    return this._blackoutSet;
  }

  /**
   * Per-class flag that gates the `disabledDays` deprecation warning so it
   * fires exactly once per page no matter how many calendars or rebuild
   * cycles encounter the legacy array.
   * @private
   */
  static _warnedDisabledDaysDeprecation = false;

  /**
   * One-time `console.debug` directing consumers from the legacy
   * `disabledDays` Unix-timestamp API to the ISO `blackoutDates` API. Fires
   * the first time `_getBlackoutSet` rebuilds from a non-empty
   * `disabledDays`; subsequent calls (on this or any other AuroCalendar
   * instance on the page) are silent.
   * @private
   * @returns {void}
   */
  _warnDisabledDaysDeprecated() {
    if (AuroCalendar._warnedDisabledDaysDeprecation) {
      return;
    }
    AuroCalendar._warnedDisabledDaysDeprecation = true;
    // eslint-disable-next-line no-console
    console.debug('[auro-datepicker] The `disabledDays` property (Unix timestamps) is deprecated. Migrate to the `blackoutDates` property on auro-datepicker (an array of `YYYY-MM-DD` ISO strings). `disabledDays` will be removed in a future major release.');
  }

  /**
   * Computes the initial active date from data properties alone, without the DOM.
   * Priority:
   *   1. The selected date (`dateFrom`), if it's within range.
   *   2. When `centralDate` is in a different month than today, the first enabled date in that month, or else its first in-range date.
   *   3. Today's date, if it's enabled (in range and not a blackout date).
   *   4. The first enabled date in the visible months, or else their first in-range date.
   *   5. The first enabled date after today, scanning day by day for up to a year.
   *   6. The first enabled date before today, scanning day by day for up to a year.
   *   7. The first enabled date in a finite [min, max] range.
   *   7b. The first enabled date scanning forward from a finite min (unbounded max).
   *   7c. The first enabled date scanning backward from a finite max (unbounded min).
   *   8. An in-range date, even if it's a blackout date, so focus can land somewhere: min when it's finite, or else today.
   *   9. Undefined: no valid target.
   *
   * @private
   * @param {Object} [options] - The optional settings.
   * @param {boolean} [options.skipDateFrom=false] - If true, skips the selected date
   *   (step 1), so after month navigation the active cell lands in the newly visible month
   *   instead of jumping back to the selected date's month. If false, starts with the selected date when it's in range.
   * @returns {Number|undefined} The Unix timestamp, in seconds, of the date to activate, or undefined.
   */
  computeActiveDate(options = {}) {
    const MAX_SCAN_DAYS = 366; // scan at most ~1 year in each direction

    /**
     * Adds days to a timestamp using Date arithmetic to handle DST correctly.
     * Returns a local-midnight-aligned timestamp in seconds.
     * @param {Number} ts - The Unix timestamp, in seconds.
     * @param {Number} days - The number of days to add.
     * @returns {Number} The adjusted timestamp in seconds.
     */
    const addDays = (ts, days) => {
      const date = new Date(ts * 1000);
      date.setDate(date.getDate() + days);
      date.setHours(0, 0, 0, 0);
      return Math.floor(date.getTime() / 1000);
    };

    const rawMin = this.minDateObject?.getTime() / 1000;
    const rawMax = this.maxDateObject?.getTime() / 1000;

    // When min/max are NaN (no minDate/maxDate configured), treat as unbounded.
    const minTs = Number.isFinite(rawMin) ? rawMin : -Infinity;
    const maxTs = Number.isFinite(rawMax) ? rawMax : Infinity;

    // Build a Set of blackout timestamps for O(1) lookup. Memoized by the
    // identity of the source arrays so rapid month nav doesn't rebuild the
    // Set (and re-parse every ISO string) on every keypress.
    const blackoutSet = this._getBlackoutSet();

    /**
     * Checks whether a date, a Unix timestamp in seconds at midnight, is enabled:
     * within [min, max] and not a blackout date.
     * @param {Number} ts - The Unix timestamp, in seconds.
     * @returns {boolean} True if the date is enabled; false otherwise.
     */
    const isEnabled = (ts) => ts >= minTs && ts <= maxTs && !blackoutSet.has(ts);

    /**
     * Checks whether a date is within [min, max], so keyboard users can reach it in the grid.
     * Keyboard users can reach blackout dates but can't select them.
     * @param {Number} ts - The Unix timestamp, in seconds.
     * @returns {boolean} True if the date is in range; false otherwise.
     */
    const isInRange = (ts) => ts >= minTs && ts <= maxTs;

    // 1. Selected date — always valid target if within range (user chose it).
    //    Skipped when called from month navigation so the active cell lands in
    //    the newly visible month rather than the (possibly off-screen) selection.
    if (!options.skipDateFrom && this.dateFrom) {
      const parsedFrom = parseInt(this.dateFrom, 10);
      if (Number.isFinite(parsedFrom) && isInRange(parsedFrom)) {
        return parsedFrom;
      }
    }

    // 2. Today's date (midnight-aligned) if enabled.
    const now = Math.floor(new Date().setHours(0, 0, 0, 0) / 1000);

    // When centralDate is configured, prefer a date within the month(s) that
    // will actually be rendered. If today falls outside the visible range, an
    // active cell set to today would have no matching DOM element and keyboard
    // focus could not enter the calendar.

    if (this.centralDateObject) {
      const centralMonth = this.centralDateObject.getMonth();
      const centralYear = this.centralDateObject.getFullYear();
      const todayDate = new Date(now * 1000);
      const todayMonth = todayDate.getMonth();
      const todayYear = todayDate.getFullYear();

      // Today is outside the centralDate's month — scan for an enabled date
      // within the visible month instead.
      if (todayMonth !== centralMonth || todayYear !== centralYear) {
        const visibleStart = new Date(centralYear, centralMonth, 1);
        visibleStart.setHours(0, 0, 0, 0);
        const visibleEnd = new Date(centralYear, centralMonth + 1, 0); // last day of month
        visibleEnd.setHours(0, 0, 0, 0);
        const startTs = Math.floor(visibleStart.getTime() / 1000);
        const daysInMonth = visibleEnd.getDate();

        for (let idx = 0; idx < daysInMonth; idx += 1) {
          const ts = addDays(startTs, idx);
          if (isEnabled(ts)) {
            return ts;
          }
        }

        // No enabled date in the visible month — fall back to first in-range
        // date in the month so focus still lands on a focusable cell.
        for (let idx = 0; idx < daysInMonth; idx += 1) {
          const ts = addDays(startTs, idx);
          if (isInRange(ts)) {
            return ts;
          }
        }
      }
    }

    if (isEnabled(now)) {
      return now;
    }

    // When a centralDate is configured (or inferred), constrain the scan to the
    // rendered month(s) first so a single-month calendar does not pick a date
    // that has no DOM cell. Determine the visible range based on centralDate and
    // the number of rendered months.
    //
    // numCalendars is assigned inside renderAllCalendars(), which runs during
    // render() — so by the time the visible-change handler in updated()
    // calls computeActiveDate() in the same cycle, numCalendars is normally
    // set. Guard against the pre-first-render path anyway (e.g. any future
    // caller that reaches computeActiveDate before render() has run):
    // Math.max(undefined, 1) is NaN, which would silently skip the
    // visible-month scan below. Fall back to maximumRenderableMonths'
    // desktop default (1 for non-range, 2 for range) so the scan window is
    // correctly sized whenever numCalendars is not yet populated.
    let renderedMonths = null;

    if (Number.isFinite(this.numCalendars) && this.numCalendars > 0) {
      renderedMonths = this.numCalendars;
    } else {
      renderedMonths = this.noRange ? 1 : 2;
    }

    const visibleAnchor = this.centralDateObject ?? new Date(now * 1000);
    const visMonthStart = new Date(visibleAnchor.getFullYear(), visibleAnchor.getMonth(), 1);
    visMonthStart.setHours(0, 0, 0, 0);
    const visMonthEnd = new Date(visibleAnchor.getFullYear(), visibleAnchor.getMonth() + renderedMonths, 0);
    visMonthEnd.setHours(0, 0, 0, 0);
    const visStartTs = Math.floor(visMonthStart.getTime() / 1000);
    const visEndTs = Math.floor(visMonthEnd.getTime() / 1000);
    const visDays = Math.round((visEndTs - visStartTs) / 86400) + 1;

    // Scan visible months for an enabled date.
    for (let idx = 0; idx < visDays; idx += 1) {
      const ts = addDays(visStartTs, idx);
      if (isEnabled(ts)) {
        return ts;
      }
    }

    // No enabled date in visible months — try an in-range (focusable) date so
    // keyboard focus still has a tabindex="0" target.
    for (let idx = 0; idx < visDays; idx += 1) {
      const ts = addDays(visStartTs, idx);
      if (isInRange(ts)) {
        return ts;
      }
    }

    // 3. First future enabled date (scan forward from tomorrow, capped by max and MAX_SCAN_DAYS).
    for (let idx = 1; idx <= MAX_SCAN_DAYS; idx += 1) {
      const ts = addDays(now, idx);
      if (Number.isFinite(maxTs) && ts > maxTs) {
        break;
      }
      if (isEnabled(ts)) {
        return ts;
      }
    }

    // 4. First previous enabled date (scan backward from yesterday, capped by min and MAX_SCAN_DAYS).
    for (let idx = 1; idx <= MAX_SCAN_DAYS; idx += 1) {
      const ts = addDays(now, -idx);
      if (Number.isFinite(minTs) && ts < minTs) {
        break;
      }
      if (isEnabled(ts)) {
        return ts;
      }
    }

    // 5. If scans missed (e.g. min/max range is far from today), fall back to
    //    the first enabled date in the [min, max] range.
    if (Number.isFinite(minTs) && Number.isFinite(maxTs)) {
      let ts = minTs;
      for (let idx = 0; ts <= maxTs; idx += 1) {
        if (isEnabled(ts)) {
          return ts;
        }
        ts = addDays(minTs, idx + 1);
      }
    }

    // 5b. Finite min with unbounded max (e.g. minDate far in the future):
    //     scan forward from min for up to MAX_SCAN_DAYS.
    if (Number.isFinite(minTs) && !Number.isFinite(maxTs)) {
      for (let idx = 0; idx <= MAX_SCAN_DAYS; idx += 1) {
        const ts = addDays(minTs, idx);
        if (isEnabled(ts)) {
          return ts;
        }
      }
    }

    // 5c. Unbounded min with a finite max far in the past (e.g. birth-date picker):
    //     scan backward from max for up to MAX_SCAN_DAYS.
    if (!Number.isFinite(minTs) && Number.isFinite(maxTs)) {
      for (let idx = 0; idx <= MAX_SCAN_DAYS; idx += 1) {
        const ts = addDays(maxTs, -idx);
        if (isEnabled(ts)) {
          return ts;
        }
      }
    }

    // 6. All dates are blackout — fall back to the first in-range date so focus
    //    still lands on a focusable (but not selectable) cell.
    if (Number.isFinite(minTs) && isInRange(minTs)) {
      return minTs;
    }
    if (isInRange(now)) {
      return now;
    }

    return undefined;
  }

  /**
   * Checks if a target date (unix seconds) is within the configured [min, max] range.
   * Returns false if the date falls outside the range, preventing navigation
   * to months where all dates are disabled.
   * @private
   * @param {Number} targetTs - The Unix timestamp, in seconds.
   * @returns {Boolean} True if the date is within range; false otherwise.
   */
  isDateInRange(targetTs) {
    const rawMin = this.minDateObject?.getTime() / 1000;
    const rawMax = this.maxDateObject?.getTime() / 1000;
    if (Number.isFinite(rawMin) && targetTs < rawMin) {
      return false;
    }
    if (Number.isFinite(rawMax) && targetTs > rawMax) {
      return false;
    }
    return true;
  }

  /**
   * Called when a key is pressed while the calendar grid has focus. The arrow keys move the
   * active cell, into another month when needed, and Enter or Space selects the active date
   * unless it's a blackout date. Focus stays on the grid, and the live region announces the new active cell.
   * @private
   * @param {KeyboardEvent} event - The keyboard event.
   * @returns {void}
   */
  handleGridKeyDown(event) {
    const { key } = event;
    const actionKeys = [
      'ArrowRight',
      'ArrowLeft',
      'ArrowDown',
      'ArrowUp',
      'Enter',
      ' '
    ];

    if (!actionKeys.includes(key)) {
      return;
    }

    event.preventDefault();

    const allCells = this.getAllFocusableCells();
    if (allCells.length === 0) {
      return;
    }

    const activeCell = allCells.find((cell) => cell.active);
    if (!activeCell) {
      return;
    }

    // Handle Enter/Space to select the active cell
    if (key === 'Enter' || key === ' ') {
      activeCell.handleTap();
      return;
    }

    const activeIndex = allCells.indexOf(activeCell);

    if (key === 'ArrowRight' || key === 'ArrowLeft') {
      const direction = key === 'ArrowRight' ? 1 : -1;
      const targetIndex = activeIndex + direction;

      if (targetIndex >= 0 && targetIndex < allCells.length) {
        // Target cell exists in rendered months
        this.setActiveCell(allCells[targetIndex].day.date);
        this.scrollToActiveCell();
        // Dispatch focus event for the cell so live region + range preview update
        this.handleCellFocused({ detail: { date: allCells[targetIndex].day.date } });
      } else {
        // At boundary — need to navigate to next/prev month
        const navDir = direction === 1 ? 'next' : 'prev';
        const targetDate = new Date(activeCell.day.date * 1000);
        targetDate.setDate(targetDate.getDate() + direction);
        targetDate.setHours(0, 0, 0, 0);
        const targetTs = Math.floor(targetDate.getTime() / 1000);

        if (this.isDateInRange(targetTs) && ((navDir === 'next' && this.showNextMonthBtn) || (navDir === 'prev' && this.showPrevMonthBtn))) { // eslint-disable-line no-extra-parens

          if (navDir === 'next') {
            this.handleNextMonth({ skipActiveUpdate: true });
          } else {
            this.handlePrevMonth({ skipActiveUpdate: true });
          }
          this._afterMonthRender(() => {
            const cells = this.getAllFocusableCells();
            const target = cells.find((cell) => cell.day && cell.day.date === targetTs);
            if (target) {
              this.setActiveCell(target.day.date);
              this.handleCellFocused({ detail: { date: target.day.date } });
            } else {
              const fallback = this.pickNearestCell(cells, targetTs, navDir);
              if (fallback) {
                this.setActiveCell(fallback.day.date);
                this.handleCellFocused({ detail: { date: fallback.day.date } });
              }
            }
            // Scroll AFTER the cross-month setActiveCell so the freshly
            // activated cell is what gets scrolled into view.
            this.scrollToActiveCell();
            // Re-focus grid wrapper after month change re-render
            this.focusActiveCell();
          });
        }
      }
    } else if (key === 'ArrowDown' || key === 'ArrowUp') {
      const increment = key === 'ArrowDown' ? 7 : -7;
      const currentDate = new Date(activeCell.day.date * 1000);
      currentDate.setDate(currentDate.getDate() + increment);
      currentDate.setHours(0, 0, 0, 0);
      const targetDate = Math.floor(currentDate.getTime() / 1000);

      const targetCell = allCells.find((cell) => cell.day && cell.day.date === targetDate);

      if (targetCell) {
        this.setActiveCell(targetCell.day.date);
        this.scrollToActiveCell();
        this.handleCellFocused({ detail: { date: targetCell.day.date } });
      } else if (this.isDateInRange(targetDate)) {
        // Target might be in an unrendered month
        const navDirection = key === 'ArrowDown' ? 'next' : 'prev';
        if ((navDirection === 'next' && this.showNextMonthBtn) || (navDirection === 'prev' && this.showPrevMonthBtn)) { // eslint-disable-line no-extra-parens
          if (navDirection === 'next') {
            this.handleNextMonth({ skipActiveUpdate: true });
          } else {
            this.handlePrevMonth({ skipActiveUpdate: true });
          }
          this._afterMonthRender(() => {
            const cells = this.getAllFocusableCells();
            const target = cells.find((cell) => cell.day && cell.day.date === targetDate);
            if (target) {
              this.setActiveCell(target.day.date);
              this.handleCellFocused({ detail: { date: target.day.date } });
            } else {
              const nearest = this.pickNearestCell(cells, targetDate, navDirection);
              if (nearest) {
                this.setActiveCell(nearest.day.date);
                this.handleCellFocused({ detail: { date: nearest.day.date } });
              }
            }
            // Scroll AFTER the cross-month setActiveCell so the freshly
            // activated cell is what gets scrolled into view.
            this.scrollToActiveCell();
            this.focusActiveCell();
          });
        }
      }
    }
  }

  /**
   * Called when the calendar receives a `calendar-month-boundary` event. Moves the active cell
   * across a month boundary for the arrow key in `event.detail.key`. Nothing in the datepicker
   * currently fires this event.
   * @private
   * @param {CustomEvent} event - The boundary event with direction and source date info.
   * @returns {void}
   */
  handleMonthBoundary(event) {
    const { direction, fromDate, key } = event.detail;

    if (key === 'ArrowRight' || key === 'ArrowLeft') {
      // Linear navigation: find adjacent focusable cell across months
      const allCells = this.getAllFocusableCells();
      const currentIndex = allCells.findIndex((cell) => cell.day && cell.day.date === fromDate);

      if (currentIndex === -1) {
        return;
      }

      let targetIndex = -1;
      if (direction === 'next') {
        targetIndex = currentIndex + 1;
      } else if (direction === 'prev') {
        targetIndex = currentIndex - 1;
      }

      if (targetIndex >= 0 && targetIndex < allCells.length) {
        const targetCell = allCells[targetIndex];
        this.setActiveCell(targetCell.day.date);
        this.scrollToActiveCell();
        // Match the cross-month branches: keep DOM focus on the grid wrapper
        // so subsequent arrow keys continue to land on this handler.
        this.focusActiveCell();
      } else if (direction === 'next' && this.showNextMonthBtn) {
        // Navigate to next month and focus the computed next date.
        // Using the target date (fromDate + 1 day) instead of cells[0]
        // avoids jumping backward in range datepickers where cells[0]
        // belongs to the previous (still-rendered) month.
        const nextDate = new Date(fromDate * 1000);
        nextDate.setDate(nextDate.getDate() + 1);
        nextDate.setHours(0, 0, 0, 0);
        const nextTs = Math.floor(nextDate.getTime() / 1000);

        if (!this.isDateInRange(nextTs)) {
          return;
        }

        this.handleNextMonth({ skipActiveUpdate: true });
        this._afterMonthRender(() => {
          const cells = this.getAllFocusableCells();
          const target = cells.find((cell) => cell.day && cell.day.date === nextTs);
          if (target) {
            this.setActiveCell(target.day.date);
          } else {
            // Same nearest-by-date fallback handleGridKeyDown uses — direct
            // `cells[length - 1]` would land on the end of the new month,
            // far from the user's intended `nextTs`.
            const fallback = this.pickNearestCell(cells, nextTs, 'next');
            if (fallback) {
              this.setActiveCell(fallback.day.date);
            }
          }
          this.scrollToActiveCell();
          this.focusActiveCell();
        });
      } else if (direction === 'prev' && this.showPrevMonthBtn) {
        // Navigate to previous month and focus the computed previous date.
        const prevDate = new Date(fromDate * 1000);
        prevDate.setDate(prevDate.getDate() - 1);
        prevDate.setHours(0, 0, 0, 0);
        const prevTs = Math.floor(prevDate.getTime() / 1000);

        if (!this.isDateInRange(prevTs)) {
          return;
        }

        this.handlePrevMonth({ skipActiveUpdate: true });
        this._afterMonthRender(() => {
          const cells = this.getAllFocusableCells();
          const target = cells.find((cell) => cell.day && cell.day.date === prevTs);
          if (target) {
            this.setActiveCell(target.day.date);
          } else {
            // Same nearest-by-date fallback handleGridKeyDown uses — direct
            // `cells[0]` would land on the start of the previous month, far
            // from the user's intended `prevTs`.
            const fallback = this.pickNearestCell(cells, prevTs, 'prev');
            if (fallback) {
              this.setActiveCell(fallback.day.date);
            }
          }
          this.scrollToActiveCell();
          this.focusActiveCell();
        });
      }
    } else if (key === 'ArrowDown' || key === 'ArrowUp') {
      // Vertical navigation: find same day-of-week +/- 7 days
      // Use Date arithmetic instead of fixed seconds to handle DST correctly
      const increment = key === 'ArrowDown' ? 7 : -7;
      const currentDate = new Date(fromDate * 1000);
      currentDate.setDate(currentDate.getDate() + increment);
      currentDate.setHours(0, 0, 0, 0);
      const targetDate = Math.floor(currentDate.getTime() / 1000);

      const allCells = this.getAllFocusableCells();
      const targetCell = allCells.find((cell) => cell.day && cell.day.date === targetDate);

      if (targetCell) {
        this.setActiveCell(targetCell.day.date);
        this.scrollToActiveCell();
        this.focusActiveCell();
      } else if (this.isDateInRange(targetDate)) {
        // Target might be in an unrendered month, navigate there
        const navDirection = key === 'ArrowDown' ? 'next' : 'prev';
        if ((navDirection === 'next' && this.showNextMonthBtn) || (navDirection === 'prev' && this.showPrevMonthBtn)) { // eslint-disable-line no-extra-parens
          if (navDirection === 'next') {
            this.handleNextMonth({ skipActiveUpdate: true });
          } else {
            this.handlePrevMonth({ skipActiveUpdate: true });
          }
          this._afterMonthRender(() => {
            const cells = this.getAllFocusableCells();
            const target = cells.find((cell) => cell.day && cell.day.date === targetDate);
            if (target) {
              this.setActiveCell(target.day.date);
            } else {
              // Same nearest-by-date fallback handleGridKeyDown uses — the
              // old direction-based `cells[0]`/`cells[length-1]` clamp
              // could land 25+ days from the intended target.
              const nearest = this.pickNearestCell(cells, targetDate, navDirection);
              if (nearest) {
                this.setActiveCell(nearest.day.date);
              }
            }
            this.scrollToActiveCell();
            this.focusActiveCell();
          });
        }
      }
    }
  }

  /**
   * Called when a cell fires `calendar-cell-activate` after someone selects it. Makes that cell
   * the active cell without moving focus to the grid.
   * @private
   * @param {CustomEvent} event - The activation event with target date.
   * @returns {void}
   */
  handleCellActivate(event) {
    const { date } = event.detail;
    this.setActiveCell(date);

    // Don't call focusActiveCell() here. The tap/click already placed
    // focus on the cell button, and moving it to #calendarGrid would
    // trigger focusout on the button, closing any open popover on the
    // cell. Keyboard events are composed and still bubble through
    // shadow DOM boundaries to the grid's @keydown handler, so
    // subsequent keyboard navigation continues to work.
  }

  /**
   * Called when a cell's button gets focus, and after the arrow keys move the active cell.
   * Announces the date to screen readers through the live region and updates the range preview.
   * @private
   * @param {CustomEvent} event - The calendar-cell-focused event.
   * @returns {void}
   */
  handleCellFocused(event) {
    const { date } = event.detail;
    if (date === null) {
      return;
    }

    // DOM focus stays on the grid wrapper while arrow keys move the active
    // cell, so cell buttons never receive native focus. The debounced live
    // region carries the full-context announcement instead.
    const announcement = this.buildFocusAnnouncement(date);
    this.announceFocusDebounced(announcement);

    // Update the range preview imperatively if in range-preview mode.
    this.updateRangePreview(date);
  }

  /**
   * Builds a full screen reader announcement string for a focused cell date.
   * Includes the localized date, any date slot and popover content, the range
   * position, and the blackout status.
   * @private
   * @param {Number} date - The Unix timestamp, in seconds, of the focused cell.
   * @returns {String} The announcement string.
   */
  buildFocusAnnouncement(date) {
    let label = this.formatAnnouncementDate(date);

    // Append date slot content (e.g. prices) if present.
    const dateObj = new Date(date * 1000);
    const mm = String(dateObj.getMonth() + 1).padStart(2, '0');
    const dd = String(dateObj.getDate()).padStart(2, '0');
    const yyyy = dateObj.getFullYear();
    const dateStr = `${yyyy}_${mm}_${dd}`;
    const dateSlotEl = this.datepicker?.querySelector(`[slot="date_${dateStr}"]`);
    if (dateSlotEl) {
      const text = dateSlotEl.innerText?.trim();
      if (text) {
        label += `, ${text}`;
      }
    }

    // Append popover content if present.
    const popoverEl = this.datepicker?.querySelector(`[slot="popover_${dateStr}"]`);
    if (popoverEl) {
      const text = popoverEl.innerText?.trim();
      if (text) {
        label += `, ${text}`;
      }
    }

    // Append range position context.
    if (this.datepicker?.hasAttribute('range')) {
      const rangeLabel = this.getRangePositionLabel(date);
      if (rangeLabel) {
        label += `, ${rangeLabel}`;
      }
    }

    // Append blackout label.
    if (this.isDateBlackout(date)) {
      label += `, ${this.datepicker?.blackoutLabel || 'unavailable'}`;
    }

    return label;
  }

  /**
   * Determines the range position label for a given date.
   * @private
   * @param {Number} date - The Unix timestamp, in seconds.
   * @returns {String|null} The range position label, or null when no start date is chosen.
   */
  getRangePositionLabel(date) {
    const parsedFrom = Number.parseInt(this.dateFrom, 10);
    if (!Number.isFinite(parsedFrom)) {
      return null;
    }

    const departTs = new Date(parsedFrom * 1000).setHours(0, 0, 0, 0) / 1000;
    const parsedTo = Number.parseInt(this.dateTo, 10);
    const hasTo = Number.isFinite(parsedTo);
    const returnTs = hasTo ? new Date(parsedTo * 1000).setHours(0, 0, 0, 0) / 1000 : null;

    if (date === departTs) {
      return this.datepicker.rangeLabelStart || 'range start';
    }
    if (hasTo && date === returnTs) {
      return this.datepicker.rangeLabelEnd || 'range end';
    }
    if (date < departTs) {
      return this.datepicker.rangeLabelBeforeRange || 'before range';
    }
    if (hasTo && date > departTs && date < returnTs) {
      return this.datepicker.rangeLabelInRange || 'in range';
    }
    if (!hasTo && date > departTs) {
      return this.datepicker.rangeLabelEndPreview || 'previewing range end';
    }
    return this.datepicker.rangeLabelAfterRange || 'after range';
  }

  /**
   * Checks whether a given date is a blackout date. Delegates to the
   * memoized `_getBlackoutSet` so the YYYY-MM-DD parsing and the
   * legacy/ISO merge rules live in exactly one place (see `blackoutUtils.js`).
   * @private
   * @param {Number} dateTs - The Unix timestamp, in seconds.
   * @returns {Boolean} True if the date is a blackout date; false otherwise.
   */
  isDateBlackout(dateTs) {
    return this._getBlackoutSet().has(dateTs);
  }

  /**
   * Updates the range preview classes imperatively across all cells.
   * Only active when in range mode with dateFrom set and dateTo not yet set.
   * @private
   * @param {Number} hoveredDate - The Unix timestamp of the hovered or focused date.
   * @returns {void}
   */
  updateRangePreview(hoveredDate) {
    if (this.noRange || !this.dateFrom || this.dateTo) {
      return;
    }

    const parsedDateFrom = parseInt(this.dateFrom, 10);
    const allCells = this.getAllFocusableCells();

    allCells.forEach((cell) => {
      cell.updateRangePreviewClasses(hoveredDate, parsedDateFrom);
    });
  }

  /**
   * Clears range preview classes from all cells.
   * @private
   * @param {Object} [options] - The optional settings.
   * @param {boolean} [options.force=false] - If true, clears classes even
   *   when both `dateFrom` and `dateTo` are set. Month nav handlers use it to
   *   strip the imperative-only `lastHoveredDate` before the re-render.
   *   The other two classes (`inRange`, `rangeDepartDate`) are classMap-
   *   managed and get stripped as a side effect here; because classMap
   *   remembers what it last emitted and doesn't diff against the actual
   *   DOM, the following month re-render doesn't re-add them on its own.
   *   Nav handlers must schedule `refreshCommittedRangeClasses` (via
   *   `scheduleCommittedRangeClassRefresh`) to resync them. If false, clears
   *   the classes only while the range doesn't have both dates.
   * @returns {void}
   */
  clearRangePreview(options) {
    const opts = options instanceof Event ? {} : options || {};
    if (!opts.force && this.dateFrom && this.dateTo) {
      return;
    }

    const allCells = this.getAllFocusableCells();
    allCells.forEach((cell) => {
      cell.clearRangePreviewClasses();
    });
  }

  /**
   * Re-applies the committed-range classes across every focusable cell
   * after a month navigation. classMap in the cell tracks its own
   * previous state: once `clearRangePreview({ force: true })` strips
   * `inRange`/`rangeDepartDate` imperatively before the re-render,
   * classMap's next diff sees the same class-value it emitted before and
   * produces no delta, leaving the DOM without the classes even though a
   * full range is committed. Re-applying imperatively resyncs the two
   * months' cells with `dateFrom`/`dateTo`.
   *
   * Iterates `getAllFocusableCells()`: out-of-range cells (blocked by
   * `min`/`max`) can never carry range classes anyway, so skipping them
   * is correct and cheaper than a whole-grid walk.
   *
   * The cell's `applyCommittedRangeClasses` reuses the same
   * `isInRange`/`isDepartDate`/`isReturnDate` helpers `renderCellButton`
   * uses, so this method doesn't parse `dateFrom` or `dateTo`; the helpers already
   * normalize their inputs (midnight-truncation, string→int) internally.
   * @private
   * @returns {void}
   */
  refreshCommittedRangeClasses() {
    if (this.noRange || !this.dateFrom || !this.dateTo) {
      return;
    }

    const allCells = this.getAllFocusableCells();
    allCells.forEach((cell) => {
      cell.applyCommittedRangeClasses();
    });
  }

  /**
   * Schedules `refreshCommittedRangeClasses` to run after the month
   * re-render has flushed and the cells' button caches have refreshed.
   * Both `handlePrevMonth` and `handleNextMonth` need this exact call
   * shape; keeping it in one place prevents them from drifting apart.
   *
   * Bails synchronously when a full committed range isn't set; otherwise
   * every prev/next click in single-date mode (or before the user picks
   * both dates in range mode) pays for an unused double-rAF hop.
   * @private
   * @returns {void}
   */
  scheduleCommittedRangeClassRefresh() {
    if (this.noRange || !this.dateFrom || !this.dateTo) {
      return;
    }
    this._afterMonthRender(() => this.refreshCommittedRangeClasses());
  }

  /**
   * Called when a month fires `hovered-date-changed`. Updates the range preview directly
   * instead of setting the base class's reactive `hoveredDate`, so the cells don't re-render.
   * @private
   * @param {CustomEvent} event - The hovered-date-changed event from a month.
   * @returns {void}
   */
  hoveredDateChanged(event) {
    const hoveredDate = event.detail.value;
    this.updateRangePreview(hoveredDate);
  }

  /**
   * Scrolls the calendar so the active cell is visible.
   *
   * Walks the flat tree (rendered, slot-aware) outward from the active
   * cell's button and calls `scrollBy` on every vertically-scrollable
   * ancestor by whatever delta still separates the cell from that
   * ancestor's viewport. Native `scrollIntoView` isn't used because the
   * cell sits inside multiple nested scroll containers (the dropdown bib's
   * `<dialog>`, the bibtemplate's `#bodyContainer`) and the algorithm only
   * scrolls one of them on its own, leaving the cell short of the
   * viewport in mobile fullscreen.
   *
   * Uses `behavior: 'auto'` (the spec's universally-supported non-animated
   * value) so each `scrollBy` resolves synchronously and the next
   * iteration's `getBoundingClientRect` reads post-scroll positions
   * accurately. This also satisfies `prefers-reduced-motion` users: the
   * scroll containers don't set CSS `scroll-behavior: smooth`, so `auto`
   * is effectively instant.
   *
   * The active cell is looked up from the cache populated by
   * `setActiveCell`. On a cache miss (stale or absent) the cache is
   * refreshed from a single full scan so subsequent calls stay on the
   * fast path.
   * @private
   * @returns {void}
   */
  scrollToActiveCell() {
    if (this.activeCellDate === null || this.activeCellDate === undefined) {
      return;
    }

    // Prefer the cell cached by setActiveCell so arrow-key navigation does
    // not rebuild the full cell list on every keypress. Fall back to a
    // lookup when the cache is stale (e.g. detached after month re-render)
    // or absent (scrollToActiveCell called without a prior setActiveCell);
    // refresh the cache on the fallback path so a subsequent call reuses it.
    const activeDate = this.activeCellDate;
    const cached = this._activeCell;
    const cacheFresh = cached && cached.isConnected && cached.day && cached.day.date === activeDate;
    let activeCell = null;
    if (cacheFresh) {
      activeCell = cached;
    } else {
      activeCell = this.getAllFocusableCells().find((cell) => cell.day && cell.day.date === activeDate);
      this._activeCell = activeCell || null;
    }
    if (!activeCell) {
      return;
    }

    // Scroll the button inside the cell — it has concrete dimensions,
    // which avoids quirks when the cell host has display: inline / contents
    // / flex-without-explicit-size.
    const target = activeCell._cachedButton ||
      activeCell.shadowRoot?.querySelector('button.day') ||
      activeCell;

    // parentNode follows the authored DOM tree and steps over shadow roots
    // via slot projection. A slotted element's visual parent is its
    // assignedSlot's parent (inside the host's shadow tree), not the host
    // itself. Without this hop, the walk skips right past #bodyContainer
    // and <dialog> and finds no scrollable ancestor at all.
    const flatParent = (current) => {
      if (current.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
        return current.host || null;
      }
      if (current.assignedSlot) {
        return current.assignedSlot.parentNode;
      }
      return current.parentNode;
    };

    let node = flatParent(target);
    while (node && node !== document && node !== window) {
      if (node.nodeType === Node.ELEMENT_NODE) {
        const { overflowY } = window.getComputedStyle(node);
        if (overflowY === 'auto' || overflowY === 'scroll') {
          const targetRect = target.getBoundingClientRect();
          const scrollerRect = node.getBoundingClientRect();
          let delta = 0;
          if (targetRect.top < scrollerRect.top) {
            delta = targetRect.top - scrollerRect.top;
          } else if (targetRect.bottom > scrollerRect.bottom) {
            delta = targetRect.bottom - scrollerRect.bottom;
          }
          if (delta !== 0) {
            node.scrollBy({
              top: delta,
              behavior: 'auto'
            });
          }
        }
      }
      node = flatParent(node);
    }
  }

  /**
   * Gets, and creates if needed, an aria-live region inside the dropdown's
   * <dialog> element. This placement is critical for two reasons:
   *
   * 1. Inside the dialog's accessible scope: dialog.showModal() makes
   *    everything outside the top-layer dialog inert, and desktop modal
   *    mode uses _setPageInert() on document.body siblings. A live region
   *    on document.body would be invisible to screen readers in both cases.
   *
   * 2. Not nested in shadow DOM: Chrome inconsistently observes aria-live
   *    mutations inside shadow DOM across machines and versions. The dialog
   *    element is only one shadow root deep (the dropdown bib's shadow DOM),
   *    which Chrome handles reliably. The calendar's own shadow DOM (nested
   *    inside the bib via slotting) is two+ levels deep and unreliable.
   *
   * @private
   * @returns {HTMLElement} The live region element.
   */
  getOrCreateLiveRegion() {
    if (this._liveRegion && this._liveRegion.isConnected) {
      return this._liveRegion;
    }

    // Access the dialog element inside the dropdown bib's shadow DOM.
    const dialog = this.dropdown?.bibContent?.shadowRoot?.querySelector('dialog');
    if (!dialog) {
      return null;
    }

    // Check if we already created one for this calendar instance.
    const regionId = `auro-calendar-live-${this._calendarInstanceId}`;
    const existing = dialog.querySelector(`#${regionId}`);
    if (existing) {
      this._liveRegion = existing;
      return existing;
    }

    const el = document.createElement('div');
    el.id = regionId;
    el.setAttribute('aria-live', 'assertive');
    el.setAttribute('aria-atomic', 'true');
    el.style.cssText = 'position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;';
    dialog.appendChild(el);

    this._liveRegion = el;
    return el;
  }

  /**
   * Removes the live region when this calendar is disconnected.
   * @private
   * @returns {void}
   */
  disconnectedCallback() {
    super.disconnectedCallback();

    // Cancel any pending announcements so they don't fire after teardown.
    if (this._announceRafId) {
      cancelAnimationFrame(this._announceRafId);
      this._announceRafId = null;
    }
    if (this._focusAnnounceTimer) {
      clearTimeout(this._focusAnnounceTimer);
      this._focusAnnounceTimer = null;
    }

    if (this._liveRegion && this._liveRegion.isConnected) {
      this._liveRegion.remove();
    }
    this._liveRegion = null;
  }

  /**
   * Announces a date selection or focus change via the live region.
   * Uses requestAnimationFrame to ensure the clear and set happen in
   * separate rendering frames, because Chrome may coalesce synchronous or
   * microtask-deferred mutations into a single accessibility tree update.
   * @private
   * @param {String} dateStr - The localized date string to announce.
   * @returns {void}
   */
  announceSelection(dateStr) {
    // Cancel any previously queued rAF announcement so a rapid
    // sequence of calls (e.g. bib open → month nav) only announces
    // the last one.
    if (this._announceRafId) {
      cancelAnimationFrame(this._announceRafId);
      this._announceRafId = null;
    }
    this._deliverAnnouncement(dateStr, 0);
  }

  /**
   * Writes `dateStr` to the live region. If the dropdown's dialog hasn't
   * mounted yet (so getOrCreateLiveRegion can't attach), retries on the
   * next animation frame up to MAX_LIVE_REGION_RETRIES instead of silently
   * dropping the announcement. The retry uses the same `_announceRafId`
   * the double-rAF below uses, so a newer announceSelection call (or
   * disconnectedCallback) cancels any in-flight retry.
   * @private
   * @param {String} dateStr - The localized date string to announce.
   * @param {Number} attempts - The number of earlier retry attempts.
   * @returns {void}
   */
  _deliverAnnouncement(dateStr, attempts) {
    const liveRegion = this.getOrCreateLiveRegion();
    if (!liveRegion) {
      const MAX_LIVE_REGION_RETRIES = 10;
      if (attempts < MAX_LIVE_REGION_RETRIES) {
        this._announceRafId = requestAnimationFrame(() => {
          this._deliverAnnouncement(dateStr, attempts + 1);
        });
      } else {
        this._announceRafId = null;
      }
      return;
    }

    // Double-rAF: clear in frame N, set in frame N+1. Chrome batches
    // accessibility tree mutations within a single animation frame, so
    // a same-frame clear+set can be coalesced into a no-op if the new
    // value matches a recently announced string. Splitting across two
    // frames guarantees Chrome sees two distinct tree states and fires
    // a new accessibility event for the content change.
    liveRegion.textContent = '';
    this._announceRafId = requestAnimationFrame(() => {
      this._announceRafId = requestAnimationFrame(() => {
        liveRegion.textContent = dateStr;
        this._announceRafId = null;
      });
    });
  }

  /**
   * Announces a date to screen readers after a 150 ms pause, so only the
   * last cell reached with the arrow keys is announced.
   * Uses the assertive live region, because VoiceOver waits for the page to
   * be idle before it reads a polite one, which never happens during
   * arrow-key navigation, so polite announcements were dropped.
   *
   * This is a documented deviation from WCAG 2.1 SC 4.1.3, which
   * prefers `polite` for status messages. See the "Documented
   * deviation" section in `components/datepicker/docs/pages/accessibility.md`.
   * @private
   * @param {String} dateStr - The localized date string to announce.
   * @returns {void}
   */
  announceFocusDebounced(dateStr) {
    if (this._focusAnnounceTimer) {
      clearTimeout(this._focusAnnounceTimer);
    }
    this._focusAnnounceTimer = setTimeout(() => {
      this.announceSelection(dateStr);
      this._focusAnnounceTimer = null;
    }, 150);
  }

  /**
   * Formats a Unix timestamp (seconds) as a localized date string for screen reader announcements.
   * @private
   * @param {String|Number} timestamp - The Unix timestamp, in seconds.
   * @returns {String} The localized date string.
   */
  formatAnnouncementDate(timestamp) {
    const date = new Date(parseInt(timestamp, 10) * 1000);
    const formatter = new Intl.DateTimeFormat(this.localeCode, {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    return formatter.format(date);
  }

  firstUpdated() {

    this.addEventListener('date-from-changed', () => {
      this.dispatchEvent(new CustomEvent('auroCalendar-dateSelected', {
        bubbles: true,
        cancelable: false,
        composed: true,
      }));
    });

    this.addEventListener('date-to-changed', () => {
      if (this.dateTo === null) {
        this.dateTo = undefined;
      }
      this.dispatchEvent(new CustomEvent('auroCalendar-dateSelected', {
        bubbles: true,
        cancelable: false,
        composed: true,
      }));
    });

    // Listen for cross-month boundary navigation events
    this.addEventListener('calendar-month-boundary', (event) => {
      this.handleMonthBoundary(event);
    });

    // Listen for cell activation events
    this.addEventListener('calendar-cell-activate', (event) => {
      this.handleCellActivate(event);
    });

    // Listen for cell focus events (SR announcements + range preview)
    this.addEventListener('calendar-cell-focused', (event) => {
      this.handleCellFocused(event);
    });
  }

  /**
   * Stores slot content the datepicker copies into the calendar, keyed by slot name.
   * @param {string} slotName - The name of the slot the content is for.
   * @param {Node} nodes - The copied slot content.
   * @returns {void}
   * @internal
   */
  injectSlot(slotName, nodes) {
    this.slots[slotName] = nodes;
  }

  updated(changedProperties) {
    if (changedProperties.has('noRange')) {
      this.noRangeChanged(this.noRange, changedProperties.get('noRange'));
    }

    if (changedProperties.has('narrow')) {
      this.dispatchEvent(new CustomEvent('narrow-changedProperties', { detail: { value: this.narrow } }));
    }

    if (changedProperties.has('locale')) {
      this.localeChanged();
    }

    if (changedProperties.has('centralDate')) {
      this.utilCal.centralDateChanged(this);
    }

    if (changedProperties.has('visible')) {
      if (this.visible) {
        // Compute the active date eagerly from data — no DOM needed.
        if (this.activeCellDate == null) { // eslint-disable-line no-eq-null, eqeqeq
          this.activeCellDate = this.computeActiveDate();
        }

        this.requestUpdate();
      } else {
        this.requestUpdate();
      }
    }

    // Announce date selection to screen readers when user clicks/selects a cell
    const isCellClick = this.datepicker?.wasCellClick || this.datepicker?.cellClickActive;

    if (changedProperties.has('dateFrom') && this.dateFrom && isCellClick) {
      const dateStr = this.formatAnnouncementDate(this.dateFrom);
      const isRange = !this.noRange;

      if (isRange) {
        const rangeLabel = this.datepicker.rangeLabelStart || 'range start';
        this.announceSelection(`${dateStr}, selected as ${rangeLabel}`);
      } else {
        this.announceSelection(`${dateStr}, selected`);
      }
    }

    if (changedProperties.has('dateTo') && this.dateTo && isCellClick) {
      const dateStr = this.formatAnnouncementDate(this.dateTo);
      const rangeLabel = this.datepicker.rangeLabelEnd || 'range end';
      this.announceSelection(`${dateStr}, selected as ${rangeLabel}`);
    }
  }

  render() {
    return html`
    <${this.bibtemplateTag}
      ?large="${this.largeFullscreenHeadline}"
      ?isFullscreen="${this.isFullscreen}"
      ?showFooter="${!this.isFullscreen && this.dropdown?.desktopModal}"
      @close-click="${this.utilCal.requestDismiss}">
      <span slot="ariaLabel.close">${this.slots["ariaLabel.bib.close"]}</span>

      ${this.slots["bib.fullscreen.headline"] ? html`<span slot="header">${this.slots["bib.fullscreen.headline"]}</span>` : ''}

      <div slot="subheader" class="mobileHeader">
        <div class="headerDateFrom">
          ${this.slots["bib.fullscreen.dateLabel"] ? html`<span class="mobileDateLabel body-xs">${this.slots["bib.fullscreen.dateLabel"]}</span>` : ''}
          ${this.slots["bib.fullscreen.fromLabel"] ? html`<span class="mobileDateLabel body-xs">${this.slots["bib.fullscreen.fromLabel"]}</span>` : ''}
          <slot name="bib.fullscreen.fromStr"></slot>
        </div>
        <div class="headerDateTo">
          ${this.slots["bib.fullscreen.toLabel"] ? html`<span class="mobileDateLabel body-xs">${this.slots["bib.fullscreen.toLabel"]}</span>` : ''}
          <slot name="bib.fullscreen.toStr"></slot>
        </div>
      </div>

      <div class="calendarWrapper">
        <div class="calendarNavButtons">
          ${this.showPrevMonthBtn ? html`
          <button tabIndex="0" class="calendarNavBtn prevMonth" aria-label="${this.datepicker?.navLabelPrevMonth || 'Previous month'}" @click="${this.handlePrevMonth}">
            ${this.util.generateIconHtml(chevronLeft)}
          </button>
          ` : undefined}
          ${this.showNextMonthBtn ? html`
          <button tabIndex="0" class="calendarNavBtn nextMonth" aria-label="${this.datepicker?.navLabelNextMonth || 'Next month'}" @click="${this.handleNextMonth}">
            ${this.util.generateIconHtml(chevronRight)}
          </button>
          ` : undefined}
        </div>
        <div id="calendarGrid" class="calendars" role="group" aria-roledescription="calendar" tabindex="0" aria-label="${this.datepicker?.calendarGridLabel}" @keydown="${this.handleGridKeyDown}" @focusin="${this.handleGridFocusIn}" @focusout="${this.handleGridFocusOut}" @calendar-month-mouseleave="${this.clearRangePreview}">
          ${this.renderAllCalendars()}
        </div>
      </div>

      <div id="calendar-live-region" aria-live="assertive" aria-atomic="true" class="sr-only"></div>

      <${this.buttonTag} slot="footer" fluid @click="${this.utilCal.requestDismiss}">Done</${this.buttonTag}>
    </${this.bibtemplateTag}>
    `;
  }
}

if (!customElements.get('auro-formkit-calendar')) {
  customElements.define('auro-formkit-calendar', AuroCalendar);
}
