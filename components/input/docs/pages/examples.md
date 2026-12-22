<!-- Every input example, once each. The Examples page renders this file, and its
     examples are also shown, with more context, on the Overview, Getting started,
     Customize and Design pages. Add a new example here and to the page it belongs on. -->

## User stories

### Preset the value

<p>Sometimes you need the component to show a value when it first renders.</p>
<p>Use the <code>value</code> attribute to set an initial value. The input shows the preset value, with the label in the active position.</p>
<p>To change the value at any time, set the <code>value</code> property with JavaScript. Setting the value to <code>undefined</code> returns the input to its empty state.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/programmatic-value.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/programmatic-value.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Password input

<p>When the input has <code>type="password"</code>, the entered text is hidden by default. In the <code>classic</code> layout, once the input has a value, a show/hide button appears inside it while the user hovers over or has focus in the input, so the user can show the password as plain text.</p>
<ol>
<li>Type a value into the password input. Each character is hidden as it's entered.</li>
<li>Click or tap the visibility toggle to reveal the password as plain text</li>
<li>Click or tap the toggle again to mask the password</li>
</ol>
<p>Password inputs show built-in help text when you don't supply your own.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/password.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/password.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Enter a formatted value

<p>The component has several built-in types that format the value as the user types.</p>
<ul>
<li><strong><code>type="credit-card"</code></strong>: Formats the value as a card number, with spaces between groups of digits. Set the <code>icon</code> attribute to also show the card brand's icon.</li>
<li><strong><code>type="tel"</code></strong>: Formats the value as a phone number. The default format is <code>+1 (000) 000-0000</code>. Set the <code>format</code> attribute to use a different format.</li>
<li><strong><code>type="date"</code></strong>: Formats the value as a date. The default format comes from <code>locale</code>, such as <code>mm/dd/yyyy</code> for <code>en-US</code>. Set the <code>format</code> attribute to use any combination of <code>mm</code>, <code>dd</code>, and <code>yyyy</code> or <code>yy</code>.</li>
</ul>
<p class="note">
<strong>Note:</strong> To set your own pattern, use the <code>format</code> attribute with <auro-hyperlink href="https://imask.js.org/">IMask</auro-hyperlink> definitions: <code>0</code> for a digit, <code>a</code> for a letter, and <code>*</code> for any character.
</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/credit-card-icon.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/tel.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/month-day-year.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/credit-card-icon.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/tel.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/month-day-year.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

#### Regional date format support

<p>People around the world write dates differently. A traveler in the United States expects to see <strong>12/25/2025</strong>, while someone in Germany expects <strong>25.12.2025</strong>, and someone in Japan expects <strong>2025/12/25</strong>. Showing the wrong format causes confusion and mistakes.</p>
<p>When you set the user's region with the <code>locale</code> attribute, or with <code>data-locale</code> on a parent element, a date input shows dates in the format that looks natural to them, with no extra setup. The input handles all the formatting.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/locale-single.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/locale-single.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

## Functions

### reset()

<p>Resets the component to its initial state, clearing the value and validation state.</p>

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

### Active label

<p>Use the <code>activeLabel</code> attribute to make the label stay fixed in the active position. This applies only to the default <code>classic</code> layout; the emphasized and snowflake layouts always render the label inside the field and are unaffected.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/active-label.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/active-label.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### CSS shadow parts

