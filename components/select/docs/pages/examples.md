<!-- Every select example, once each. The Examples page renders this file, and its
     examples are also shown, with more context, on the Overview, Getting started,
     Customize and Design pages. Add a new example here and to the page it belongs on. -->

## Basic

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/basic.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/basic.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

## User stories

### Multi-select

<p>Set <code>multiSelect</code> to let people select more than one option. Only one option can be <code>active</code> at a time, but people can make several options <code>selected</code> with a click, tap, or key press on each. Selecting an already selected option again deselects it.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/multi-select.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/multi-select.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

## Functions

### reset()

<p>Clears the selection and the validation state, and marks the component as not yet touched.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/reset-state.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/reset-state.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/reset-state.js) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

## Appearance

### Light vs. dark background

<p>The <code>appearance</code> attribute sets the colors to match the background behind the component. Use <code>inverse</code> on dark backgrounds and <code>default</code>, the default value, on light ones.</p>

<div class="exampleWrapper--ondark">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/appearance.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/appearance.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Custom display value

<p>The <code>displayValue</code> slot shows custom HTML content in place of the selected option's text while the bib is closed. Put the content inside each <code>&lt;auro-menuoption&gt;</code> with <code>slot="displayValue"</code>. Use it to show icons, formatted text, or other rich content in the trigger.</p>
<p>To keep showing the selected option's display value even while the bib is open, set the <code>forceDisplayValue</code> attribute on the component, which visually hides the label and value text.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/display-value.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/display-value.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Adding a reset option

<p><code>auro-select</code> has no built-in way to clear a selection from the trigger. If a user picks the wrong option on an optional field, they have no way to reset their selection.</p>
<p>Add a selectable entry at the top of the menu with whatever label fits the field, such as "None", "N/A", or "No preference". <code>value=""</code> doesn't work, because <code>auro-menu</code> treats an empty string as a clear-selection signal.</p>
<p>Use a non-empty sentinel such as <code>value="none"</code> instead, choosing one that can't collide with any real domain value. Either accept <code>"none"</code> on the backend, or coerce it in your submit handler:</p>
<pre><code>payload.suffix = payload.suffix === "none" ? "" : payload.suffix;</code></pre>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/none-option.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/none-option.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Hide checkmark indicators

<p>By default, the select component displays a checkmark next to the currently selected option. To hide the checkmark indicator, set <code>noCheckmark</code> on the select, as in the following example, or <code>nocheckmark</code> on the <code>&lt;auro-menu&gt;</code> element.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/no-checkmark.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/no-checkmark.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Fluid

<p>When the <code>fluid</code> attribute is present, the component stretches to fill the full width of its container. This is useful for form layouts where the select should fill the available space.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/fluid.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/fluid.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Flex menu width

<p>In the classic layout, the bib width matches the trigger width by default. Setting the <code>flexMenuWidth</code> attribute lets the bib size itself based on its content, which is useful when menu option text is wider than the trigger.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/flex-menu-width.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/flex-menu-width.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Match width

<p>In the emphasized and snowflake layouts, set the <code>matchWidth</code> attribute to make the bib the same width as the trigger. The classic layout always matches the trigger's width unless <code>flexMenuWidth</code> is set, so <code>matchWidth</code> has no effect there.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/match-width.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/match-width.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Placement

<p>The <code>placement</code> attribute sets where the bib opens relative to the trigger. Supported values are <code>top</code>, <code>right</code>, <code>bottom</code>, <code>left</code>, <code>bottom-start</code>, <code>top-start</code>, <code>top-end</code>, <code>right-start</code>, <code>right-end</code>, <code>bottom-end</code>, <code>left-start</code>, and <code>left-end</code>. The default value is <code>bottom-start</code>.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/placement.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/placement.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### No flip

<p>When the <code>noFlip</code> attribute is present, the bib doesn't flip to the opposite side when there isn't enough space in the specified <code>placement</code>. By default, the bib flips to stay visible within the viewport.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/no-flip.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/no-flip.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Offset

<p>The <code>offset</code> attribute sets the gap, in pixels, between the trigger element and the dropdown bib. The default value is <code>0</code>.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/offset.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/offset.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Shift

<p>When the <code>shift</code> attribute is present, the bib slides along the trigger's edge to avoid being cut off by the viewport. Use it when the bib would otherwise extend beyond the edge of the screen. It applies only in the emphasized layout.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/shift.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/shift.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Large fullscreen header

<p>When the <code>largeFullscreenHeadline</code> attribute is present, the headline in the fullscreen bib uses the larger <code>HeadingDisplay</code> style. By default, the fullscreen headline uses <code>Heading 600</code>.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/large-fullscreen-headline.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/large-fullscreen-headline.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Fullscreen breakpoint

<p>The <code>fullscreenBreakpoint</code> attribute sets the largest screen size at which the bib opens as a fullscreen dialog. Supported values are <code>xs</code>, <code>sm</code>, <code>md</code>, <code>lg</code>, <code>xl</code>, and <code>disabled</code>. The default value is <code>sm</code>.</p>
<p>When opened, the bib shows as a fullscreen dialog if the screen size is equal to or smaller than the selected breakpoint. Setting the value to <code>disabled</code> prevents the dropdown from ever entering fullscreen mode.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/fullscreen-breakpoint.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/fullscreen-breakpoint.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### CSS shadow parts

