<!-- Every form example, once each. The Examples page renders this file, and its
     examples are also shown, with more context, on the Overview, Getting started,
     Customize and Design pages. Add a new example here and to the page it belongs on. -->

## Basic

<p>The smallest working form needs one named <code>auro-input</code>. Add an <code>auro-button</code> with <code>type="submit"</code> so users can submit it.</p>
<p><code>auro-form</code> runs <code>submit()</code> when someone clicks a <code>button</code> or <code>auro-button</code> with <code>type="submit"</code> inside it.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/basic.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/basic.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

## Property and attribute examples

### Disabled fields

<p>When a child form element has the <code>disabled</code> attribute:</p>
<ul>
<li>The form leaves its <code>name</code> out of <code>form.value</code> and the <code>submit</code> event's <code>detail.value</code>, even if the element has a value.</li>
<li>It doesn't contribute to <code>validity</code>, so a disabled <code>required</code> field doesn't block submission.</li>
<li>A disabled field that still holds its starting value, the value it had when the form first found it, doesn't set <code>isInitialState</code> to <code>false</code>. A field the user edited before it became disabled still sets it to <code>false</code>, because disabling a field doesn't clear its edits, as with the HTML dirty value flag.</li>
</ul>
<p>In the example below, the Mileage Plan number is preset and disabled. Fill in the remaining required fields and submit the form. The output region below the form shows the contents of the <code>submit</code> event's <code>detail.value</code>. Only <code>firstName</code> and <code>lastName</code> appear, and the form leaves out <code>loyaltyNumber</code> even though the field has a value. The "Behavior changes in v6" section of the form's Customize page has the full set of migration notes, including how to send a value that the user can't edit.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/disabled.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/disabled.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Disabling a field after user edits

<p>When a field becomes disabled <em>after</em> the user edits it, the form still leaves its value out of <code>form.value</code>, validation, and the <code>submit</code> event, but <code>isInitialState</code> stays <code>false</code> and the reset button stays on. Type in the field below, then click "Disable field" to see this. Submit to see the form's current <code>value</code> and <code>isInitialState</code>.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/disabled-after-edit.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/disabled-after-edit.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

## Slot examples

### Default slot

<p>The <code>default</code> slot accepts Auro form elements, such as <code>auro-input</code>, <code>auro-select</code>, <code>auro-datepicker</code>, and <code>auro-counter-group</code>, as well as any HTML elements for layout and structure.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/complex.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/complex.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/complex.js) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

## Common usage patterns

### Column layout

<p>Use CSS Grid or Flexbox to arrange form elements in columns.</p>

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/column-layout.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/column-layout.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>