<p>Use the <code>::part()</code> pseudo-element to style elements inside the component's shadow DOM. <code>&lt;auro-input&gt;</code> exposes the following parts.</p>
<table class="auro_table">
<thead>
<tr>
<th>Part</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr><td><code>wrapper</code></td><td>The field's outer box, which holds the label, value, and icons but not the help text.</td></tr>
<tr><td><code>label</code></td><td>The <code>&lt;label&gt;</code> element that holds the <code>label</code> slot.</td></tr>
<tr><td><code>helpText</code></td><td>The <code>&lt;p&gt;</code> element that holds the help text or error message.</td></tr>
<tr><td><code>input</code></td><td>The inner <code>&lt;input&gt;</code> element.</td></tr>
<tr><td><code>accentIcon</code></td><td>The icon left of the value: the card icon when <code>icon</code> is set with <code>type="credit-card"</code>, or the calendar icon when <code>type="date"</code>. Not rendered in the emphasized layouts.</td></tr>
<tr><td><code>accent-left</code></td><td>The area left of the value that holds <code>accentIcon</code>. Rendered only in the <code>classic</code> layout.</td></tr>
<tr><td><code>accent-right</code></td><td>The area right of the value that holds the error icon, the show/hide password button, and the clear button. Rendered only in the <code>classic</code> layout.</td></tr>
<tr><td><code>displayValue</code></td><td>The element that holds the <code>displayValue</code> slot content.</td></tr>
<tr><td><code>inputHelpText</code></td><td>The area below the field that holds the help text or error message.</td></tr>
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

### Display value input only

<p>Use the <code>dvInputOnly</code> attribute to keep the label visible while <code>displayValue</code> slot content is shown in place of the value. Without this attribute, the <code>displayValue</code> content hides both the label and the value.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/dv-input-only.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/dv-input-only.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Light vs. dark background

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/appearance-default.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/appearance-default.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

<div class="exampleWrapper--ondark">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/appearance-inverse.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/appearance-inverse.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Localization

#### Date formatting

<p>When <code>type="date"</code> is set, the <code>locale</code> attribute sets the date format the input uses as the user types. Setting <code>locale</code> picks the region's format from the browser's <auro-hyperlink href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl" target="_blank">Intl</auro-hyperlink> API, such as <code>mm/dd/yyyy</code> for <code>en-US</code>, <code>dd.mm.yyyy</code> for <code>de-DE</code>, and <code>yyyy/mm/dd</code> for <code>ja-JP</code>, so you don't need to set <code>format</code>.</p>
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/localization-locale.html) -->
<!-- AURO-GENERATED-CONTENT:END -->
<p>If no <code>locale</code> attribute is present, the component walks up the DOM looking for the nearest ancestor with a <code>data-locale</code> attribute; if none is found, it defaults to <code>en-US</code>.</p>
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/localization-locale-inherited.html) -->
<!-- AURO-GENERATED-CONTENT:END -->
<p>If <code>format</code> is set alongside <code>locale</code>, <code>format</code> always wins.</p>
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/localization-locale-formatted.html) -->
<!-- AURO-GENERATED-CONTENT:END -->
<p>The following live example shows several locale configurations in action:</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/locale.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/locale.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Optional flag

<p>Use the <code>optionalLabel</code> slot to replace the " (optional)" text shown after the label when the input isn't <code>required</code>.</p>
<p>To show nothing, put an empty element in the slot, such as <code>&lt;span slot="optionalLabel"&gt;&lt;/span&gt;</code>.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/optional-label.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/optional-label.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Placeholder

<p>Use the <code>placeholder</code> attribute to add a custom placeholder message within the element.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/placeholder.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/placeholder.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Simple

<p>Use the <code>simple</code> attribute to remove the field's border and background, such as when the input is placed inside the trigger of <code>auro-dropdown</code>.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/simple.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/simple.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

## Behavior

### Autocomplete

<p>Use the <code>autocomplete</code> attribute to control what the browser can suggest for autofill. At this time, only <code>autocomplete="off"</code> is supported.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/autocomplete.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/autocomplete.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Autocorrect

<p>Set the <code>autocorrect</code> attribute to <code>off</code> to stop Safari on iOS from correcting words as the user types.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/autocorrect.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/autocorrect.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Custom validation messages

#### One message for every error

<p>Use <code>setCustomValidity</code> to set one message for every kind of validation error.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/set-custom-validity.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/set-custom-validity.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

#### Range overflow

<p>Use <code>setCustomValidityRangeOverflow</code> to set the message shown when the value is above <code>max</code>.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/set-custom-validity-range-overflow.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/set-custom-validity-range-overflow.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

#### Range underflow

