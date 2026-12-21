<!-- Every dropdown example, once each. The Examples page renders this file, and its
     examples are also shown, with more context, on the Overview, Getting started,
     Customize and Design pages. Add a new example here and to the page it belongs on. -->

## User stories

### Text trigger

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/basic.html) -->
<!-- The below content is automatically added from ./../apiExamples/basic.html -->
<auro-dropdown>
    Seattle (SEA) to Anchorage (ANC), departs 8:15 AM
<div slot="trigger">
      Flight details
</div>
</auro-dropdown>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/basic.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/basic.html -->

<pre class="language-html"><code class="language-html">&lt;auro-dropdown&gt;
  Seattle (SEA) to Anchorage (ANC), departs 8:15 AM
  &lt;div slot="trigger"&gt;
    Flight details
  &lt;/div&gt;
&lt;/auro-dropdown&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Icon trigger

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/basic-icon.html) -->
<!-- The below content is automatically added from ./../apiExamples/basic-icon.html -->
<auro-dropdown>
    Seattle (SEA) to Anchorage (ANC), departs 8:15 AM
<div slot="trigger">
<auro-icon
        category="interface"
        name="arrow-down">Show flight details</auro-icon>
</div>
</auro-dropdown>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/basic-icon.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/basic-icon.html -->

<pre class="language-html"><code class="language-html">&lt;auro-dropdown&gt;
  Seattle (SEA) to Anchorage (ANC), departs 8:15 AM
  &lt;div slot="trigger"&gt;
    &lt;auro-icon
      category="interface"
      name="arrow-down"&gt;Show flight details&lt;/auro-icon&gt;
  &lt;/div&gt;
&lt;/auro-dropdown&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Button trigger

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/basic-button.html) -->
<!-- The below content is automatically added from ./../apiExamples/basic-button.html -->
<auro-dropdown>
    Seattle (SEA) to Anchorage (ANC), departs 8:15 AM
<div slot="trigger">
<auro-button>
        Flight details
</auro-button>
</div>
</auro-dropdown>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/basic-button.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/basic-button.html -->

<pre class="language-html"><code class="language-html">&lt;auro-dropdown&gt;
  Seattle (SEA) to Anchorage (ANC), departs 8:15 AM
  &lt;div slot="trigger"&gt;
    &lt;auro-button&gt;
      Flight details
    &lt;/auro-button&gt;
  &lt;/div&gt;
&lt;/auro-dropdown&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## Slots

### Help text

<p>Content in the <code>helpText</code> slot appears below the trigger, aligned to the left, or centered in the <code>snowflake</code> layout.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/help-text.html) -->
<!-- The below content is automatically added from ./../apiExamples/help-text.html -->
<auro-dropdown>
    Seattle (SEA) to Anchorage (ANC), departs 8:15 AM
<span slot="helpText">
      Times are local to each airport
</span>
<div slot="trigger">
      Flight details
</div>
</auro-dropdown>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/help-text.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/help-text.html -->

<pre class="language-html"><code class="language-html">&lt;auro-dropdown&gt;
  Seattle (SEA) to Anchorage (ANC), departs 8:15 AM
  &lt;span slot="helpText"&gt;
    Times are local to each airport
  &lt;/span&gt;
  &lt;div slot="trigger"&gt;
    Flight details
  &lt;/div&gt;
&lt;/auro-dropdown&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## Functions

### show()

<p>Use the <code>show()</code> method to programmatically open the dropdown.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/programmatically-show.html) -->
<!-- The below content is automatically added from ./../apiExamples/programmatically-show.html -->
<auro-input id="showExampleTriggerInput" required>
<span slot="label">Enter a value to show the dropdown</span>
</auro-input>
<br />
<auro-dropdown id="showMethodExample" layout="classic" shape="classic" size="lg">
<p>
      Seattle (SEA) to Anchorage (ANC), departs 8:15 AM
</p>
<span slot="trigger">Flight details</span>
</auro-dropdown>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/programmatically-show.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/programmatically-show.html -->

<pre class="language-html"><code class="language-html">&lt;auro-input id="showExampleTriggerInput" required&gt;
  &lt;span slot="label"&gt;Enter a value to show the dropdown&lt;/span&gt;
&lt;/auro-input&gt;
&lt;br /&gt;
&lt;auro-dropdown id="showMethodExample" layout="classic" shape="classic" size="lg"&gt;
  &lt;p&gt;
    Seattle (SEA) to Anchorage (ANC), departs 8:15 AM
  &lt;/p&gt;
  &lt;span slot="trigger"&gt;Flight details&lt;/span&gt;
&lt;/auro-dropdown&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/programmatically-show.js) -->
<!-- The below code snippet is automatically added from ./../apiExamples/programmatically-show.js -->

<pre class="language-js"><code class="language-js">export function showExample() {
  const triggerInput = document.querySelector('#showExampleTriggerInput');
  const dropdownElem = document.querySelector('#showMethodExample');
&#10;  triggerInput.addEventListener('keydown', () =&gt; {
    dropdownElem.show();
  });
}</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### hide()

<p>Use the <code>hide()</code> method to programmatically close the dropdown.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/programmatically-hide.html) -->
<!-- The below content is automatically added from ./../apiExamples/programmatically-hide.html -->
<auro-dropdown id="hideExample" layout="classic" shape="classic" size="lg">
<p>
      Seattle (SEA) to Anchorage (ANC), departs 8:15 AM