<p>CSS shadow parts let you style elements inside a web component's shadow DOM using the <code>::part()</code> pseudo-element. <code>&lt;auro-select&gt;</code> exposes the following parts.</p>
<table class="auro_table">
<thead>
<tr>
<th>Part</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr><td><code>wrapper</code></td><td>The outermost element inside the select.</td></tr>
<tr><td><code>dropdown</code></td><td>The inner dropdown element that holds the trigger and the bib.</td></tr>
<tr><td><code>dropdownTrigger</code></td><td>The trigger that shows the label and selected value. Doesn't currently match any element, so styles set on it have no effect.</td></tr>
<tr><td><code>dropdownChevron</code></td><td>The container for the arrow icon that shows whether the bib is open.</td></tr>
<tr><td><code>dropdownSize</code></td><td>A hidden element whose <code>height</code>, <code>width</code>, <code>max-height</code>, and <code>max-width</code> are copied to the bib. Applies only when the bib matches the trigger's width: in the classic layout unless <code>flexMenuWidth</code> is set, and in other layouts when <code>matchWidth</code> is set.</td></tr>
<tr><td><code>displayValue</code></td><td>The container for <code>displayValue</code> content in the trigger.</td></tr>
<tr><td><code>helpText</code></td><td>The help text or error message shown below the select.</td></tr>
</tbody>
</table>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/css-parts.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/css-parts.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

## Behavior

### Autocomplete

<p>The <code>autocomplete</code> attribute gives the browser an autofill hint for the select, such as <code>country-name</code> for a country. When set, the browser may offer saved values for the field. It doesn't currently apply in the emphasized layout.</p>
<p>This is especially useful when the select is used alongside other form fields that support autofill, creating a seamless form-filling experience.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/autocomplete.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/autocomplete.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Type-ahead

<p>Type-ahead lets a guest jump to an option by typing. As people type, the active option moves to the first option whose <strong>displayed text</strong> starts with the typed characters. This follows the <auro-hyperlink href="https://www.w3.org/WAI/ARIA/apg/patterns/listbox/">WAI-ARIA Listbox pattern</auro-hyperlink> and mirrors native HTML <code>&lt;select&gt;</code> behavior. Matching uses the shown text, not the <code>value</code> attribute.</p>
<p>The <code>typeaheadTimeoutMs</code> attribute (default <code>500</code>) sets how long typed characters keep adding to the search between keystrokes. Repeating the same character cycles through the options that start with it. When an option starts with the repeated characters themselves, such as "Aachen" for <kbd>a</kbd>, <kbd>a</kbd>, type-ahead moves to that option instead. Type-ahead skips <code>disabled</code>, <code>hidden</code>, and <code>static</code> options.</p>
<strong>Note:</strong> The <kbd>Space</kbd> key depends on context. When no type-ahead search is in progress, it opens or closes the bib, as elsewhere in <code>&lt;auro-select&gt;</code>. While a type-ahead search is in progress, it adds a space to the search instead, so multi-word options such as "San Francisco" can be matched by typing <kbd>s</kbd>, <kbd>a</kbd>, <kbd>n</kbd>, <kbd>Space</kbd>, <kbd>f</kbd>.

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/typeahead.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/typeahead.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Disable component

<p>The entire component can be disabled. A disabled component is shown in a muted style, doesn't respond to pointer events, and can't be opened, but keyboard users can still tab to it.</p>
<p>When the select is disabled, <code>auro-form</code> leaves its value out of the form data, as a native form does for disabled controls.</p>
<p class="note">
<strong>Note:</strong> When the component is both <strong>invalid</strong> and <code>disabled</code>, it can't be opened, but the error message still shows below the trigger.
</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/disabled.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/disabled.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Disable options

<p>The component may be rendered with one or more <code>disabled</code> options. When people move through the options with the keyboard or a screen reader, disabled options are skipped.</p>
<p>When people use a pointer, hovering over a disabled option is ignored, and the previous active option stays active.</p>
<p class="note">
<strong>Note:</strong> Setting the component <code>value</code> to one that matches a <code>disabled</code> or <code>static</code> option, whether through the <code>value</code> attribute or code such as <code>el.value = 'x'</code>, is rejected: <code>value</code> is cleared to <code>undefined</code>, and <code>optionSelected</code> to <code>undefined</code>, or to an empty array in <code>multiSelect</code> mode. A value matching a <code>hidden</code> option is still applied.
</p>
<p class="note">
<strong>Note:</strong> Adding <code>disabled</code> to the selected option doesn't currently clear the selection. To clear it, set the select's <code>value</code> to <code>undefined</code>.
</p>
<p class="note">
<strong>Note:</strong> Marking all options as disabled isn't supported. Disable the component instead.
</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/disabled-options.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/disabled-options.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Submenus