<p>Use <code>setCustomValidityRangeUnderflow</code> to set the message shown when the value is below <code>min</code>.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/set-custom-validity-range-underflow.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/set-custom-validity-range-underflow.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

#### Too long

<p>Use <code>setCustomValidityTooLong</code> to set the message shown when the value is longer than <code>maxlength</code>.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/set-custom-validity-too-long.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/set-custom-validity-too-long.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

#### Too short

<p>Use <code>setCustomValidityTooShort</code> to set the message shown when the value is shorter than <code>minlength</code>.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/set-custom-validity-too-short.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/set-custom-validity-too-short.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

#### Type validation

<p>Use <code>setCustomValidityForType</code> to set the message shown when the value doesn't fit the <code>type</code>, such as a badly formed email address.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/set-custom-validity-for-type.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/set-custom-validity-for-type.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

#### Value missing

<p>Use <code>setCustomValidityValueMissing</code> to set the message shown when a <code>required</code> field is left empty.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/set-custom-validity-value-missing.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/set-custom-validity-value-missing.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Disabled

<p>Use the <code>disabled</code> attribute to stop the user from interacting with the input.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/disabled.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/disabled.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Error

<p>Use the <code>error</code> attribute to show an error that stays until you remove the attribute, in place of the input's built-in validation.</p>
<p>The <code>error</code> value is the error message, unless you also set <code>setCustomValidityCustomError</code> or <code>setCustomValidity</code>, which replace it.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/error.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/error.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/error.js) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Format

<p>Use the <code>format</code> attribute to set the pattern the value is formatted to as the user types.</p>
<p>Default pattern characters:</p>
<ul>
<li><code>0</code>: a digit</li>
<li><code>a</code>: a letter</li>
<li><code>*</code>: any character</li>
</ul>
<p>See <auro-hyperlink href="https://imask.js.org/">IMask</auro-hyperlink> for more information on how to configure a mask.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/format.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/format.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Input mode

<p>Use the <code>inputmode</code> attribute to choose which on-screen keyboard mobile devices show, such as <code>tel</code> for a phone keypad. When not set, the input uses <code>numeric</code> for the <code>number</code>, <code>tel</code>, <code>credit-card</code>, and <code>date</code> types.</p>
<p class="note"><strong>Note:</strong> When you also set <code>type</code>, most browsers use <code>type</code> to choose the keyboard on mobile devices and ignore <code>inputmode</code>.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/inputmode.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/inputmode.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Max

#### Date example

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/max-date.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/max-date.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

#### Number example

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/max-number.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/max-number.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Max length

<p>Use the <code>maxlength</code> attribute to set the most characters the user can enter.</p>
<p>Use <code>setCustomValidityTooLong</code> with <code>maxlength</code> to set the error message shown when the value is too long.</p>
<p class="note"><strong>Note:</strong> Don't set <code>maxlength</code> when <code>type</code> is <code>credit-card</code>, <code>tel</code>, or <code>date</code>, because those types set their own length.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/max-length.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/max-length.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Min

#### Date example

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/min-date.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/min-date.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

#### Number example

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/min-number.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/min-number.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Min length

<p>Use the <code>minlength</code> attribute to set the fewest characters the value needs to be valid.</p>
<p>Use <code>setCustomValidityTooShort</code> with <code>minlength</code> to set the error message shown when the value is too short.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/min-length.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/min-length.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Name

<p>Use the <code>name</code> attribute to set the field name for the input. <code>auro-form</code> uses it to identify the field's value, and the input also passes it to the inner <code>&lt;input&gt;</code> element.</p>
<p>The <code>id</code> attribute identifies the element for CSS and JavaScript, while <code>name</code> identifies the input's value in the data that <code>auro-form</code> collects.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/name.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/name.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### No validation

<p>When a field is <code>required</code> but shouldn't be validated when it loses focus, use the <code>noValidate</code> attribute. Validation still runs when code sets the value or when <code>validateOnInput</code> is set.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/no-validate.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/no-validate.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Pattern