</p>
<div style="padding: var(--ds-size-150);">
<auro-button id="hideExampleBtn">
        Hide dropdown
</auro-button>
</div>
<span slot="trigger">
      Flight details
</span>
</auro-dropdown>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/programmatically-hide.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/programmatically-hide.html -->

<pre class="language-html"><code class="language-html">&lt;auro-dropdown id="hideExample" layout="classic" shape="classic" size="lg"&gt;
  &lt;p&gt;
    Seattle (SEA) to Anchorage (ANC), departs 8:15 AM
  &lt;/p&gt;
  &lt;div style="padding: var(--ds-size-150);"&gt;
    &lt;auro-button id="hideExampleBtn"&gt;
      Hide dropdown
    &lt;/auro-button&gt;
  &lt;/div&gt;
  &lt;span slot="trigger"&gt;
    Flight details
  &lt;/span&gt;
&lt;/auro-dropdown&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/programmatically-hide.js) -->
<!-- The below code snippet is automatically added from ./../apiExamples/programmatically-hide.js -->

<pre class="language-js"><code class="language-js">export function hideExample() {
  const btn = document.querySelector('#hideExampleBtn');
  const dropdown = document.querySelector('#hideExample');
&#10;  btn.addEventListener('click', () =&gt; {
    dropdown.hide();
  });
}</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## Appearance

### Light vs. dark background

<p>The <code>appearance</code> attribute sets the colors for the background the dropdown sits on. Use <code>inverse</code> on dark backgrounds and <code>default</code>, the default value, everywhere else.</p>
<div class="exampleWrapper--ondark" aria-hidden>
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/appearance-inverse.html) -->
<!-- The below content is automatically added from ./../apiExamples/appearance-inverse.html -->
<auro-dropdown appearance="inverse">
    Seattle (SEA) to Anchorage (ANC), departs 8:15 AM
<div slot="trigger">
      Flight details
</div>
</auro-dropdown>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/appearance-inverse.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/appearance-inverse.html -->

<pre class="language-html"><code class="language-html">&lt;auro-dropdown appearance="inverse"&gt;
  Seattle (SEA) to Anchorage (ANC), departs 8:15 AM
  &lt;div slot="trigger"&gt;
    Flight details
  &lt;/div&gt;
&lt;/auro-dropdown&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Tokens

<p>Restyle the component by overriding the following CSS custom properties (design tokens).</p>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../src/styles/tokens.scss) -->
<!-- The below code snippet is automatically added from ./../src/styles/tokens.scss -->