<p>Options may be organized into nested groups by placing additional <code>&lt;auro-menu&gt;</code> elements inside the top-level <code>&lt;auro-menu&gt;</code>. Use <code>&lt;hr&gt;</code> elements to add visual dividers between groups. Nested groups receive an indent and an <code>aria-label="submenu"</code> so that screen readers can announce the grouping.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/with-submenus.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/with-submenus.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Require selection of an option

<p>Certain use cases may require the guest to make a selection from the component to continue the intended workflow, such as submitting a form.</p>
<p>When the component is marked required:</p>
<ol>
<li>Move focus to the <code>&lt;auro-select&gt;</code> element.</li>
<li>Activate the trigger (such as with a mouse click, tap, or key press).</li>
<li>Navigate the list of options.</li>
<li>
Collapse the bib without making a selection.
<p class="note">
The component then shows the validation error. To resolve it, the guest continues with the following steps.
</p>
</li>
<li>Activate the trigger.</li>
<li>Navigate the list of options, marking any option as active.</li>
<li>
Select the active option.
<p class="note">
The component then removes the validation error.
</p>
</li>
</ol>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/required.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/required.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Force an error state

<p>The <code>error</code> attribute can be set on the select to force the component into a <code>customError</code> validity state. When defined, the component shows its error state regardless of the current selection.</p>
<p>The value of the <code>error</code> attribute is used as the validation error message displayed below the trigger. If <code>setCustomValidityCustomError</code> or <code>setCustomValidity</code> is also set, that value is used as the error message instead.</p>
<p>Removing the <code>error</code> attribute clears the forced error state and re-evaluates validation normally.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/error.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/error.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Custom validation messages

<p>The select provides several properties to customize the error messages displayed for different validation states. When a validation error occurs, the component shows the <code>setCustomValidity</code> message if it's set. Otherwise, it shows the message for the current validity state.</p>
<ul>
<li><strong><code>setCustomValidity</code>:</strong> Sets one error message to show for every validation error. When set, it replaces the state-specific messages.</li>
<li><strong><code>setCustomValidityCustomError</code>:</strong> Sets the message shown while the <code>error</code> attribute puts the component into the <code>customError</code> validity state. When it isn't set, the <code>error</code> value is the message.</li>
<li><strong><code>setCustomValidityValueMissing</code>:</strong> Sets the message shown when the component is <code>required</code> and the user leaves it empty (the <code>valueMissing</code> validity state).</li>
</ul>
<p>The priority order for error messages is: <code>setCustomValidity</code> &gt; state-specific property &gt; the <code>error</code> attribute value (for <code>customError</code>). Without any of these, the component shows its error state with no message text.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/custom-validity.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/custom-validity.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### No validation

<p>When the <code>noValidate</code> attribute is present, the component doesn't validate automatically when it loses focus or its value changes. Call <code>validate()</code> to validate it. This is useful when validation is handled externally or should only be triggered on form submission.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/no-validate.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/no-validate.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Placeholder

<p>Use the <code>placeholder</code> attribute to set placeholder text that's displayed in the trigger before a value has been selected.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/placeholder.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/placeholder.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Loading

<p>Use the <code>loading</code> attribute on <code>auro-menu</code> to display a loading state while menu options are being fetched. Fill the <code>loadingIcon</code> and <code>loadingText</code> slots inside the menu to provide visual feedback during the loading state.</p>
<p>In this example, after you choose a category, the second select loads for 5 seconds before showing its options.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/loading.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/loading.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Non-unique option values

<p>Two or more <code>auro-menuoption</code> elements may share the same <code>value</code>. This is common when the <code>value</code> represents a coarser grouping than the option label, for example, several airports that all serve the same city. The component tracks the specific option a user selects, so the correct label is displayed even when the underlying <code>value</code> is duplicated.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/duplicate-values.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/duplicate-values.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

<p>In <code>multiSelect</code> mode, options that share a <code>value</code> are tracked independently, so each can be selected and removed on its own. Selections are stored in DOM order regardless of the order in which they were chosen.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/duplicate-values-multiselect.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/duplicate-values-multiselect.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

## Design

### Colors

#### Inverse color

<p>When the component is on a dark background, set <code>appearance="inverse"</code> to invert the component colors for proper contrast and visibility.</p>

<div class="exampleWrapper--ondark">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/appearance-inverse.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/appearance-inverse.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Shape, size, and layout support

#### Emphasized layout

<p>The <code>emphasized</code> layout is only supported on light backgrounds.</p>
<p>The <code>emphasized</code> layout supports the following shapes:</p>
<ul>
<li><code>pill</code></li>
<li><code>pill-left</code></li>
<li><code>pill-right</code></li>
</ul>
<p>The <code>emphasized</code> layout supports the following sizes:</p>
<ul>
<li><code>xl</code></li>
</ul>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/emphasized/basic.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/emphasized/basic.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

#### Snowflake layout

<p>The <code>snowflake</code> layout is a one-off layout that doesn't follow the usual pattern. Use it only as shown in the following example.</p>
<p>The <code>snowflake</code> layout is only for dark backgrounds, together with <code>appearance="inverse"</code>.</p>

<div class="exampleWrapper--ondark">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/snowflake/basic.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/snowflake/basic.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>