<p>Use the <code>pattern</code> attribute to set a regular expression the whole value must match. This example also sets <code>spellcheck</code> to <code>false</code>, which sets <code>autocorrect</code> to <code>off</code> and <code>autocapitalize</code> to <code>none</code>.</p>
<p>Use the <code>setCustomValidityPatternMismatch</code> attribute to set the error message shown when the value doesn't match <code>pattern</code>.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/pattern.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/pattern.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Readonly

<p>Use the <code>readonly</code> attribute to prevent the user from editing the value of the input.</p>
<p>In this example, the user can't edit the value, but the buttons set and reset it in code. A read-only input doesn't show the clear button.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/readonly.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/readonly.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/readonly.js) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Required

<p>When the field must be filled in, use the <code>required</code> attribute. It also removes the " (optional)" text after the label.</p>
<p>When a required field is empty, <code>validity</code> is <code>valueMissing</code>. Use the <code>setCustomValidityValueMissing</code> attribute to change the error message for this case.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/required.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/required.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Type

#### Credit card

<p>Use the <code>type="credit-card"</code> attribute for a credit card formatted input.</p>
<p>A <code>type="credit-card"</code> input shows built-in help text when you don't supply your own.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/credit-card.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/credit-card.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

#### Date

<p>Use the <code>type="date"</code> attribute for a date formatted input. The default date format comes from <code>locale</code>, such as <code>mm/dd/yyyy</code> for <code>en-US</code>.</p>
<p>Use the <code>format</code> attribute to combine <code>mm</code>, <code>dd</code>, and <code>yyyy</code> or <code>yy</code> in any order.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/year-month-day.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/year-month-day.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/month-year.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/month-year.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/day.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/day.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

#### Email

<p>Use the <code>type="email"</code> attribute for an email address. When the value isn't a valid email address, the input shows a built-in error message, unless you set <code>setCustomValidityForType</code>.</p>
<p>A <code>type="email"</code> input also shows built-in help text when you don't supply your own.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/email.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/email.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

#### Number

<p>Use the <code>type="number"</code> attribute for a number, such as a count of passengers. It shows a numeric keyboard on mobile devices.</p>
<p>Use the <code>number</code> type only for numbers people count or step through, not for numbers such as card or account numbers. The input doesn't currently mark decimal values as invalid. See <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/number">MDN Web Docs</a> for more information.</p>
<p class="note"><strong>Note:</strong> The input sets <code>inputmode="numeric"</code> for <code>type="number"</code> when you don't set <code>inputmode</code>, for the best mobile experience.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/number.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/number.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

#### Phone number

<p>Use the <code>type="tel"</code> attribute for a phone number formatted input. The default format is <code>+1 (000) 000-0000</code>.</p>
<p class="note"><strong>Note:</strong> Use <code>type="tel"</code> with <code>inputmode="tel"</code> for the best mobile experience. Without <code>inputmode</code>, the input uses <code>numeric</code>.</p>
<p>Use the <code>format</code> attribute to set a custom phone number format.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/tel-format.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/tel-format.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Validate on input

<p>Use the <code>validateOnInput</code> attribute to validate the value as the user types, not only when the input loses focus. Use it with <code>pattern</code> when the user needs feedback before leaving the field.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/validate-on-input.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/validate-on-input.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

## Swapping values between inputs

<p>This example uses a JavaScript function attached to an <code>auro-button</code> component's <code>click</code> event to swap the values of two <code>auro-input</code> elements, such as the departure and arrival airports in a flight search form.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/swap-value.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/swap-value.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/swap-value.js) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

## Design

### Shape, size, and layout support

#### Classic layout

<p>The <code>classic</code> layout is the default for <code>auro-input</code>, so you don't need to set anything to get this look.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/basic.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/basic.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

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

<div class="exampleWrapper--ondark">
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
<p>Use the <code>snowflake</code> layout only on dark backgrounds, with <code>appearance="inverse"</code>.</p>

<div class="exampleWrapper--ondark">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/snowflake/basic.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/snowflake/basic.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>