<pre class="language-scss"><code class="language-scss">@use "@aurodesignsystem/design-tokens/dist/themes/alaska/SCSSVariables--alaska" as v;
@use "@aurodesignsystem/design-tokens/dist/legacy/auro-classic/SCSSVariables" as vac;
&#10;:host(:not([ondark])),
:host(:not([appearance="inverse"])) {
  --ds-auro-dropdown-label-text-color: var(--ds-basic-color-texticon-muted, #{v.$ds-basic-color-texticon-muted});
  --ds-auro-dropdown-trigger-background-color: var(--ds-basic-color-surface-default, #{v.$ds-basic-color-surface-default});
  --ds-auro-dropdown-trigger-hover-background-color: var(--ds-basic-color-surface-default, #{v.$ds-basic-color-surface-default});
  --ds-auro-dropdown-trigger-container-color: var(--ds-basic-color-surface-default, #{v.$ds-basic-color-surface-default});
  --ds-auro-dropdown-trigger-border-color: var(--ds-basic-color-border-bold, #{v.$ds-basic-color-border-bold});
  --ds-auro-dropdown-trigger-outline-color: transparent;
  --ds-auro-dropdown-trigger-text-color: var(--ds-basic-color-texticon-default, #{v.$ds-basic-color-texticon-default});
  --ds-auro-dropdownbib-boxshadow-color: var(--ds-elevation-200, #{vac.$ds-elevation-200});
  --ds-auro-dropdownbib-background-color: var(--ds-basic-color-surface-default, #{v.$ds-basic-color-surface-default});
  --ds-auro-dropdownbib-container-color: var(--ds-basic-color-surface-default, #{v.$ds-basic-color-surface-default});
  --ds-auro-dropdownbib-text-color: var(--ds-basic-color-texticon-default, #{v.$ds-basic-color-texticon-default});
}
&#10;:host([ondark]),
:host([appearance="inverse"]) {
  --ds-auro-dropdown-label-text-color: var(--ds-basic-color-texticon-inverse-muted, #{v.$ds-basic-color-texticon-inverse-muted});
  --ds-auro-dropdown-trigger-background-color: var(--ds-advanced-color-shared-background-inverse, #{v.$ds-advanced-color-shared-background-inverse});
  --ds-auro-dropdown-trigger-hover-background-color: var(--ds-advanced-color-shared-background-inverse, #{v.$ds-advanced-color-shared-background-inverse});
  --ds-auro-dropdown-trigger-container-color: var(--ds-advanced-color-shared-background-inverse, #{v.$ds-advanced-color-shared-background-inverse});
  --ds-auro-dropdown-trigger-border-color: var(--ds-basic-color-border-inverse, #{v.$ds-basic-color-border-inverse});
  --ds-auro-dropdown-trigger-outline-color: transparent;
  --ds-auro-dropdown-trigger-text-color: var(--ds-basic-color-texticon-inverse, #{v.$ds-basic-color-texticon-inverse});
  --ds-auro-dropdownbib-boxshadow-color: var(--ds-elevation-200, #{vac.$ds-elevation-200});
  --ds-auro-dropdownbib-background-color: var(--ds-advanced-color-shared-background-inverse, #{v.$ds-advanced-color-shared-background-inverse});
  --ds-auro-dropdownbib-container-color: var(--ds-advanced-color-shared-background-inverse, #{v.$ds-advanced-color-shared-background-inverse});
  --ds-auro-dropdownbib-text-color: var(--ds-basic-color-texticon-inverse, #{v.$ds-basic-color-texticon-inverse});
}</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/custom-tokens.html) -->
<!-- The below content is automatically added from ./../apiExamples/custom-tokens.html -->
<style>
    #customTokensDropdown {
      --ds-auro-dropdown-label-text-color: #5b1a6e;
      --ds-auro-dropdown-trigger-background-color: #e8d5f5;
      --ds-auro-dropdown-trigger-hover-background-color: #d4b8e8;
      --ds-auro-dropdown-trigger-container-color: #f3eaf8;
      --ds-auro-dropdown-trigger-border-color: #7b2d8e;
      --ds-auro-dropdown-trigger-outline-color: #c9a4db;
      --ds-auro-dropdown-trigger-text-color: #7b2d8e;
      --ds-auro-dropdownbib-boxshadow-color: rgba(123, 45, 142, 0.3);
      --ds-auro-dropdownbib-background-color: #f3eaf8;
      --ds-auro-dropdownbib-container-color: #f3eaf8;
      --ds-auro-dropdownbib-text-color: #5b1a6e;
    }
</style>
<auro-dropdown id="customTokensDropdown" layout="classic" shape="classic" size="lg" chevron>
<div style="padding: var(--ds-size-150);">
      Seattle (SEA) to Anchorage (ANC), departs 8:15 AM
</div>
<span slot="helpText">Times are local to each airport</span>
<div slot="trigger">
      Flight details
</div>
</auro-dropdown>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/custom-tokens.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/custom-tokens.html -->

<pre class="language-html"><code class="language-html">&lt;style&gt;
  #customTokensDropdown {
    --ds-auro-dropdown-label-text-color: #5b1a6e;
    --ds-auro-dropdown-trigger-background-color: #e8d5f5;
    --ds-auro-dropdown-trigger-hover-background-color: #d4b8e8;
    --ds-auro-dropdown-trigger-container-color: #f3eaf8;
    --ds-auro-dropdown-trigger-border-color: #7b2d8e;
    --ds-auro-dropdown-trigger-outline-color: #c9a4db;
    --ds-auro-dropdown-trigger-text-color: #7b2d8e;
    --ds-auro-dropdownbib-boxshadow-color: rgba(123, 45, 142, 0.3);
    --ds-auro-dropdownbib-background-color: #f3eaf8;
    --ds-auro-dropdownbib-container-color: #f3eaf8;
    --ds-auro-dropdownbib-text-color: #5b1a6e;
  }
&lt;/style&gt;
&lt;auro-dropdown id="customTokensDropdown" layout="classic" shape="classic" size="lg" chevron&gt;
  &lt;div style="padding: var(--ds-size-150);"&gt;
    Seattle (SEA) to Anchorage (ANC), departs 8:15 AM
  &lt;/div&gt;
  &lt;span slot="helpText"&gt;Times are local to each airport&lt;/span&gt;
  &lt;div slot="trigger"&gt;
    Flight details
  &lt;/div&gt;
&lt;/auro-dropdown&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### CSS shadow parts

<p>The following CSS shadow parts are available for styling:</p>
<table>
<thead>
<tr>
<th>Part</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>chevron</code></td>
<td>The container for the icon that shows whether the bib is open. Exists only when <code>chevron</code> is set.</td>
</tr>
<tr>
<td><code>helpText</code></td>
<td>The help text container. Not currently rendered, so styles set on it have no effect; style the content in the <code>helpText</code> slot instead.</td>
</tr>
<tr>
<td><code>size</code></td>
<td>A hidden sizing element whose <code>width</code>, <code>height</code>, <code>max-width</code>, and <code>max-height</code> are copied to the bib. Applies only when <code>matchWidth</code> is set.</td>
</tr>
<tr>
<td><code>trigger</code></td>
<td>The trigger content container. Not currently rendered, so styles set on it have no effect; use <code>wrapper</code> instead.</td>
</tr>
<tr>
<td><code>wrapper</code></td>
<td>The trigger wrapper element surrounding the trigger content and chevron.</td>
</tr>
</tbody>
</table>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/css-parts.html) -->
<!-- The below content is automatically added from ./../apiExamples/css-parts.html -->
<style>
    #cssPartsDropdown::part(wrapper) {
      border: 2px dashed #7b2d8e;
      border-radius: 8px;
      padding: var(--ds-size-100);
    }
    #cssPartsDropdown::part(chevron) {
      color: #7b2d8e;
    }
    #cssPartsDropdown::part(size) {
      max-height: 200px;
    }
</style>
<auro-dropdown id="cssPartsDropdown" layout="classic" shape="classic" size="lg" chevron matchWidth>
<div style="padding: var(--ds-size-150);">
      Seattle (SEA) to Anchorage (ANC), departs 8:15 AM
</div>
<span slot="helpText">Times are local to each airport</span>
<div slot="trigger">
      Flight details
</div>
</auro-dropdown>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/css-parts.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/css-parts.html -->

<pre class="language-html"><code class="language-html">&lt;style&gt;
  #cssPartsDropdown::part(wrapper) {
    border: 2px dashed #7b2d8e;
    border-radius: 8px;
    padding: var(--ds-size-100);
  }
  #cssPartsDropdown::part(chevron) {
    color: #7b2d8e;
  }
  #cssPartsDropdown::part(size) {
    max-height: 200px;
  }
&lt;/style&gt;
&lt;auro-dropdown id="cssPartsDropdown" layout="classic" shape="classic" size="lg" chevron matchWidth&gt;
  &lt;div style="padding: var(--ds-size-150);"&gt;
    Seattle (SEA) to Anchorage (ANC), departs 8:15 AM
  &lt;/div&gt;
  &lt;span slot="helpText"&gt;Times are local to each airport&lt;/span&gt;
  &lt;div slot="trigger"&gt;
    Flight details
  &lt;/div&gt;
&lt;/auro-dropdown&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Bib position

<p>Customize bib position with <code>placement</code>, <code>offset</code>, <code>noFlip</code>, and <code>shift</code> attributes.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/floater-config.html) -->
<!-- The below content is automatically added from ./../apiExamples/floater-config.html -->
<style>
    .floaterConfigDropdown::part(size) {
      max-height: 200px;
    }
</style>
<div>
<auro-dropdown class="floaterConfigDropdown" layout="classic" shape="classic" size="lg" chevron matchWidth placement="bottom-end" offset="20" noFlip>
<div>
<p>
<strong>Changes:</strong> You can change this ticket any time before departure. If your new flight costs more, you pay the difference in fare. If it costs less, the difference goes back to you as credit for a future trip.
</p>
<p>
<strong>Cancellations:</strong> If you cancel before departure, the full value of your ticket stays available as credit. Use the credit to book a new trip for yourself or someone else on your reservation.
</p>
<p>
<strong>Baggage:</strong> Carry-on bags must fit in the overhead bin or under the seat in front of you. Checked bag fees depend on your route, fare, and status, and are shown before you pay.
</p>
</div>
<div slot="trigger">
        Fare rules
</div>
<span slot="helpText">Uses <code>placement="bottom-end"</code>, <code>offset="20"</code>, and <code>noFlip</code></span>
</auro-dropdown>
</div>
<div>
<auro-dropdown class="floaterConfigDropdown" layout="classic" shape="classic" size="lg" chevron matchWidth placement="bottom-end" offset="20">
<div>
<p>
<strong>Changes:</strong> You can change this ticket any time before departure. If your new flight costs more, you pay the difference in fare. If it costs less, the difference goes back to you as credit for a future trip.
</p>
<p>
<strong>Cancellations:</strong> If you cancel before departure, the full value of your ticket stays available as credit. Use the credit to book a new trip for yourself or someone else on your reservation.
</p>
<p>
<strong>Baggage:</strong> Carry-on bags must fit in the overhead bin or under the seat in front of you. Checked bag fees depend on your route, fare, and status, and are shown before you pay.
</p>
</div>
<div slot="trigger">
        Fare rules
</div>
<div slot="helpText">
        Uses <code>placement="bottom-end"</code> and <code>offset="20"</code>, and flips when there isn't room
</div>
</auro-dropdown>
</div>
<div>
<auro-dropdown class="floaterConfigDropdown" layout="classic" shape="classic" size="lg" chevron matchWidth noFlip placement="right" offset="20">
<div>
<p>
<strong>Changes:</strong> You can change this ticket any time before departure. If your new flight costs more, you pay the difference in fare. If it costs less, the difference goes back to you as credit for a future trip.
</p>
<p>
<strong>Cancellations:</strong> If you cancel before departure, the full value of your ticket stays available as credit. Use the credit to book a new trip for yourself or someone else on your reservation.
</p>
<p>
<strong>Baggage:</strong> Carry-on bags must fit in the overhead bin or under the seat in front of you. Checked bag fees depend on your route, fare, and status, and are shown before you pay.
</p>
</div>
<div slot="trigger">
        Fare rules
</div>
<div slot="helpText">
        Uses <code>placement="right"</code>, <code>offset="20"</code>, and <code>noFlip</code>
</div>
</auro-dropdown>
</div>
<div>
<auro-dropdown class="floaterConfigDropdown" layout="classic" shape="classic" size="lg" chevron matchWidth noFlip placement="bottom-start" shift offset="20">
<div>
<p>
<strong>Changes:</strong> You can change this ticket any time before departure. If your new flight costs more, you pay the difference in fare. If it costs less, the difference goes back to you as credit for a future trip.
</p>
<p>
<strong>Cancellations:</strong> If you cancel before departure, the full value of your ticket stays available as credit. Use the credit to book a new trip for yourself or someone else on your reservation.
</p>
<p>
<strong>Baggage:</strong> Carry-on bags must fit in the overhead bin or under the seat in front of you. Checked bag fees depend on your route, fare, and status, and are shown before you pay.
</p>
</div>
<div slot="trigger">
        Fare rules
</div>
<div slot="helpText">
        Uses <code>placement="bottom-start"</code>, <code>offset="20"</code>, <code>shift</code>, and <code>noFlip</code>
</div>
</auro-dropdown>
</div>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/floater-config.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/floater-config.html -->

<pre class="language-html"><code class="language-html">&lt;style&gt;
  .floaterConfigDropdown::part(size) {
    max-height: 200px;
  }
&lt;/style&gt;
&lt;div&gt;
  &lt;auro-dropdown class="floaterConfigDropdown" layout="classic" shape="classic" size="lg" chevron matchWidth placement="bottom-end" offset="20" noFlip&gt;
    &lt;div&gt;
      &lt;p&gt;
        &lt;strong&gt;Changes:&lt;/strong&gt; You can change this ticket any time before departure. If your new flight costs more, you pay the difference in fare. If it costs less, the difference goes back to you as credit for a future trip.
      &lt;/p&gt;
      &lt;p&gt;
        &lt;strong&gt;Cancellations:&lt;/strong&gt; If you cancel before departure, the full value of your ticket stays available as credit. Use the credit to book a new trip for yourself or someone else on your reservation.
      &lt;/p&gt;
      &lt;p&gt;
        &lt;strong&gt;Baggage:&lt;/strong&gt; Carry-on bags must fit in the overhead bin or under the seat in front of you. Checked bag fees depend on your route, fare, and status, and are shown before you pay.
      &lt;/p&gt;
    &lt;/div&gt;
    &lt;div slot="trigger"&gt;
      Fare rules
    &lt;/div&gt;
    &lt;span slot="helpText"&gt;Uses &lt;code&gt;placement="bottom-end"&lt;/code&gt;, &lt;code&gt;offset="20"&lt;/code&gt;, and &lt;code&gt;noFlip&lt;/code&gt;&lt;/span&gt;
  &lt;/auro-dropdown&gt;
&lt;/div&gt;
&#10;&lt;div&gt;
  &lt;auro-dropdown class="floaterConfigDropdown" layout="classic" shape="classic" size="lg" chevron matchWidth placement="bottom-end" offset="20"&gt;
    &lt;div&gt;
      &lt;p&gt;
        &lt;strong&gt;Changes:&lt;/strong&gt; You can change this ticket any time before departure. If your new flight costs more, you pay the difference in fare. If it costs less, the difference goes back to you as credit for a future trip.
      &lt;/p&gt;
      &lt;p&gt;
        &lt;strong&gt;Cancellations:&lt;/strong&gt; If you cancel before departure, the full value of your ticket stays available as credit. Use the credit to book a new trip for yourself or someone else on your reservation.
      &lt;/p&gt;
      &lt;p&gt;
        &lt;strong&gt;Baggage:&lt;/strong&gt; Carry-on bags must fit in the overhead bin or under the seat in front of you. Checked bag fees depend on your route, fare, and status, and are shown before you pay.
      &lt;/p&gt;
    &lt;/div&gt;
    &lt;div slot="trigger"&gt;
      Fare rules
    &lt;/div&gt;
    &lt;div slot="helpText"&gt;
      Uses &lt;code&gt;placement="bottom-end"&lt;/code&gt; and &lt;code&gt;offset="20"&lt;/code&gt;, and flips when there isn't room
    &lt;/div&gt;
  &lt;/auro-dropdown&gt;
&lt;/div&gt;
&#10;&lt;div&gt;
  &lt;auro-dropdown class="floaterConfigDropdown" layout="classic" shape="classic" size="lg" chevron matchWidth noFlip placement="right" offset="20"&gt;
    &lt;div&gt;
      &lt;p&gt;
        &lt;strong&gt;Changes:&lt;/strong&gt; You can change this ticket any time before departure. If your new flight costs more, you pay the difference in fare. If it costs less, the difference goes back to you as credit for a future trip.
      &lt;/p&gt;
      &lt;p&gt;
        &lt;strong&gt;Cancellations:&lt;/strong&gt; If you cancel before departure, the full value of your ticket stays available as credit. Use the credit to book a new trip for yourself or someone else on your reservation.
      &lt;/p&gt;
      &lt;p&gt;
        &lt;strong&gt;Baggage:&lt;/strong&gt; Carry-on bags must fit in the overhead bin or under the seat in front of you. Checked bag fees depend on your route, fare, and status, and are shown before you pay.
      &lt;/p&gt;
    &lt;/div&gt;
    &lt;div slot="trigger"&gt;
      Fare rules
    &lt;/div&gt;
    &lt;div slot="helpText"&gt;
      Uses &lt;code&gt;placement="right"&lt;/code&gt;, &lt;code&gt;offset="20"&lt;/code&gt;, and &lt;code&gt;noFlip&lt;/code&gt;
    &lt;/div&gt;
  &lt;/auro-dropdown&gt;
&lt;/div&gt;
&#10;&lt;div&gt;
  &lt;auro-dropdown class="floaterConfigDropdown" layout="classic" shape="classic" size="lg" chevron matchWidth noFlip placement="bottom-start" shift offset="20"&gt;
    &lt;div&gt;
      &lt;p&gt;
        &lt;strong&gt;Changes:&lt;/strong&gt; You can change this ticket any time before departure. If your new flight costs more, you pay the difference in fare. If it costs less, the difference goes back to you as credit for a future trip.
      &lt;/p&gt;
      &lt;p&gt;
        &lt;strong&gt;Cancellations:&lt;/strong&gt; If you cancel before departure, the full value of your ticket stays available as credit. Use the credit to book a new trip for yourself or someone else on your reservation.
      &lt;/p&gt;
      &lt;p&gt;
        &lt;strong&gt;Baggage:&lt;/strong&gt; Carry-on bags must fit in the overhead bin or under the seat in front of you. Checked bag fees depend on your route, fare, and status, and are shown before you pay.
      &lt;/p&gt;
    &lt;/div&gt;
    &lt;div slot="trigger"&gt;
      Fare rules
    &lt;/div&gt;
    &lt;div slot="helpText"&gt;
      Uses &lt;code&gt;placement="bottom-start"&lt;/code&gt;, &lt;code&gt;offset="20"&lt;/code&gt;, &lt;code&gt;shift&lt;/code&gt;, and &lt;code&gt;noFlip&lt;/code&gt;
    &lt;/div&gt;
  &lt;/auro-dropdown&gt;
&lt;/div&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Fullscreen breakpoint

<p>Set <code>fullscreenBreakpoint</code> to the screen width, such as <code>sm</code>, at or below which the open bib fills the screen. When it isn't set, or is set to <code>disabled</code>, the bib never goes fullscreen.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/fullscreen-breakpoint.html) -->
<!-- The below content is automatically added from ./../apiExamples/fullscreen-breakpoint.html -->
<auro-dropdown id="fullscreen" fullscreenBreakpoint="sm" layout="classic" shape="classic" size="lg" chevron>
<div>
<p>
<strong>Changes:</strong> You can change this ticket any time before departure. If your new flight costs more, you pay the difference in fare. If it costs less, the difference goes back to you as credit for a future trip.
</p>
<p>
<strong>Cancellations:</strong> If you cancel before departure, the full value of your ticket stays available as credit. Use the credit to book a new trip for yourself or someone else on your reservation.
</p>
<p>
<strong>Baggage:</strong> Carry-on bags must fit in the overhead bin or under the seat in front of you. Checked bag fees depend on your route, fare, and status, and are shown before you pay.
</p>
</div>
<auro-button id="fullscreenButton">
      Dismiss dropdown
</auro-button>
<div slot="trigger">
      Fare rules
</div>
</auro-dropdown>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/fullscreen-breakpoint.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/fullscreen-breakpoint.html -->

<pre class="language-html"><code class="language-html">&lt;auro-dropdown id="fullscreen" fullscreenBreakpoint="sm" layout="classic" shape="classic" size="lg" chevron&gt;
  &lt;div&gt;
    &lt;p&gt;
      &lt;strong&gt;Changes:&lt;/strong&gt; You can change this ticket any time before departure. If your new flight costs more, you pay the difference in fare. If it costs less, the difference goes back to you as credit for a future trip.
    &lt;/p&gt;
    &lt;p&gt;
      &lt;strong&gt;Cancellations:&lt;/strong&gt; If you cancel before departure, the full value of your ticket stays available as credit. Use the credit to book a new trip for yourself or someone else on your reservation.
    &lt;/p&gt;
    &lt;p&gt;
      &lt;strong&gt;Baggage:&lt;/strong&gt; Carry-on bags must fit in the overhead bin or under the seat in front of you. Checked bag fees depend on your route, fare, and status, and are shown before you pay.
    &lt;/p&gt;
  &lt;/div&gt;
&#10;  &lt;auro-button id="fullscreenButton"&gt;
    Dismiss dropdown
  &lt;/auro-button&gt;
  &lt;div slot="trigger"&gt;
    Fare rules
  &lt;/div&gt;
&lt;/auro-dropdown&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Match width

<p>Set <code>matchWidth</code> to make the bib the same width as the trigger.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/match-width.html) -->
<!-- The below content is automatically added from ./../apiExamples/match-width.html -->
<auro-dropdown id="matchWidthDropdownExample" layout="classic" shape="classic" size="lg" matchWidth>
<div style="padding: var(--ds-size-150);">
      Seattle (SEA) to Anchorage (ANC), departs 8:15 AM
<br />
<auro-button id="matchWidthButton">
        Dismiss dropdown
</auro-button>
</div>
<span slot="helpText">
      Times are local to each airport
</span>
<div slot="trigger">
      Flight details
</div>
</auro-dropdown>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/match-width.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/match-width.html -->

<pre class="language-html"><code class="language-html">&lt;auro-dropdown id="matchWidthDropdownExample" layout="classic" shape="classic" size="lg" matchWidth&gt;
  &lt;div style="padding: var(--ds-size-150);"&gt;
    Seattle (SEA) to Anchorage (ANC), departs 8:15 AM
    &lt;br /&gt;
    &lt;auro-button id="matchWidthButton"&gt;
      Dismiss dropdown
    &lt;/auro-button&gt;
  &lt;/div&gt;
  &lt;span slot="helpText"&gt;
    Times are local to each airport
  &lt;/span&gt;
  &lt;div slot="trigger"&gt;
    Flight details
  &lt;/div&gt;
&lt;/auro-dropdown&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## Behavior

### Chevron

<p>Use the <code>chevron</code> attribute to show a chevron on the trigger that points up while the bib is open and down while it's closed.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/chevron.html) -->
<!-- The below content is automatically added from ./../apiExamples/chevron.html -->
<auro-dropdown chevron>
    Seattle (SEA) to Anchorage (ANC), departs 8:15 AM
<div slot="trigger">
      Flight details
</div>
</auro-dropdown>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/chevron.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/chevron.html -->

<pre class="language-html"><code class="language-html">&lt;auro-dropdown chevron&gt;
  Seattle (SEA) to Anchorage (ANC), departs 8:15 AM
  &lt;div slot="trigger"&gt;
    Flight details
  &lt;/div&gt;
&lt;/auro-dropdown&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Disabled

<p>Set <code>disabled</code> to turn the dropdown off. The trigger is shown in a muted style and can't open the bib.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/disabled.html) -->
<!-- The below content is automatically added from ./../apiExamples/disabled.html -->
<auro-dropdown
    disabled
    chevron
    layout="classic" shape="classic" size="lg">
    Choose a seat from the seat map.
<div slot="trigger">
      Seat
</div>
<span slot="helpText">
      Seat selection opens after you choose a flight
</span>
</auro-dropdown>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<div class="exampleWrapper--ondark" aria-hidden>
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/appearance-inverse-disabled.html) -->
<!-- The below content is automatically added from ./../apiExamples/appearance-inverse-disabled.html -->
<auro-dropdown
    disabled
    appearance="inverse"
    chevron
    layout="classic" shape="classic" size="lg">
    Choose a seat from the seat map.
<div slot="trigger">
      Seat
</div>
<span slot="helpText">
      Seat selection opens after you choose a flight
</span>
</auro-dropdown>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/disabled.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/disabled.html -->

<pre class="language-html"><code class="language-html">&lt;auro-dropdown
  disabled
  chevron
  layout="classic" shape="classic" size="lg"&gt;
  Choose a seat from the seat map.
  &lt;div slot="trigger"&gt;
    Seat
  &lt;/div&gt;
  &lt;span slot="helpText"&gt;
    Seat selection opens after you choose a flight
  &lt;/span&gt;
&lt;/auro-dropdown&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/appearance-inverse-disabled.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/appearance-inverse-disabled.html -->

<pre class="language-html"><code class="language-html">&lt;auro-dropdown
  disabled
  appearance="inverse"
  chevron
  layout="classic" shape="classic" size="lg"&gt;
  Choose a seat from the seat map.
  &lt;div slot="trigger"&gt;
    Seat
  &lt;/div&gt;
  &lt;span slot="helpText"&gt;
    Seat selection opens after you choose a flight
  &lt;/span&gt;
&lt;/auro-dropdown&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Error

<p>Set <code>error</code> to show the trigger in an error style. It doesn't show a message, so put one in the <code>helpText</code> slot.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/error.html) -->
<!-- The below content is automatically added from ./../apiExamples/error.html -->
<auro-dropdown layout="classic" shape="classic" size="lg" error id="errorDropdownExample">
<div style="padding: var(--ds-size-150);">
      Choose a seat from the seat map.
<br />
<auro-button id="errorButton">
        Dismiss dropdown
</auro-button>
</div>
<span slot="helpText">
      Select a seat to continue
</span>
<div slot="trigger">
      Seat
</div>
</auro-dropdown>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<div class="exampleWrapper--ondark" aria-hidden>
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/appearance-inverse-error.html) -->
<!-- The below content is automatically added from ./../apiExamples/appearance-inverse-error.html -->
<auro-dropdown id="inverseError" appearance="inverse" layout="classic" shape="classic" size="lg" error>
<div style="padding: var(--ds-size-150);">
      Choose a seat from the seat map.
<br />
<auro-button id="inverseErrorButton">
        Dismiss dropdown
</auro-button>
</div>
<span slot="helpText">
      Select a seat to continue
</span>
<div slot="trigger">
      Seat
</div>
</auro-dropdown>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/error.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/error.html -->

<pre class="language-html"><code class="language-html">&lt;auro-dropdown layout="classic" shape="classic" size="lg" error id="errorDropdownExample"&gt;
  &lt;div style="padding: var(--ds-size-150);"&gt;
    Choose a seat from the seat map.
    &lt;br /&gt;
    &lt;auro-button id="errorButton"&gt;
      Dismiss dropdown
    &lt;/auro-button&gt;
  &lt;/div&gt;
  &lt;span slot="helpText"&gt;
    Select a seat to continue
  &lt;/span&gt;
  &lt;div slot="trigger"&gt;
    Seat
  &lt;/div&gt;
&lt;/auro-dropdown&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/appearance-inverse-error.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/appearance-inverse-error.html -->

<pre class="language-html"><code class="language-html">&lt;auro-dropdown id="inverseError" appearance="inverse" layout="classic" shape="classic" size="lg" error&gt;
  &lt;div style="padding: var(--ds-size-150);"&gt;
    Choose a seat from the seat map.
    &lt;br /&gt;
    &lt;auro-button id="inverseErrorButton"&gt;
      Dismiss dropdown
    &lt;/auro-button&gt;
  &lt;/div&gt;
  &lt;span slot="helpText"&gt;
    Select a seat to continue
  &lt;/span&gt;
  &lt;div slot="trigger"&gt;
    Seat
  &lt;/div&gt;
&lt;/auro-dropdown&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### No toggle

<p>Use the <code>noToggle</code> attribute so the trigger only opens the bib and doesn't close it. Pressing <code>Escape</code> or moving focus away still closes the bib.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/no-toggle.html) -->
<!-- The below content is automatically added from ./../apiExamples/no-toggle.html -->
<auro-dropdown noToggle>
    Seattle (SEA) to Anchorage (ANC), departs 8:15 AM
<div slot="trigger">
      Flight details
</div>
</auro-dropdown>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/no-toggle.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/no-toggle.html -->

<pre class="language-html"><code class="language-html">&lt;auro-dropdown noToggle&gt;
  Seattle (SEA) to Anchorage (ANC), departs 8:15 AM
  &lt;div slot="trigger"&gt;
    Flight details
  &lt;/div&gt;
&lt;/auro-dropdown&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## Design

### Shape, size, and layout support

#### Classic layout

<p>The <code>classic</code> layout is the standard look for <code>auro-dropdown</code>. Set <code>layout="classic"</code> to use it.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/classic/basic.html) -->
<!-- The below content is automatically added from ./../apiExamples/classic/basic.html -->
<auro-dropdown id="classic" layout="classic" shape="classic" size="lg" chevron>
<div style="padding: var(--ds-size-150);">
      Seattle (SEA) to Anchorage (ANC), departs 8:15 AM
<br />
<auro-button id="classicButton">
        Dismiss dropdown
</auro-button>
</div>
<span slot="helpText">
      Times are local to each airport
</span>
<div slot="trigger">
      Flight details
</div>
</auro-dropdown>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/classic/basic.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/classic/basic.html -->

<pre class="language-html"><code class="language-html">&lt;auro-dropdown id="classic" layout="classic" shape="classic" size="lg" chevron&gt;
  &lt;div style="padding: var(--ds-size-150);"&gt;
    Seattle (SEA) to Anchorage (ANC), departs 8:15 AM
    &lt;br /&gt;
    &lt;auro-button id="classicButton"&gt;
      Dismiss dropdown
    &lt;/auro-button&gt;
  &lt;/div&gt;
  &lt;span slot="helpText"&gt;
    Times are local to each airport
  &lt;/span&gt;
  &lt;div slot="trigger"&gt;
    Flight details
  &lt;/div&gt;
&lt;/auro-dropdown&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

#### Emphasized layout

<p>The <code>emphasized</code> layout is only supported on dark backgrounds.</p>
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
<!-- The below content is automatically added from ./../apiExamples/emphasized/basic.html -->
<auro-dropdown shape="pill" size="xl" layout="emphasized" style="width: 249px;" appearance="inverse">
    Round trip
<div slot="trigger">
      Trip type
</div>
<span slot="helpText">
      Choose round trip or one way
</span>
</auro-dropdown>
<auro-dropdown shape="pill-left" size="xl" layout="emphasized" style="width: 249px;" appearance="inverse">
    Seattle (SEA)
<div slot="trigger">
      From
</div>
<span slot="helpText">
      Departure airport
</span>
</auro-dropdown>
<auro-dropdown shape="pill-right" size="xl" layout="emphasized" style="width: 249px;" appearance="inverse">
    Anchorage (ANC)
<div slot="trigger">
      To
</div>
<span slot="helpText">
      Arrival airport
</span>
</auro-dropdown>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/emphasized/basic.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/emphasized/basic.html -->

<pre class="language-html"><code class="language-html">&lt;auro-dropdown shape="pill" size="xl" layout="emphasized" style="width: 249px;" appearance="inverse"&gt;
  Round trip
  &lt;div slot="trigger"&gt;
    Trip type
  &lt;/div&gt;
  &lt;span slot="helpText"&gt;
    Choose round trip or one way
  &lt;/span&gt;
&lt;/auro-dropdown&gt;
&#10;&lt;auro-dropdown shape="pill-left" size="xl" layout="emphasized" style="width: 249px;" appearance="inverse"&gt;
  Seattle (SEA)
  &lt;div slot="trigger"&gt;
    From
  &lt;/div&gt;
  &lt;span slot="helpText"&gt;
    Departure airport
  &lt;/span&gt;
&lt;/auro-dropdown&gt;
&#10;&lt;auro-dropdown shape="pill-right" size="xl" layout="emphasized" style="width: 249px;" appearance="inverse"&gt;
  Anchorage (ANC)
  &lt;div slot="trigger"&gt;
    To
  &lt;/div&gt;
  &lt;span slot="helpText"&gt;
    Arrival airport
  &lt;/span&gt;
&lt;/auro-dropdown&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

#### Snowflake layout

<p>The <code>snowflake</code> layout is a unique, one-off layout that doesn't follow the normal pattern. Use it only as shown in the following example.</p>
<p>Use the <code>snowflake</code> layout only on dark backgrounds, together with <code>appearance="inverse"</code>.</p>
<div class="exampleWrapper--ondark">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/snowflake/basic.html) -->
<!-- The below content is automatically added from ./../apiExamples/snowflake/basic.html -->
<auro-dropdown shape="snowflake" size="lg" layout="snowflake" style="width: 249px;" appearance="inverse">
    1 adult
<div slot="trigger">
      Travelers
</div>
<span slot="helpText">
      Include everyone on the trip, including children
</span>
</auro-dropdown>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/snowflake/basic.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/snowflake/basic.html -->

<pre class="language-html"><code class="language-html">&lt;auro-dropdown shape="snowflake" size="lg" layout="snowflake" style="width: 249px;" appearance="inverse"&gt;
  1 adult
  &lt;div slot="trigger"&gt;
    Travelers
  &lt;/div&gt;
  &lt;span slot="helpText"&gt;
    Include everyone on the trip, including children
  &lt;/span&gt;
&lt;/auro-dropdown&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>
