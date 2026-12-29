<!-- Every combobox example, once each. The Examples page renders this file, and its
     examples are also shown, with more context, on the Overview, Getting started,
     Customize and Design pages. Add a new example here and to the page it belongs on. -->

## Basic

<p><code>&lt;auro-combobox&gt;</code> combines a text input with a filterable dropdown menu, letting users either type a value or pick one from a list. As the user types, the menu narrows to show only matching options.</p>
<p>The component supports two modes:</p>
<ul>
<li><strong>Suggestion (default)</strong>: The user may type any value. The menu provides suggestions but doesn't restrict input.</li>
<li><strong>Filter</strong>: Typing filters the available options and sets the component's <code>value</code> to the typed text, but the input isn't valid until the user selects a menu option. Validation reports <code>valueMissing</code> until the typed value matches a chosen option.</li>
</ul>
<p>Common use cases:</p>
<ul>
<li><strong>Airport or city search</strong>: Type a city name or airport code to filter a long list of destinations.</li>
<li><strong>Country or region selection</strong>: Quickly find and select from a large set of geographic options.</li>
<li><strong>Autocomplete fields</strong>: Provide type-ahead suggestions for form fields where the set of valid values is known.</li>
<li><strong>Search with suggestions</strong>: Offer recommended results while still allowing freeform input.</li>
</ul>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/basic.html) -->
<!-- The below content is automatically added from ./../apiExamples/basic.html -->
<auro-combobox>
<span slot="ariaLabel.bib.close">Close combobox</span>
<span slot="ariaLabel.input.clear">Clear name</span>
<span slot="bib.fullscreen.headline">Bib header</span>
<span slot="label">Name</span>
<auro-menu>
<auro-menuoption value="Apples" id="basic-option-0">Apples</auro-menuoption>
<auro-menuoption value="Oranges" id="basic-option-1">Oranges</auro-menuoption>
<auro-menuoption value="Peaches" id="basic-option-2">Peaches</auro-menuoption>
<auro-menuoption value="Grapes" id="basic-option-3">Grapes</auro-menuoption>
<auro-menuoption value="Cherries" id="basic-option-4">Cherries</auro-menuoption>
<auro-menuoption static nomatch>No matching option</auro-menuoption>
</auro-menu>
</auro-combobox>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/basic.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/basic.html -->

<pre class="language-html"><code class="language-html">&lt;auro-combobox&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close combobox&lt;/span&gt;
  &lt;span slot="ariaLabel.input.clear"&gt;Clear name&lt;/span&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Bib header&lt;/span&gt;
  &lt;span slot="label"&gt;Name&lt;/span&gt;
  &lt;auro-menu&gt;
    &lt;auro-menuoption value="Apples" id="basic-option-0"&gt;Apples&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Oranges" id="basic-option-1"&gt;Oranges&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Peaches" id="basic-option-2"&gt;Peaches&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Grapes" id="basic-option-3"&gt;Grapes&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Cherries" id="basic-option-4"&gt;Cherries&lt;/auro-menuoption&gt;
    &lt;auro-menuoption static nomatch&gt;No matching option&lt;/auro-menuoption&gt;
  &lt;/auro-menu&gt;
&lt;/auro-combobox&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## Property and attribute examples

### Light vs. dark background

<p>Set <code>appearance="inverse"</code> when the combobox is on a dark background. The default, <code>appearance="default"</code>, is for light backgrounds.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/appearance-default.html) -->
<!-- The below content is automatically added from ./../apiExamples/appearance-default.html -->
<auro-combobox>
<span slot="bib.fullscreen.headline">Bib header</span>
<span slot="label">Default appearance</span>
<span slot="ariaLabel.input.clear">Clear selection</span>
<span slot="ariaLabel.bib.close">Close combobox</span>
<auro-menu>
<auro-menuoption value="Apples" id="appearance-default-option-0">Apples</auro-menuoption>
<auro-menuoption value="Oranges" id="appearance-default-option-1">Oranges</auro-menuoption>
<auro-menuoption value="Peaches" id="appearance-default-option-2">Peaches</auro-menuoption>
<auro-menuoption value="Grapes" id="appearance-default-option-3">Grapes</auro-menuoption>
<auro-menuoption value="Cherries" id="appearance-default-option-4">Cherries</auro-menuoption>
<auro-menuoption static nomatch>No matching option</auro-menuoption>
</auro-menu>
</auro-combobox>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/appearance-default.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/appearance-default.html -->

<pre class="language-html"><code class="language-html">&lt;auro-combobox&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Bib header&lt;/span&gt;
  &lt;span slot="label"&gt;Default appearance&lt;/span&gt;
  &lt;span slot="ariaLabel.input.clear"&gt;Clear selection&lt;/span&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close combobox&lt;/span&gt;
  &lt;auro-menu&gt;
    &lt;auro-menuoption value="Apples" id="appearance-default-option-0"&gt;Apples&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Oranges" id="appearance-default-option-1"&gt;Oranges&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Peaches" id="appearance-default-option-2"&gt;Peaches&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Grapes" id="appearance-default-option-3"&gt;Grapes&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Cherries" id="appearance-default-option-4"&gt;Cherries&lt;/auro-menuoption&gt;
    &lt;auro-menuoption static nomatch&gt;No matching option&lt;/auro-menuoption&gt;
  &lt;/auro-menu&gt;
&lt;/auro-combobox&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>
<div class="exampleWrapper--ondark">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/appearance-inverse.html) -->
<!-- The below content is automatically added from ./../apiExamples/appearance-inverse.html -->
<auro-combobox appearance="inverse">
<span slot="bib.fullscreen.headline">Bib header</span>
<span slot="label">Inverse appearance</span>
<span slot="ariaLabel.input.clear">Clear selection</span>
<span slot="ariaLabel.bib.close">Close combobox</span>
<auro-menu>
<auro-menuoption value="Apples" id="appearance-inverse-option-0">Apples</auro-menuoption>
<auro-menuoption value="Oranges" id="appearance-inverse-option-1">Oranges</auro-menuoption>
<auro-menuoption value="Peaches" id="appearance-inverse-option-2">Peaches</auro-menuoption>
<auro-menuoption value="Grapes" id="appearance-inverse-option-3">Grapes</auro-menuoption>
<auro-menuoption value="Cherries" id="appearance-inverse-option-4">Cherries</auro-menuoption>
<auro-menuoption static nomatch>No matching option</auro-menuoption>
</auro-menu>
</auro-combobox>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/appearance-inverse.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/appearance-inverse.html -->

<pre class="language-html"><code class="language-html">&lt;auro-combobox appearance="inverse"&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Bib header&lt;/span&gt;
  &lt;span slot="label"&gt;Inverse appearance&lt;/span&gt;
  &lt;span slot="ariaLabel.input.clear"&gt;Clear selection&lt;/span&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close combobox&lt;/span&gt;
  &lt;auro-menu&gt;
    &lt;auro-menuoption value="Apples" id="appearance-inverse-option-0"&gt;Apples&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Oranges" id="appearance-inverse-option-1"&gt;Oranges&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Peaches" id="appearance-inverse-option-2"&gt;Peaches&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Grapes" id="appearance-inverse-option-3"&gt;Grapes&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Cherries" id="appearance-inverse-option-4"&gt;Cherries&lt;/auro-menuoption&gt;
    &lt;auro-menuoption static nomatch&gt;No matching option&lt;/auro-menuoption&gt;
  &lt;/auro-menu&gt;
&lt;/auro-combobox&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Custom display value

<p>The <code>displayValue</code> slot shows custom HTML content in place of the selected option's text when the combobox doesn't have focus.</p>
<div class="exampleWrapper--ondark">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/display-value.html) -->
<!-- The below content is automatically added from ./../apiExamples/display-value.html -->
<auro-combobox layout="snowflake" shape="snowflake" size="xl" appearance="inverse" value="Apples">
<span slot="bib.fullscreen.headline">Bib header</span>
<span slot="label">Name</span>
<span slot="ariaLabel.input.clear">Clear name</span>
<span slot="ariaLabel.bib.close">Close combobox</span>
<auro-menu>
<auro-menuoption value="Apples" id="display-value-option-0">
        Apples
<span slot="displayValue">🍎</span>
</auro-menuoption>
<auro-menuoption value="Oranges" id="display-value-option-1">
        Oranges
<span slot="displayValue">🍊</span>
</auro-menuoption>
<auro-menuoption value="Peaches" id="display-value-option-2">
        Peaches
<span slot="displayValue">🍑</span>
</auro-menuoption>
<auro-menuoption value="Grapes" id="display-value-option-3">
        Grapes
<span slot="displayValue">🍇</span>
</auro-menuoption>
<auro-menuoption value="Cherries" id="display-value-option-4">
        Cherries
<span slot="displayValue">🍒</span>
</auro-menuoption>
<auro-menuoption static nomatch>No matching option</auro-menuoption>
</auro-menu>
</auro-combobox>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/display-value.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/display-value.html -->

<pre class="language-html"><code class="language-html">&lt;auro-combobox layout="snowflake" shape="snowflake" size="xl" appearance="inverse" value="Apples"&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Bib header&lt;/span&gt;
  &lt;span slot="label"&gt;Name&lt;/span&gt;
  &lt;span slot="ariaLabel.input.clear"&gt;Clear name&lt;/span&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close combobox&lt;/span&gt;
  &lt;auro-menu&gt;
    &lt;auro-menuoption value="Apples" id="display-value-option-0"&gt;
      Apples
      &lt;span slot="displayValue"&gt;🍎&lt;/span&gt;
    &lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Oranges" id="display-value-option-1"&gt;
      Oranges
      &lt;span slot="displayValue"&gt;🍊&lt;/span&gt;
    &lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Peaches" id="display-value-option-2"&gt;
      Peaches
      &lt;span slot="displayValue"&gt;🍑&lt;/span&gt;
    &lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Grapes" id="display-value-option-3"&gt;
      Grapes
      &lt;span slot="displayValue"&gt;🍇&lt;/span&gt;
    &lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Cherries" id="display-value-option-4"&gt;
      Cherries
      &lt;span slot="displayValue"&gt;🍒&lt;/span&gt;
    &lt;/auro-menuoption&gt;
    &lt;auro-menuoption static nomatch&gt;No matching option&lt;/auro-menuoption&gt;
  &lt;/auro-menu&gt;
&lt;/auro-combobox&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Checkmark on selected option

<p>Use the <code>checkmark</code> attribute to display a checkmark next to the selected option in the dropdown menu.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/checkmark.html) -->
<!-- The below content is automatically added from ./../apiExamples/checkmark.html -->
<auro-combobox checkmark>
<span slot="bib.fullscreen.headline">Bib header</span>
<span slot="label">Name</span>
<span slot="ariaLabel.input.clear">Clear name</span>
<span slot="ariaLabel.bib.close">Close combobox</span>
<auro-menu>
<auro-menuoption value="Apples" id="checkmark-option-0">Apples</auro-menuoption>
<auro-menuoption value="Oranges" id="checkmark-option-1">Oranges</auro-menuoption>
<auro-menuoption value="Peaches" id="checkmark-option-2">Peaches</auro-menuoption>
<auro-menuoption value="Grapes" id="checkmark-option-3">Grapes</auro-menuoption>
<auro-menuoption value="Cherries" id="checkmark-option-4">Cherries</auro-menuoption>
<auro-menuoption static nomatch>No matching option</auro-menuoption>
</auro-menu>
</auro-combobox>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/checkmark.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/checkmark.html -->

<pre class="language-html"><code class="language-html">&lt;auro-combobox checkmark&gt;
    &lt;span slot="bib.fullscreen.headline"&gt;Bib header&lt;/span&gt;
    &lt;span slot="label"&gt;Name&lt;/span&gt;
    &lt;span slot="ariaLabel.input.clear"&gt;Clear name&lt;/span&gt;
    &lt;span slot="ariaLabel.bib.close"&gt;Close combobox&lt;/span&gt;
    &lt;auro-menu&gt;
        &lt;auro-menuoption value="Apples" id="checkmark-option-0"&gt;Apples&lt;/auro-menuoption&gt;
        &lt;auro-menuoption value="Oranges" id="checkmark-option-1"&gt;Oranges&lt;/auro-menuoption&gt;
        &lt;auro-menuoption value="Peaches" id="checkmark-option-2"&gt;Peaches&lt;/auro-menuoption&gt;
        &lt;auro-menuoption value="Grapes" id="checkmark-option-3"&gt;Grapes&lt;/auro-menuoption&gt;
        &lt;auro-menuoption value="Cherries" id="checkmark-option-4"&gt;Cherries&lt;/auro-menuoption&gt;
        &lt;auro-menuoption static nomatch&gt;No matching option&lt;/auro-menuoption&gt;
    &lt;/auro-menu&gt;
&lt;/auro-combobox&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Bib placement

<p>Customize the bib position with the <code>placement</code>, <code>offset</code>, <code>noFlip</code>, and <code>shift</code> attributes.</p>
<ul>
<li><code>placement</code> sets the preferred position of the bib relative to the trigger.</li>
<li><code>offset</code> sets the distance between the trigger and the bib.</li>
<li>When there isn't enough space for the preferred <code>placement</code>, the bib flips to another position, unless <code>noFlip</code> is set.</li>
<li><code>shift</code> moves the bib to keep it inside the viewport when it would otherwise overflow.</li>
</ul>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/floater-config.html) -->
<!-- The below content is automatically added from ./../apiExamples/floater-config.html -->
<div style="width: 350px">
<auro-combobox offset="20" noFlip placement="bottom-end">
<span slot="bib.fullscreen.headline">Bib header</span>
<span slot="label">Label</span>
<span slot="ariaLabel.input.clear">Clear selection</span>
<span slot="ariaLabel.bib.close">Close combobox</span>
<span slot="helpText">Bib placed below the trigger at its end edge, 20px away, and doesn't flip</span>
<auro-menu>
<auro-menuoption value="Apples" id="floater-config-1-option-0">Apples</auro-menuoption>
<auro-menuoption value="Oranges" id="floater-config-1-option-1">Oranges</auro-menuoption>
<auro-menuoption value="Peaches" id="floater-config-1-option-2">Peaches</auro-menuoption>
<auro-menuoption value="Grapes" id="floater-config-1-option-3">Grapes</auro-menuoption>
<auro-menuoption value="Cherries" id="floater-config-1-option-4">Cherries</auro-menuoption>
<auro-menuoption static nomatch>No matching option</auro-menuoption>
</auro-menu>
</auro-combobox>
<auro-combobox offset="20" placement="bottom-end">
<span slot="bib.fullscreen.headline">Bib header</span>
<span slot="label">Label</span>
<span slot="ariaLabel.input.clear">Clear selection</span>
<span slot="ariaLabel.bib.close">Close combobox</span>
<span slot="helpText">Bib placed below the trigger at its end edge, 20px away, and flips when there isn't room</span>
<auro-menu>
<auro-menuoption value="Apples" id="floater-config-2-option-0">Apples</auro-menuoption>
<auro-menuoption value="Oranges" id="floater-config-2-option-1">Oranges</auro-menuoption>
<auro-menuoption value="Peaches" id="floater-config-2-option-2">Peaches</auro-menuoption>
<auro-menuoption value="Grapes" id="floater-config-2-option-3">Grapes</auro-menuoption>
<auro-menuoption value="Cherries" id="floater-config-2-option-4">Cherries</auro-menuoption>
<auro-menuoption static nomatch>No matching option</auro-menuoption>
</auro-menu>
</auro-combobox>
<auro-combobox offset="20" noFlip placement="right">
<span slot="bib.fullscreen.headline">Bib header</span>
<span slot="label">Label</span>
<span slot="ariaLabel.input.clear">Clear selection</span>
<span slot="ariaLabel.bib.close">Close combobox</span>
<span slot="helpText">Bib placed to the right of the trigger, 20px away, and doesn't flip</span>
<auro-menu>
<auro-menuoption value="Apples" id="floater-config-3-option-0">Apples</auro-menuoption>
<auro-menuoption value="Oranges" id="floater-config-3-option-1">Oranges</auro-menuoption>
<auro-menuoption value="Peaches" id="floater-config-3-option-2">Peaches</auro-menuoption>
<auro-menuoption value="Grapes" id="floater-config-3-option-3">Grapes</auro-menuoption>
<auro-menuoption value="Cherries" id="floater-config-3-option-4">Cherries</auro-menuoption>
<auro-menuoption static nomatch>No matching option</auro-menuoption>
</auro-menu>
</auro-combobox>
<auro-combobox offset="20" noFlip placement="bottom-start" shift>
<span slot="bib.fullscreen.headline">Bib header</span>
<span slot="label">Label</span>
<span slot="ariaLabel.input.clear">Clear selection</span>
<span slot="ariaLabel.bib.close">Close combobox</span>
<span slot="helpText">Bib placed below the trigger at its start edge, 20px away, shifts to stay in view, and doesn't flip</span>
<auro-menu>
<auro-menuoption value="Apples" id="floater-config-4-option-0">Apples</auro-menuoption>
<auro-menuoption value="Oranges" id="floater-config-4-option-1">Oranges</auro-menuoption>
<auro-menuoption value="Peaches" id="floater-config-4-option-2">Peaches</auro-menuoption>
<auro-menuoption value="Grapes" id="floater-config-4-option-3">Grapes</auro-menuoption>
<auro-menuoption value="Cherries" id="floater-config-4-option-4">Cherries</auro-menuoption>
<auro-menuoption static nomatch>No matching option</auro-menuoption>
</auro-menu>
</auro-combobox>
</div>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/floater-config.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/floater-config.html -->

<pre class="language-html"><code class="language-html">&lt;div style="width: 350px"&gt;
  &lt;auro-combobox offset="20" noFlip placement="bottom-end"&gt;
    &lt;span slot="bib.fullscreen.headline"&gt;Bib header&lt;/span&gt;
    &lt;span slot="label"&gt;Label&lt;/span&gt;
    &lt;span slot="ariaLabel.input.clear"&gt;Clear selection&lt;/span&gt;
    &lt;span slot="ariaLabel.bib.close"&gt;Close combobox&lt;/span&gt;
    &lt;span slot="helpText"&gt;Bib placed below the trigger at its end edge, 20px away, and doesn't flip&lt;/span&gt;
    &lt;auro-menu&gt;
      &lt;auro-menuoption value="Apples" id="floater-config-1-option-0"&gt;Apples&lt;/auro-menuoption&gt;
      &lt;auro-menuoption value="Oranges" id="floater-config-1-option-1"&gt;Oranges&lt;/auro-menuoption&gt;
      &lt;auro-menuoption value="Peaches" id="floater-config-1-option-2"&gt;Peaches&lt;/auro-menuoption&gt;
      &lt;auro-menuoption value="Grapes" id="floater-config-1-option-3"&gt;Grapes&lt;/auro-menuoption&gt;
      &lt;auro-menuoption value="Cherries" id="floater-config-1-option-4"&gt;Cherries&lt;/auro-menuoption&gt;
      &lt;auro-menuoption static nomatch&gt;No matching option&lt;/auro-menuoption&gt;
    &lt;/auro-menu&gt;
  &lt;/auro-combobox&gt;
&#10;  &lt;auro-combobox offset="20" placement="bottom-end"&gt;
    &lt;span slot="bib.fullscreen.headline"&gt;Bib header&lt;/span&gt;
    &lt;span slot="label"&gt;Label&lt;/span&gt;
    &lt;span slot="ariaLabel.input.clear"&gt;Clear selection&lt;/span&gt;
    &lt;span slot="ariaLabel.bib.close"&gt;Close combobox&lt;/span&gt;
    &lt;span slot="helpText"&gt;Bib placed below the trigger at its end edge, 20px away, and flips when there isn't room&lt;/span&gt;
    &lt;auro-menu&gt;
      &lt;auro-menuoption value="Apples" id="floater-config-2-option-0"&gt;Apples&lt;/auro-menuoption&gt;
      &lt;auro-menuoption value="Oranges" id="floater-config-2-option-1"&gt;Oranges&lt;/auro-menuoption&gt;
      &lt;auro-menuoption value="Peaches" id="floater-config-2-option-2"&gt;Peaches&lt;/auro-menuoption&gt;
      &lt;auro-menuoption value="Grapes" id="floater-config-2-option-3"&gt;Grapes&lt;/auro-menuoption&gt;
      &lt;auro-menuoption value="Cherries" id="floater-config-2-option-4"&gt;Cherries&lt;/auro-menuoption&gt;
      &lt;auro-menuoption static nomatch&gt;No matching option&lt;/auro-menuoption&gt;
    &lt;/auro-menu&gt;
  &lt;/auro-combobox&gt;
&#10;  &lt;auro-combobox offset="20" noFlip placement="right"&gt;
    &lt;span slot="bib.fullscreen.headline"&gt;Bib header&lt;/span&gt;
    &lt;span slot="label"&gt;Label&lt;/span&gt;
    &lt;span slot="ariaLabel.input.clear"&gt;Clear selection&lt;/span&gt;
    &lt;span slot="ariaLabel.bib.close"&gt;Close combobox&lt;/span&gt;
    &lt;span slot="helpText"&gt;Bib placed to the right of the trigger, 20px away, and doesn't flip&lt;/span&gt;
    &lt;auro-menu&gt;
      &lt;auro-menuoption value="Apples" id="floater-config-3-option-0"&gt;Apples&lt;/auro-menuoption&gt;
      &lt;auro-menuoption value="Oranges" id="floater-config-3-option-1"&gt;Oranges&lt;/auro-menuoption&gt;
      &lt;auro-menuoption value="Peaches" id="floater-config-3-option-2"&gt;Peaches&lt;/auro-menuoption&gt;
      &lt;auro-menuoption value="Grapes" id="floater-config-3-option-3"&gt;Grapes&lt;/auro-menuoption&gt;
      &lt;auro-menuoption value="Cherries" id="floater-config-3-option-4"&gt;Cherries&lt;/auro-menuoption&gt;
      &lt;auro-menuoption static nomatch&gt;No matching option&lt;/auro-menuoption&gt;
    &lt;/auro-menu&gt;
  &lt;/auro-combobox&gt;
&#10;  &lt;auro-combobox offset="20" noFlip placement="bottom-start" shift&gt;
    &lt;span slot="bib.fullscreen.headline"&gt;Bib header&lt;/span&gt;
    &lt;span slot="label"&gt;Label&lt;/span&gt;
    &lt;span slot="ariaLabel.input.clear"&gt;Clear selection&lt;/span&gt;
    &lt;span slot="ariaLabel.bib.close"&gt;Close combobox&lt;/span&gt;
    &lt;span slot="helpText"&gt;Bib placed below the trigger at its start edge, 20px away, shifts to stay in view, and doesn't flip&lt;/span&gt;
    &lt;auro-menu&gt;
      &lt;auro-menuoption value="Apples" id="floater-config-4-option-0"&gt;Apples&lt;/auro-menuoption&gt;
      &lt;auro-menuoption value="Oranges" id="floater-config-4-option-1"&gt;Oranges&lt;/auro-menuoption&gt;
      &lt;auro-menuoption value="Peaches" id="floater-config-4-option-2"&gt;Peaches&lt;/auro-menuoption&gt;
      &lt;auro-menuoption value="Grapes" id="floater-config-4-option-3"&gt;Grapes&lt;/auro-menuoption&gt;
      &lt;auro-menuoption value="Cherries" id="floater-config-4-option-4"&gt;Cherries&lt;/auro-menuoption&gt;
      &lt;auro-menuoption static nomatch&gt;No matching option&lt;/auro-menuoption&gt;
    &lt;/auro-menu&gt;
  &lt;/auro-combobox&gt;
&lt;/div&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### No flip

<p>When the <code>noFlip</code> attribute is present, the bib doesn't flip to another position when there isn't enough space in the specified <code>placement</code>.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/noflip.html) -->
<!-- The below content is automatically added from ./../apiExamples/noflip.html -->
<auro-combobox noFlip>
<span slot="bib.fullscreen.headline">Bib header</span>
<span slot="label">Name</span>
<span slot="ariaLabel.input.clear">Clear name</span>
<span slot="ariaLabel.bib.close">Close combobox</span>
<span slot="helpText">The bib stays below the trigger, even without room</span>
<auro-menu>
<auro-menuoption value="Apples" id="noflip-option-0">Apples</auro-menuoption>
<auro-menuoption value="Oranges" id="noflip-option-1">Oranges</auro-menuoption>
<auro-menuoption value="Peaches" id="noflip-option-2">Peaches</auro-menuoption>
<auro-menuoption value="Grapes" id="noflip-option-3">Grapes</auro-menuoption>
<auro-menuoption value="Cherries" id="noflip-option-4">Cherries</auro-menuoption>
<auro-menuoption static nomatch>No matching option</auro-menuoption>
</auro-menu>
</auro-combobox>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/noflip.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/noflip.html -->

<pre class="language-html"><code class="language-html">&lt;auro-combobox noFlip&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Bib header&lt;/span&gt;
  &lt;span slot="label"&gt;Name&lt;/span&gt;
  &lt;span slot="ariaLabel.input.clear"&gt;Clear name&lt;/span&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close combobox&lt;/span&gt;
  &lt;span slot="helpText"&gt;The bib stays below the trigger, even without room&lt;/span&gt;
  &lt;auro-menu&gt;
    &lt;auro-menuoption value="Apples" id="noflip-option-0"&gt;Apples&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Oranges" id="noflip-option-1"&gt;Oranges&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Peaches" id="noflip-option-2"&gt;Peaches&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Grapes" id="noflip-option-3"&gt;Grapes&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Cherries" id="noflip-option-4"&gt;Cherries&lt;/auro-menuoption&gt;
    &lt;auro-menuoption static nomatch&gt;No matching option&lt;/auro-menuoption&gt;
  &lt;/auro-menu&gt;
&lt;/auro-combobox&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Custom bib width

<p>By default the bib's width matches the trigger. To set a specific width, style the <code>dropdownSize</code> CSS shadow part.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/custom-bib-width.html) -->
<!-- The below content is automatically added from ./../apiExamples/custom-bib-width.html -->
<auro-combobox id="customBibWidthExample">
<span slot="ariaLabel.bib.close">Close combobox</span>
<span slot="ariaLabel.input.clear">Clear departure airport</span>
<span slot="bib.fullscreen.headline">Departure airport</span>
<span slot="label">From</span>
<auro-menu>
<auro-menuoption value="SEA">Seattle, WA (SEA-Seattle/Tacoma Intl.)</auro-menuoption>
<auro-menuoption value="PDX">Portland, OR (PDX-Portland Intl.)</auro-menuoption>
<auro-menuoption value="SFO">San Francisco, CA (SFO-San Francisco Intl.)</auro-menuoption>
<auro-menuoption value="LAX">Los Angeles, CA (LAX-Los Angeles Intl.)</auro-menuoption>
<auro-menuoption value="JFK">New York, NY (JFK-John F. Kennedy Intl.)</auro-menuoption>
<auro-menuoption value="ORD">Chicago, IL (ORD-Chicago O'Hare Intl.)</auro-menuoption>
</auro-menu>
</auro-combobox>
<style>
    #customBibWidthExample::part(dropdownSize) {
      width: 400px;
    }
</style>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/custom-bib-width.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/custom-bib-width.html -->

<pre class="language-html"><code class="language-html">&lt;auro-combobox id="customBibWidthExample"&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close combobox&lt;/span&gt;
  &lt;span slot="ariaLabel.input.clear"&gt;Clear departure airport&lt;/span&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Departure airport&lt;/span&gt;
  &lt;span slot="label"&gt;From&lt;/span&gt;
  &lt;auro-menu&gt;
    &lt;auro-menuoption value="SEA"&gt;Seattle, WA (SEA-Seattle/Tacoma Intl.)&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="PDX"&gt;Portland, OR (PDX-Portland Intl.)&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="SFO"&gt;San Francisco, CA (SFO-San Francisco Intl.)&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="LAX"&gt;Los Angeles, CA (LAX-Los Angeles Intl.)&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="JFK"&gt;New York, NY (JFK-John F. Kennedy Intl.)&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="ORD"&gt;Chicago, IL (ORD-Chicago O'Hare Intl.)&lt;/auro-menuoption&gt;
  &lt;/auro-menu&gt;
&lt;/auro-combobox&gt;
&#10;&lt;style&gt;
  #customBibWidthExample::part(dropdownSize) {
    width: 400px;
  }
&lt;/style&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Fullscreen breakpoint

<p>The <code>fullscreenBreakpoint</code> attribute sets the screen size at which the bib switches to fullscreen mode. Supported values are <code>xs</code>, <code>sm</code>, <code>md</code>, <code>lg</code>, <code>xl</code>, and <code>disabled</code>. The default value is <code>sm</code>.</p>
<p>When the screen is the selected breakpoint's size or smaller, the bib opens in fullscreen mode. Set the value to <code>disabled</code> to keep the bib from ever opening in fullscreen mode.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/fullscreen-breakpoint.html) -->
<!-- The below content is automatically added from ./../apiExamples/fullscreen-breakpoint.html -->
<auro-combobox fullscreenBreakpoint="lg">
<span slot="bib.fullscreen.headline">Bib header</span>
<span slot="label">Name</span>
<span slot="ariaLabel.input.clear">Clear name</span>
<span slot="ariaLabel.bib.close">Close combobox</span>
<auro-menu>
<auro-menuoption value="Apples" id="fullscreen-breakpoint-option-0">Apples</auro-menuoption>
<auro-menuoption value="Oranges" id="fullscreen-breakpoint-option-1">Oranges</auro-menuoption>
<auro-menuoption value="Peaches" id="fullscreen-breakpoint-option-2">Peaches</auro-menuoption>
<auro-menuoption value="Grapes" id="fullscreen-breakpoint-option-3">Grapes</auro-menuoption>
<auro-menuoption value="Cherries" id="fullscreen-breakpoint-option-4">Cherries</auro-menuoption>
<auro-menuoption static nomatch>No matching option</auro-menuoption>
</auro-menu>
</auro-combobox>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/fullscreen-breakpoint.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/fullscreen-breakpoint.html -->

<pre class="language-html"><code class="language-html">&lt;auro-combobox fullscreenBreakpoint="lg"&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Bib header&lt;/span&gt;
  &lt;span slot="label"&gt;Name&lt;/span&gt;
  &lt;span slot="ariaLabel.input.clear"&gt;Clear name&lt;/span&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close combobox&lt;/span&gt;
  &lt;auro-menu&gt;
    &lt;auro-menuoption value="Apples" id="fullscreen-breakpoint-option-0"&gt;Apples&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Oranges" id="fullscreen-breakpoint-option-1"&gt;Oranges&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Peaches" id="fullscreen-breakpoint-option-2"&gt;Peaches&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Grapes" id="fullscreen-breakpoint-option-3"&gt;Grapes&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Cherries" id="fullscreen-breakpoint-option-4"&gt;Cherries&lt;/auro-menuoption&gt;
    &lt;auro-menuoption static nomatch&gt;No matching option&lt;/auro-menuoption&gt;
  &lt;/auro-menu&gt;
&lt;/auro-combobox&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Suggestion vs. filter

<p>The combobox has two behaviors: <code>suggestion</code> and <code>filter</code>. The default behavior is <code>suggestion</code>.</p>
<p>With <code>behavior="suggestion"</code>, the menu options are suggestions, and the user can type any value into the input.</p>
<p>With <code>behavior="filter"</code>, the user doesn't have to enter a value, but once they type into the input, they must choose one of the menu options for the input to be valid.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/suggestion.html) -->
<!-- The below content is automatically added from ./../apiExamples/suggestion.html -->
<auro-combobox behavior="suggestion">
<span slot="ariaLabel.bib.close">Close combobox</span>
<span slot="ariaLabel.input.clear">Clear name</span>
<span slot="bib.fullscreen.headline">Bib header</span>
<span slot="label">Name (suggestion behavior)</span>
<auro-menu>
<auro-menuoption value="Apples" id="suggestion-option-0">Apples</auro-menuoption>
<auro-menuoption value="Oranges" id="suggestion-option-1">Oranges</auro-menuoption>
<auro-menuoption value="Peaches" id="suggestion-option-2">Peaches</auro-menuoption>
<auro-menuoption value="Grapes" id="suggestion-option-3">Grapes</auro-menuoption>
<auro-menuoption value="Cherries" id="suggestion-option-4">Cherries</auro-menuoption>
<auro-menuoption static nomatch>No matching option</auro-menuoption>
</auro-menu>
</auro-combobox>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/suggestion.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/suggestion.html -->

<pre class="language-html"><code class="language-html">&lt;auro-combobox behavior="suggestion"&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close combobox&lt;/span&gt;
  &lt;span slot="ariaLabel.input.clear"&gt;Clear name&lt;/span&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Bib header&lt;/span&gt;
  &lt;span slot="label"&gt;Name (suggestion behavior)&lt;/span&gt;
  &lt;auro-menu&gt;
    &lt;auro-menuoption value="Apples" id="suggestion-option-0"&gt;Apples&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Oranges" id="suggestion-option-1"&gt;Oranges&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Peaches" id="suggestion-option-2"&gt;Peaches&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Grapes" id="suggestion-option-3"&gt;Grapes&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Cherries" id="suggestion-option-4"&gt;Cherries&lt;/auro-menuoption&gt;
    &lt;auro-menuoption static nomatch&gt;No matching option&lt;/auro-menuoption&gt;
  &lt;/auro-menu&gt;
&lt;/auro-combobox&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/filter.html) -->
<!-- The below content is automatically added from ./../apiExamples/filter.html -->
<auro-combobox behavior="filter" setCustomValidityValueMissingFilter="Please select an option from the list">
<span slot="ariaLabel.bib.close">Close combobox</span>
<span slot="ariaLabel.input.clear">Clear name</span>
<span slot="bib.fullscreen.headline">Bib header</span>
<span slot="label">Name (filter behavior)</span>
<auro-menu>
<auro-menuoption value="Apples" id="filter-option-0">Apples</auro-menuoption>
<auro-menuoption value="Oranges" id="filter-option-1">Oranges</auro-menuoption>
<auro-menuoption value="Peaches" id="filter-option-2">Peaches</auro-menuoption>
<auro-menuoption value="Grapes" id="filter-option-3">Grapes</auro-menuoption>
<auro-menuoption value="Cherries" id="filter-option-4">Cherries</auro-menuoption>
<auro-menuoption static nomatch>No matching option</auro-menuoption>
</auro-menu>
</auro-combobox>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/filter.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/filter.html -->

<pre class="language-html"><code class="language-html">&lt;auro-combobox behavior="filter" setCustomValidityValueMissingFilter="Please select an option from the list"&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close combobox&lt;/span&gt;
  &lt;span slot="ariaLabel.input.clear"&gt;Clear name&lt;/span&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Bib header&lt;/span&gt;
  &lt;span slot="label"&gt;Name (filter behavior)&lt;/span&gt;
  &lt;auro-menu&gt;
    &lt;auro-menuoption value="Apples" id="filter-option-0"&gt;Apples&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Oranges" id="filter-option-1"&gt;Oranges&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Peaches" id="filter-option-2"&gt;Peaches&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Grapes" id="filter-option-3"&gt;Grapes&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Cherries" id="filter-option-4"&gt;Cherries&lt;/auro-menuoption&gt;
    &lt;auro-menuoption static nomatch&gt;No matching option&lt;/auro-menuoption&gt;
  &lt;/auro-menu&gt;
&lt;/auro-combobox&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Input type

<p>Set <code>type</code> to apply that type to the combobox's input, such as <code>credit-card</code>. Use the <code>triggerIcon</code> attribute to show the user an icon for the expected input type. Icon rendering is currently limited to <code>type="credit-card"</code>. With any other type, <code>triggerIcon</code> doesn't show an icon.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/type_credit-card.html) -->
<!-- The below content is automatically added from ./../apiExamples/type_credit-card.html -->
<auro-combobox type="credit-card" triggerIcon>
<span slot="bib.fullscreen.headline">Credit card</span>
<span slot="label">Credit card number</span>
<span slot="ariaLabel.input.clear">Clear credit card number</span>
<span slot="ariaLabel.bib.close">Close combobox</span>
<auro-menu>
<auro-menuoption value="4500000000000000" id="option-cc-0">
<auro-icon category="payment" customcolor name="cc-visa"></auro-icon>
        4500 0000 0000 0000
</auro-menuoption>
<auro-menuoption value="340000000000000" id="option-cc-1">
<auro-icon category="payment" customcolor name="cc-amex"></auro-icon>
        3400 000000 00000
</auro-menuoption>
<auro-menuoption value="30000000000000" id="option-cc-2">
<auro-icon category="payment" customcolor name="cc-dinersclub"></auro-icon>
        3000 000000 0000
</auro-menuoption>
<auro-menuoption value="5100000000000000" id="option-cc-4">
<auro-icon category="payment" customcolor name="cc-mastercard"></auro-icon>
        5000 0000 0000 0000
</auro-menuoption>
<auro-menuoption value="6011000000000000" id="option-cc-5">
<auro-icon category="payment" customcolor name="cc-discover"></auro-icon>
        6000 0000 0000 0000
</auro-menuoption>
<auro-menuoption static nomatch>No matching credit card saved</auro-menuoption>
</auro-menu>
</auro-combobox>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/type_credit-card.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/type_credit-card.html -->

<pre class="language-html"><code class="language-html">&lt;auro-combobox type="credit-card" triggerIcon&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Credit card&lt;/span&gt;
  &lt;span slot="label"&gt;Credit card number&lt;/span&gt;
  &lt;span slot="ariaLabel.input.clear"&gt;Clear credit card number&lt;/span&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close combobox&lt;/span&gt;
  &lt;auro-menu&gt;
    &lt;auro-menuoption value="4500000000000000" id="option-cc-0"&gt;
      &lt;auro-icon category="payment" customcolor name="cc-visa"&gt;&lt;/auro-icon&gt;
      4500 0000 0000 0000
    &lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="340000000000000" id="option-cc-1"&gt;
      &lt;auro-icon category="payment" customcolor name="cc-amex"&gt;&lt;/auro-icon&gt;
      3400 000000 00000
    &lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="30000000000000" id="option-cc-2"&gt;
      &lt;auro-icon category="payment" customcolor name="cc-dinersclub"&gt;&lt;/auro-icon&gt;
      3000 000000 0000
    &lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="5100000000000000" id="option-cc-4"&gt;
      &lt;auro-icon category="payment" customcolor name="cc-mastercard"&gt;&lt;/auro-icon&gt;
      5000 0000 0000 0000
    &lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="6011000000000000" id="option-cc-5"&gt;
      &lt;auro-icon category="payment" customcolor name="cc-discover"&gt;&lt;/auro-icon&gt;
      6000 0000 0000 0000
    &lt;/auro-menuoption&gt;
    &lt;auro-menuoption static nomatch&gt;No matching credit card saved&lt;/auro-menuoption&gt;
  &lt;/auro-menu&gt;
&lt;/auro-combobox&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Input mode

<p>Set <code>inputmode</code> to choose which on-screen keyboard mobile devices show. For example, <code>inputmode="numeric"</code> shows a number pad instead of the full keyboard, which makes digits easier to enter.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/inputmode.html) -->
<!-- The below content is automatically added from ./../apiExamples/inputmode.html -->
<auro-combobox inputmode="numeric">
<span slot="bib.fullscreen.headline">Bib header</span>
<span slot="label">Name</span>
<span slot="ariaLabel.input.clear">Clear name</span>
<span slot="ariaLabel.bib.close">Close combobox</span>
<auro-menu>
<auro-menuoption value="1" id="inputmode-option-0">1</auro-menuoption>
<auro-menuoption value="2" id="inputmode-option-1">2</auro-menuoption>
<auro-menuoption value="3" id="inputmode-option-2">3</auro-menuoption>
<auro-menuoption value="4" id="inputmode-option-3">4</auro-menuoption>
<auro-menuoption value="5" id="inputmode-option-4">5</auro-menuoption>
<auro-menuoption static nomatch>No matching option</auro-menuoption>
</auro-menu>
</auro-combobox>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/inputmode.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/inputmode.html -->

<pre class="language-html"><code class="language-html">&lt;auro-combobox inputmode="numeric"&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Bib header&lt;/span&gt;
  &lt;span slot="label"&gt;Name&lt;/span&gt;
  &lt;span slot="ariaLabel.input.clear"&gt;Clear name&lt;/span&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close combobox&lt;/span&gt;
  &lt;auro-menu&gt;
    &lt;auro-menuoption value="1" id="inputmode-option-0"&gt;1&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="2" id="inputmode-option-1"&gt;2&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="3" id="inputmode-option-2"&gt;3&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="4" id="inputmode-option-3"&gt;4&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="5" id="inputmode-option-4"&gt;5&lt;/auro-menuoption&gt;
    &lt;auro-menuoption static nomatch&gt;No matching option&lt;/auro-menuoption&gt;
  &lt;/auro-menu&gt;
&lt;/auro-combobox&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Turn off filtering

<p>Set <code>noFilter</code> to show every option no matter what the user types. Use it when you filter the <code>&lt;auro-menuoption&gt;</code> elements yourself, such as with results from a city search API.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/no-filter.html) -->
<!-- The below content is automatically added from ./../apiExamples/no-filter.html -->
<auro-combobox noFilter>
<span slot="bib.fullscreen.headline">Combobox without filtering</span>
<span slot="label">Name</span>
<span slot="ariaLabel.input.clear">Clear name</span>
<span slot="ariaLabel.bib.close">Close combobox</span>
<auro-menu>
<auro-menuoption value="Apples" id="no-filter-option-0">Apples</auro-menuoption>
<auro-menuoption value="Oranges" id="no-filter-option-1">Oranges</auro-menuoption>
<auro-menuoption value="Peaches" id="no-filter-option-2">Peaches</auro-menuoption>
<auro-menuoption value="Grapes" id="no-filter-option-3">Grapes</auro-menuoption>
<auro-menuoption value="Cherries" id="no-filter-option-4">Cherries</auro-menuoption>
<auro-menuoption static nomatch>No matching option</auro-menuoption>
</auro-menu>
</auro-combobox>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/no-filter.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/no-filter.html -->

<pre class="language-html"><code class="language-html">&lt;auro-combobox noFilter&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Combobox without filtering&lt;/span&gt;
  &lt;span slot="label"&gt;Name&lt;/span&gt;
  &lt;span slot="ariaLabel.input.clear"&gt;Clear name&lt;/span&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close combobox&lt;/span&gt;
  &lt;auro-menu&gt;
    &lt;auro-menuoption value="Apples" id="no-filter-option-0"&gt;Apples&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Oranges" id="no-filter-option-1"&gt;Oranges&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Peaches" id="no-filter-option-2"&gt;Peaches&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Grapes" id="no-filter-option-3"&gt;Grapes&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Cherries" id="no-filter-option-4"&gt;Cherries&lt;/auro-menuoption&gt;
    &lt;auro-menuoption static nomatch&gt;No matching option&lt;/auro-menuoption&gt;
  &lt;/auro-menu&gt;
&lt;/auro-combobox&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Persist input

<p>Set <code>persistInput</code> to keep the user's typed text in the input when they select an option, instead of replacing it with the option's text. Use it with display values and dynamic menus.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/persist-input.html) -->
<!-- The below content is automatically added from ./../apiExamples/persist-input.html -->
<auro-combobox
    required
    persistInput
    setCustomValidityValueMissing="Please select an option from the list."
    >
<span slot="bib.fullscreen.headline">Persistent input</span>
<span slot="label">Persistent input</span>
<span slot="ariaLabel.input.clear">Clear selection</span>
<span slot="ariaLabel.bib.close">Close combobox</span>
<auro-menu>
<auro-menuoption value="Apples" id="persist-input-option-0">
        Apples
<div slot="displayValue">Apples</div>
</auro-menuoption>
<auro-menuoption value="Oranges" id="persist-input-option-1">
        Oranges
<div slot="displayValue">Oranges</div>
</auro-menuoption>
<auro-menuoption value="Peaches" id="persist-input-option-2">
        Peaches
<div slot="displayValue">Peaches</div>
</auro-menuoption>
<auro-menuoption value="Grapes" id="persist-input-option-3">
        Grapes
<div slot="displayValue">Grapes</div>
</auro-menuoption>
<auro-menuoption value="Cherries" id="persist-input-option-4">
        Cherries
<div slot="displayValue">Cherries</div>
</auro-menuoption>
</auro-menu>
</auro-combobox>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/persist-input.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/persist-input.html -->

<pre class="language-html"><code class="language-html">&lt;auro-combobox
  required
  persistInput
  setCustomValidityValueMissing="Please select an option from the list."
  &gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Persistent input&lt;/span&gt;
  &lt;span slot="label"&gt;Persistent input&lt;/span&gt;
  &lt;span slot="ariaLabel.input.clear"&gt;Clear selection&lt;/span&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close combobox&lt;/span&gt;
  &lt;auro-menu&gt;
    &lt;auro-menuoption value="Apples" id="persist-input-option-0"&gt;
      Apples
      &lt;div slot="displayValue"&gt;Apples&lt;/div&gt;
    &lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Oranges" id="persist-input-option-1"&gt;
      Oranges
      &lt;div slot="displayValue"&gt;Oranges&lt;/div&gt;
    &lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Peaches" id="persist-input-option-2"&gt;
      Peaches
      &lt;div slot="displayValue"&gt;Peaches&lt;/div&gt;
    &lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Grapes" id="persist-input-option-3"&gt;
      Grapes
      &lt;div slot="displayValue"&gt;Grapes&lt;/div&gt;
    &lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Cherries" id="persist-input-option-4"&gt;
      Cherries
      &lt;div slot="displayValue"&gt;Cherries&lt;/div&gt;
    &lt;/auro-menuoption&gt;
  &lt;/auro-menu&gt;
&lt;/auro-combobox&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Disable component

<p>Use the <code>disabled</code> attribute to turn off the combobox. A disabled combobox is shown in a disabled style, can't receive focus, and doesn't respond to the keyboard or pointer.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/disabled.html) -->
<!-- The below content is automatically added from ./../apiExamples/disabled.html -->
<auro-combobox disabled>
<span slot="bib.fullscreen.headline">Bib header</span>
<span slot="label">Name</span>
<span slot="ariaLabel.input.clear">Clear name</span>
<span slot="ariaLabel.bib.close">Close combobox</span>
<auro-menu>
<auro-menuoption value="Apples" id="disabled-option-0">Apples</auro-menuoption>
<auro-menuoption value="Oranges" id="disabled-option-1">Oranges</auro-menuoption>
<auro-menuoption value="Peaches" id="disabled-option-2">Peaches</auro-menuoption>
<auro-menuoption value="Grapes" id="disabled-option-3">Grapes</auro-menuoption>
<auro-menuoption value="Cherries" id="disabled-option-4">Cherries</auro-menuoption>
<auro-menuoption static nomatch>No matching option</auro-menuoption>
</auro-menu>
</auro-combobox>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/disabled.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/disabled.html -->

<pre class="language-html"><code class="language-html">&lt;auro-combobox disabled&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Bib header&lt;/span&gt;
  &lt;span slot="label"&gt;Name&lt;/span&gt;
  &lt;span slot="ariaLabel.input.clear"&gt;Clear name&lt;/span&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close combobox&lt;/span&gt;
  &lt;auro-menu&gt;
    &lt;auro-menuoption value="Apples" id="disabled-option-0"&gt;Apples&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Oranges" id="disabled-option-1"&gt;Oranges&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Peaches" id="disabled-option-2"&gt;Peaches&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Grapes" id="disabled-option-3"&gt;Grapes&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Cherries" id="disabled-option-4"&gt;Cherries&lt;/auro-menuoption&gt;
    &lt;auro-menuoption static nomatch&gt;No matching option&lt;/auro-menuoption&gt;
  &lt;/auro-menu&gt;
&lt;/auro-combobox&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Disable options

<p>The component can render one or more <code>disabled</code> options. When the user moves the active option with the keyboard or a screen reader, disabled options are skipped and the next enabled option becomes active.</p>
<p>When the user hovers over a disabled option with a pointer, nothing happens and the previous active option stays active.</p>
<p class="note">
<strong>Note:</strong> Setting <code>value</code> to the value of a <code>disabled</code> option doesn't select it. The combobox clears <code>value</code> and <code>optionSelected</code> to <code>undefined</code> instead. Disabling an option after it's selected doesn't currently clear the value.
</p>
<p class="note">
<strong>Note:</strong> Marking all options as disabled isn't supported. Disable the component instead.
</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/disabled-option.html) -->
<!-- The below content is automatically added from ./../apiExamples/disabled-option.html -->
<auro-combobox>
<span slot="bib.fullscreen.headline">Bib header</span>
<span slot="label">Name</span>
<span slot="ariaLabel.input.clear">Clear name</span>
<span slot="ariaLabel.bib.close">Close combobox</span>
<auro-menu>
<auro-menuoption value="Apples" id="disabled-option-option-0">Apples</auro-menuoption>
<auro-menuoption value="Oranges" id="disabled-option-option-1" disabled>Oranges</auro-menuoption>
<auro-menuoption value="Peaches" id="disabled-option-option-2">Peaches</auro-menuoption>
<auro-menuoption value="Grapes" id="disabled-option-option-3">Grapes</auro-menuoption>
<auro-menuoption value="Cherries" id="disabled-option-option-4" disabled>Cherries</auro-menuoption>
<auro-menuoption static nomatch>No matching option</auro-menuoption>
</auro-menu>
</auro-combobox>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/disabled-option.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/disabled-option.html -->

<pre class="language-html"><code class="language-html">&lt;auro-combobox&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Bib header&lt;/span&gt;
  &lt;span slot="label"&gt;Name&lt;/span&gt;
  &lt;span slot="ariaLabel.input.clear"&gt;Clear name&lt;/span&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close combobox&lt;/span&gt;
  &lt;auro-menu&gt;
    &lt;auro-menuoption value="Apples" id="disabled-option-option-0"&gt;Apples&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Oranges" id="disabled-option-option-1" disabled&gt;Oranges&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Peaches" id="disabled-option-option-2"&gt;Peaches&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Grapes" id="disabled-option-option-3"&gt;Grapes&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Cherries" id="disabled-option-option-4" disabled&gt;Cherries&lt;/auro-menuoption&gt;
    &lt;auro-menuoption static nomatch&gt;No matching option&lt;/auro-menuoption&gt;
  &lt;/auro-menu&gt;
&lt;/auro-combobox&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Require selection

<p>Set <code>required</code> to show an error when the user leaves the combobox empty.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/required.html) -->
<!-- The below content is automatically added from ./../apiExamples/required.html -->
<auro-combobox required>
<span slot="bib.fullscreen.headline">Bib header</span>
<span slot="label">Name</span>
<span slot="ariaLabel.input.clear">Clear name</span>
<span slot="ariaLabel.bib.close">Close combobox</span>
<auro-menu>
<auro-menuoption value="Apples" id="required-option-0">Apples</auro-menuoption>
<auro-menuoption value="Oranges" id="required-option-1">Oranges</auro-menuoption>
<auro-menuoption value="Peaches" id="required-option-2">Peaches</auro-menuoption>
<auro-menuoption value="Grapes" id="required-option-3">Grapes</auro-menuoption>
<auro-menuoption value="Cherries" id="required-option-4">Cherries</auro-menuoption>
<auro-menuoption value="Prefer Alaska" id="required-option-5">Prefer Alaska</auro-menuoption>
<auro-menuoption static nomatch>No matching option</auro-menuoption>
</auro-menu>
</auro-combobox>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/required.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/required.html -->

<pre class="language-html"><code class="language-html">&lt;auro-combobox required&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Bib header&lt;/span&gt;
  &lt;span slot="label"&gt;Name&lt;/span&gt;
  &lt;span slot="ariaLabel.input.clear"&gt;Clear name&lt;/span&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close combobox&lt;/span&gt;
  &lt;auro-menu&gt;
    &lt;auro-menuoption value="Apples" id="required-option-0"&gt;Apples&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Oranges" id="required-option-1"&gt;Oranges&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Peaches" id="required-option-2"&gt;Peaches&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Grapes" id="required-option-3"&gt;Grapes&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Cherries" id="required-option-4"&gt;Cherries&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Prefer Alaska" id="required-option-5"&gt;Prefer Alaska&lt;/auro-menuoption&gt;
    &lt;auro-menuoption static nomatch&gt;No matching option&lt;/auro-menuoption&gt;
  &lt;/auro-menu&gt;
&lt;/auro-combobox&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Force error state

<p>Set the <code>error</code> attribute to a message to keep the combobox in an error state, such as for an error returned from the server.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/error.html) -->
<!-- The below content is automatically added from ./../apiExamples/error.html -->
<auro-combobox error="Custom error message">
<span slot="bib.fullscreen.headline">Bib header</span>
<span slot="label">Name</span>
<span slot="ariaLabel.input.clear">Clear name</span>
<span slot="ariaLabel.bib.close">Close combobox</span>
<auro-menu>
<auro-menuoption value="Apples" id="error-option-0">Apples</auro-menuoption>
<auro-menuoption value="Oranges" id="error-option-1">Oranges</auro-menuoption>
<auro-menuoption value="Peaches" id="error-option-2">Peaches</auro-menuoption>
<auro-menuoption value="Grapes" id="error-option-3">Grapes</auro-menuoption>
<auro-menuoption value="Cherries" id="error-option-4">Cherries</auro-menuoption>
<auro-menuoption value="Prefer Alaska" id="error-option-5">Prefer Alaska</auro-menuoption>
<auro-menuoption static nomatch>No matching option</auro-menuoption>
</auro-menu>
</auro-combobox>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/error.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/error.html -->

<pre class="language-html"><code class="language-html">&lt;auro-combobox error="Custom error message"&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Bib header&lt;/span&gt;
  &lt;span slot="label"&gt;Name&lt;/span&gt;
  &lt;span slot="ariaLabel.input.clear"&gt;Clear name&lt;/span&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close combobox&lt;/span&gt;
  &lt;auro-menu&gt;
    &lt;auro-menuoption value="Apples" id="error-option-0"&gt;Apples&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Oranges" id="error-option-1"&gt;Oranges&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Peaches" id="error-option-2"&gt;Peaches&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Grapes" id="error-option-3"&gt;Grapes&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Cherries" id="error-option-4"&gt;Cherries&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Prefer Alaska" id="error-option-5"&gt;Prefer Alaska&lt;/auro-menuoption&gt;
    &lt;auro-menuoption static nomatch&gt;No matching option&lt;/auro-menuoption&gt;
  &lt;/auro-menu&gt;
&lt;/auro-combobox&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Custom validation messages

<p>The combobox provides several properties to customize the error messages displayed for different validation states:</p>
<ul>
<li><strong><code>setCustomValidity</code></strong>: Replaces the message for every validation error, except the filter-mode message from <code>setCustomValidityValueMissingFilter</code>.</li>
<li><strong><code>setCustomValidityCustomError</code></strong>: Sets the message shown while the <code>error</code> attribute is set.</li>
<li><strong><code>setCustomValidityValueMissing</code></strong>: Sets the message shown when the component is <code>required</code> and the user leaves it empty.</li>
<li><strong><code>setCustomValidityValueMissingFilter</code></strong>: Sets the message shown when <code>behavior="filter"</code> and the user types text without choosing a menu option. Set it as an attribute: setting only the property doesn't currently change the message.</li>
</ul>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/custom-validity-message.html) -->
<!-- The below content is automatically added from ./../apiExamples/custom-validity-message.html -->
<auro-combobox required setCustomValidityValueMissing="Please select a fruit from the list.">
<span slot="bib.fullscreen.headline">Bib header</span>
<span slot="label">Name</span>
<span slot="ariaLabel.input.clear">Clear name</span>
<span slot="ariaLabel.bib.close">Close combobox</span>
<auro-menu>
<auro-menuoption value="Apples" id="custom-validity-message-option-0">Apples</auro-menuoption>
<auro-menuoption value="Oranges" id="custom-validity-message-option-1">Oranges</auro-menuoption>
<auro-menuoption value="Peaches" id="custom-validity-message-option-2">Peaches</auro-menuoption>
<auro-menuoption value="Grapes" id="custom-validity-message-option-3">Grapes</auro-menuoption>
<auro-menuoption value="Cherries" id="custom-validity-message-option-4">Cherries</auro-menuoption>
<auro-menuoption value="Prefer Alaska" id="custom-validity-message-option-5">Prefer Alaska</auro-menuoption>
<auro-menuoption static nomatch>No matching option</auro-menuoption>
</auro-menu>
</auro-combobox>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/custom-validity-message.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/custom-validity-message.html -->

<pre class="language-html"><code class="language-html">&lt;auro-combobox required setCustomValidityValueMissing="Please select a fruit from the list."&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Bib header&lt;/span&gt;
  &lt;span slot="label"&gt;Name&lt;/span&gt;
  &lt;span slot="ariaLabel.input.clear"&gt;Clear name&lt;/span&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close combobox&lt;/span&gt;
  &lt;auro-menu&gt;
    &lt;auro-menuoption value="Apples" id="custom-validity-message-option-0"&gt;Apples&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Oranges" id="custom-validity-message-option-1"&gt;Oranges&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Peaches" id="custom-validity-message-option-2"&gt;Peaches&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Grapes" id="custom-validity-message-option-3"&gt;Grapes&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Cherries" id="custom-validity-message-option-4"&gt;Cherries&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Prefer Alaska" id="custom-validity-message-option-5"&gt;Prefer Alaska&lt;/auro-menuoption&gt;
    &lt;auro-menuoption static nomatch&gt;No matching option&lt;/auro-menuoption&gt;
  &lt;/auro-menu&gt;
&lt;/auro-combobox&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### No validation

<p>When the <code>noValidate</code> attribute is present, the component doesn't validate automatically on blur. Use it when you handle validation yourself or only want to validate on form submission.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/no-validate.html) -->
<!-- The below content is automatically added from ./../apiExamples/no-validate.html -->
<auro-combobox required noValidate>
<span slot="bib.fullscreen.headline">Combobox without validation</span>
<span slot="label">Name</span>
<span slot="ariaLabel.input.clear">Clear name</span>
<span slot="ariaLabel.bib.close">Close combobox</span>
<auro-menu>
<auro-menuoption value="Apples" id="no-validate-option-0">Apples</auro-menuoption>
<auro-menuoption value="Oranges" id="no-validate-option-1">Oranges</auro-menuoption>
<auro-menuoption value="Peaches" id="no-validate-option-2">Peaches</auro-menuoption>
<auro-menuoption value="Grapes" id="no-validate-option-3">Grapes</auro-menuoption>
<auro-menuoption value="Cherries" id="no-validate-option-4">Cherries</auro-menuoption>
<auro-menuoption value="Prefer Alaska" id="no-validate-option-5">Prefer Alaska</auro-menuoption>
<auro-menuoption static nomatch>No matching option</auro-menuoption>
</auro-menu>
</auro-combobox>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/no-validate.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/no-validate.html -->

<pre class="language-html"><code class="language-html">&lt;auro-combobox required noValidate&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Combobox without validation&lt;/span&gt;
  &lt;span slot="label"&gt;Name&lt;/span&gt;
  &lt;span slot="ariaLabel.input.clear"&gt;Clear name&lt;/span&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close combobox&lt;/span&gt;
  &lt;auro-menu&gt;
    &lt;auro-menuoption value="Apples" id="no-validate-option-0"&gt;Apples&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Oranges" id="no-validate-option-1"&gt;Oranges&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Peaches" id="no-validate-option-2"&gt;Peaches&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Grapes" id="no-validate-option-3"&gt;Grapes&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Cherries" id="no-validate-option-4"&gt;Cherries&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Prefer Alaska" id="no-validate-option-5"&gt;Prefer Alaska&lt;/auro-menuoption&gt;
    &lt;auro-menuoption static nomatch&gt;No matching option&lt;/auro-menuoption&gt;
  &lt;/auro-menu&gt;
&lt;/auro-combobox&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Loading

<p>Use the <code>loading</code> attribute on <code>auro-menu</code> to display a loading state while menu options are being fetched. Define the <code>loadingIcon</code> and <code>loadingText</code> slots inside the menu to provide visual feedback during the loading state.</p>
<p>In this example, the combobox loads for 5 seconds before displaying the options.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/loading.html) -->
<!-- The below content is automatically added from ./../apiExamples/loading.html -->
<auro-combobox id="loadingExample">
<span slot="bib.fullscreen.headline">Loading combobox header</span>
<span slot="label">Please select a preference</span>
<span slot="ariaLabel.input.clear">Clear preference</span>
<span slot="ariaLabel.bib.close">Close combobox</span>
<auro-menu id="loadingExampleComboboxMenu">
<auro-loader slot="loadingIcon" orbit xs></auro-loader><span slot="loadingText">Loading...</span>
</auro-menu>
</auro-combobox>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/loading.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/loading.html -->

<pre class="language-html"><code class="language-html">&lt;auro-combobox id="loadingExample"&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Loading combobox header&lt;/span&gt;
  &lt;span slot="label"&gt;Please select a preference&lt;/span&gt;
  &lt;span slot="ariaLabel.input.clear"&gt;Clear preference&lt;/span&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close combobox&lt;/span&gt;
  &lt;auro-menu id="loadingExampleComboboxMenu"&gt;
    &lt;auro-loader slot="loadingIcon" orbit xs&gt;&lt;/auro-loader&gt;&lt;span slot="loadingText"&gt;Loading...&lt;/span&gt;
  &lt;/auro-menu&gt;
&lt;/auro-combobox&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Shape, size, and layout support

#### Emphasized layout

<p>Use the <code>emphasized</code> layout only on light backgrounds.</p>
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
<!-- The below content is automatically added from ./../apiExamples/emphasized/basic.html -->
<auro-combobox layout="emphasized" value="Oranges" shape="pill" size="xl" placeholder="Placeholder content" required style="width: 249px;">
<span slot="ariaLabel.bib.close">Close combobox</span>
<span slot="ariaLabel.input.clear">Clear name</span>
<span slot="bib.fullscreen.headline">Bib header</span>
<span slot="label">Name</span>
<auro-menu>
<auro-menuoption value="Apples" id="emphasized-basic-option-0">
        Apples
<div slot="displayValue">
<div class="mainText">Apples</div>
<div class="subText">Fruit</div>
</div>
</auro-menuoption>
<auro-menuoption value="Oranges" id="emphasized-basic-option-1">
        Oranges
<div slot="displayValue">
<div class="mainText">Oranges</div>
<div class="subText">Fruit</div>
</div>
</auro-menuoption>
<auro-menuoption value="Peaches" id="emphasized-basic-option-2">
        Peaches
<div slot="displayValue">
<div class="mainText">Peaches</div>
<div class="subText">Fruit</div>
</div>
</auro-menuoption>
<auro-menuoption value="Grapes" id="emphasized-basic-option-3">
        Grapes
<div slot="displayValue">
<div class="mainText">Grapes</div>
<div class="subText">Fruit</div>
</div>
</auro-menuoption>
<auro-menuoption value="Cherries" id="emphasized-basic-option-4">
        Cherries
<div slot="displayValue">
<div class="mainText">Cherries</div>
<div class="subText">Fruit</div>
</div>
</auro-menuoption>
<auro-menuoption static nomatch>No matching option</auro-menuoption>
</auro-menu>
<span slot="helpText">
      Help text: Lorem ipsum solar lorem ipsum solar
</span>
</auro-combobox>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/emphasized/basic.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/emphasized/basic.html -->

<pre class="language-html"><code class="language-html">&lt;auro-combobox layout="emphasized" value="Oranges" shape="pill" size="xl" placeholder="Placeholder content" required style="width: 249px;"&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close combobox&lt;/span&gt;
  &lt;span slot="ariaLabel.input.clear"&gt;Clear name&lt;/span&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Bib header&lt;/span&gt;
  &lt;span slot="label"&gt;Name&lt;/span&gt;
  &lt;auro-menu&gt;
    &lt;auro-menuoption value="Apples" id="emphasized-basic-option-0"&gt;
      Apples
      &lt;div slot="displayValue"&gt;
        &lt;div class="mainText"&gt;Apples&lt;/div&gt;
        &lt;div class="subText"&gt;Fruit&lt;/div&gt;
      &lt;/div&gt;
    &lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Oranges" id="emphasized-basic-option-1"&gt;
      Oranges
      &lt;div slot="displayValue"&gt;
        &lt;div class="mainText"&gt;Oranges&lt;/div&gt;
        &lt;div class="subText"&gt;Fruit&lt;/div&gt;
      &lt;/div&gt;
    &lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Peaches" id="emphasized-basic-option-2"&gt;
      Peaches
      &lt;div slot="displayValue"&gt;
        &lt;div class="mainText"&gt;Peaches&lt;/div&gt;
        &lt;div class="subText"&gt;Fruit&lt;/div&gt;
      &lt;/div&gt;
    &lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Grapes" id="emphasized-basic-option-3"&gt;
      Grapes
      &lt;div slot="displayValue"&gt;
        &lt;div class="mainText"&gt;Grapes&lt;/div&gt;
        &lt;div class="subText"&gt;Fruit&lt;/div&gt;
      &lt;/div&gt;
    &lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Cherries" id="emphasized-basic-option-4"&gt;
      Cherries
      &lt;div slot="displayValue"&gt;
        &lt;div class="mainText"&gt;Cherries&lt;/div&gt;
        &lt;div class="subText"&gt;Fruit&lt;/div&gt;
      &lt;/div&gt;
    &lt;/auro-menuoption&gt;
    &lt;auro-menuoption static nomatch&gt;No matching option&lt;/auro-menuoption&gt;
  &lt;/auro-menu&gt;
  &lt;span slot="helpText"&gt;
    Help text: Lorem ipsum solar lorem ipsum solar
  &lt;/span&gt;
&lt;/auro-combobox&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

#### Snowflake layout

<p>The <code>snowflake</code> layout is a unique, one-off layout that doesn't follow the normal pattern. Use it only as shown in the following example.</p>
<p>Use the <code>snowflake</code> layout only on dark backgrounds, with <code>appearance="inverse"</code>.</p>
<div class="exampleWrapper--ondark">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/snowflake/basic.html) -->
<!-- The below content is automatically added from ./../apiExamples/snowflake/basic.html -->
<auro-combobox layout="snowflake" shape="snowflake" size="lg" placeholder="Placeholder content" required appearance="inverse" style="width: 249px;">
<span slot="ariaLabel.bib.close">Close combobox</span>
<span slot="ariaLabel.input.clear">Clear name</span>
<span slot="bib.fullscreen.headline">Bib header</span>
<span slot="label">Name</span>
<auro-menu>
<auro-menuoption value="Apples" id="snowflake-basic-option-0">Apples</auro-menuoption>
<auro-menuoption value="Oranges" id="snowflake-basic-option-1">Oranges</auro-menuoption>
<auro-menuoption value="Peaches" id="snowflake-basic-option-2">Peaches</auro-menuoption>
<auro-menuoption value="Grapes" id="snowflake-basic-option-3">Grapes</auro-menuoption>
<auro-menuoption value="Cherries" id="snowflake-basic-option-4">Cherries</auro-menuoption>
<auro-menuoption static nomatch>No matching option</auro-menuoption>
</auro-menu>
<span slot="helpText">
      Help text: Lorem ipsum solar lorem ipsum solar
</span>
</auro-combobox>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/snowflake/basic.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/snowflake/basic.html -->

<pre class="language-html"><code class="language-html">&lt;auro-combobox layout="snowflake" shape="snowflake" size="lg" placeholder="Placeholder content" required appearance="inverse" style="width: 249px;"&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close combobox&lt;/span&gt;
  &lt;span slot="ariaLabel.input.clear"&gt;Clear name&lt;/span&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Bib header&lt;/span&gt;
  &lt;span slot="label"&gt;Name&lt;/span&gt;
  &lt;auro-menu&gt;
    &lt;auro-menuoption value="Apples" id="snowflake-basic-option-0"&gt;Apples&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Oranges" id="snowflake-basic-option-1"&gt;Oranges&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Peaches" id="snowflake-basic-option-2"&gt;Peaches&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Grapes" id="snowflake-basic-option-3"&gt;Grapes&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Cherries" id="snowflake-basic-option-4"&gt;Cherries&lt;/auro-menuoption&gt;
    &lt;auro-menuoption static nomatch&gt;No matching option&lt;/auro-menuoption&gt;
  &lt;/auro-menu&gt;
  &lt;span slot="helpText"&gt;
    Help text: Lorem ipsum solar lorem ipsum solar
  &lt;/span&gt;
&lt;/auro-combobox&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## Method examples

### reset()

<p>Resets the component to its initial state, clearing the value, input text, and validation state.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/reset-state.html) -->
<!-- The below content is automatically added from ./../apiExamples/reset-state.html -->
<auro-button id="resetStateBtn">Reset</auro-button>
<br /><br />
<auro-combobox id="resetStateExample" required>
<span slot="bib.fullscreen.headline">Bib header</span>
<span slot="label">Name</span>
<span slot="ariaLabel.input.clear">Clear name</span>
<span slot="ariaLabel.bib.close">Close combobox</span>
<auro-menu>
<auro-menuoption value="Apples" id="reset-state-option-0">Apples</auro-menuoption>
<auro-menuoption value="Oranges" id="reset-state-option-1">Oranges</auro-menuoption>
<auro-menuoption value="Peaches" id="reset-state-option-2">Peaches</auro-menuoption>
<auro-menuoption value="Grapes" id="reset-state-option-3">Grapes</auro-menuoption>
<auro-menuoption value="Cherries" id="reset-state-option-4">Cherries</auro-menuoption>
<auro-menuoption static nomatch>No matching option</auro-menuoption>
</auro-menu>
</auro-combobox>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/reset-state.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/reset-state.html -->

<pre class="language-html"><code class="language-html">&lt;auro-button id="resetStateBtn"&gt;Reset&lt;/auro-button&gt;
&lt;br /&gt;&lt;br /&gt;
&#10;&lt;auro-combobox id="resetStateExample" required&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Bib header&lt;/span&gt;
  &lt;span slot="label"&gt;Name&lt;/span&gt;
  &lt;span slot="ariaLabel.input.clear"&gt;Clear name&lt;/span&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close combobox&lt;/span&gt;
  &lt;auro-menu&gt;
    &lt;auro-menuoption value="Apples" id="reset-state-option-0"&gt;Apples&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Oranges" id="reset-state-option-1"&gt;Oranges&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Peaches" id="reset-state-option-2"&gt;Peaches&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Grapes" id="reset-state-option-3"&gt;Grapes&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="Cherries" id="reset-state-option-4"&gt;Cherries&lt;/auro-menuoption&gt;
    &lt;auro-menuoption static nomatch&gt;No matching option&lt;/auro-menuoption&gt;
  &lt;/auro-menu&gt;
&lt;/auro-combobox&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/reset-state.js) -->
<!-- The below code snippet is automatically added from ./../apiExamples/reset-state.js -->

<pre class="language-js"><code class="language-js">export function resetStateExample() {
  const elem = document.querySelector('#resetStateExample');
&#10;  document.querySelector('#resetStateBtn').addEventListener('click', () =&gt; {
    elem.reset();
  });
}</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## CSS shadow part examples

<p>Use the <code>::part()</code> pseudo-element to style elements inside the component's shadow DOM, as in this example.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/css-parts.html) -->
<!-- The below content is automatically added from ./../apiExamples/css-parts.html -->
<style>
    auro-combobox.css-parts-demo::part(helpText) {
      color: green;
    }
    auro-combobox.css-parts-demo::part(dropdownSize) {
      max-height: 200px;
    }
</style>
<auro-combobox class="css-parts-demo">
<span slot="bib.fullscreen.headline">Bib header</span>
<span slot="label">CSS parts example</span>
<span slot="ariaLabel.input.clear">Clear selection</span>
<span slot="ariaLabel.bib.close">Close combobox</span>
<span slot="helpText">This combobox has custom styles applied with CSS shadow parts.</span>
<auro-menu>
<auro-menuoption value="one">Option one</auro-menuoption>
<auro-menuoption value="two">Option two</auro-menuoption>
<auro-menuoption value="three">Option three</auro-menuoption>
</auro-menu>
</auro-combobox>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/css-parts.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/css-parts.html -->

<pre class="language-html"><code class="language-html">&lt;style&gt;
  auro-combobox.css-parts-demo::part(helpText) {
    color: green;
  }
  auro-combobox.css-parts-demo::part(dropdownSize) {
    max-height: 200px;
  }
&lt;/style&gt;
&lt;auro-combobox class="css-parts-demo"&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Bib header&lt;/span&gt;
  &lt;span slot="label"&gt;CSS parts example&lt;/span&gt;
  &lt;span slot="ariaLabel.input.clear"&gt;Clear selection&lt;/span&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close combobox&lt;/span&gt;
  &lt;span slot="helpText"&gt;This combobox has custom styles applied with CSS shadow parts.&lt;/span&gt;
  &lt;auro-menu&gt;
    &lt;auro-menuoption value="one"&gt;Option one&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="two"&gt;Option two&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="three"&gt;Option three&lt;/auro-menuoption&gt;
  &lt;/auro-menu&gt;
&lt;/auro-combobox&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## Common usage patterns

### Swap values between two comboboxes

<p>Two combobox instances can have their values swapped programmatically. This is a common pattern in travel search forms where the user needs to reverse origin and destination.</p>
<ol>
<li>Select a value in one or both comboboxes.</li>
<li>Click the swap button between them.
<p>The values of the two comboboxes are exchanged. Each combobox updates its input and selected option to reflect the other's previous value.</p>
</li>
</ol>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/swap-value.html) -->
<!-- The below content is automatically added from ./../apiExamples/swap-value.html -->
<div id="swapExample">
<auro-combobox id="swapExampleLeft">
<span slot="bib.fullscreen.headline">Left combobox header</span>
<span slot="label">Name</span>
<span slot="ariaLabel.input.clear">Clear name</span>
<span slot="ariaLabel.bib.close">Close combobox</span>
<auro-menu>
<auro-menuoption value="Apples" id="swap-value-1-option-0">Apples</auro-menuoption>
<auro-menuoption value="Oranges" id="swap-value-1-option-1">Oranges</auro-menuoption>
<auro-menuoption value="Peaches" id="swap-value-1-option-2">Peaches</auro-menuoption>
<auro-menuoption value="Grapes" id="swap-value-1-option-3">Grapes</auro-menuoption>
<auro-menuoption value="Cherries" id="swap-value-1-option-4">Cherries</auro-menuoption>
<auro-menuoption static nomatch>No matching option</auro-menuoption>
</auro-menu>
</auro-combobox>
<auro-button id="swapExampleBtn" shape="circle">
<span slot="ariaLabel">Swap values</span>
<auro-icon
        customColor
        category="terminal" 
        name="round-trip-arrows">
</auro-icon>
</auro-button>
<auro-combobox id="swapExampleRight">
<span slot="bib.fullscreen.headline">Right combobox header</span>
<span slot="label">Name</span>
<span slot="ariaLabel.input.clear">Clear name</span>
<span slot="ariaLabel.bib.close">Close combobox</span>
<auro-menu>
<auro-menuoption value="Apples" id="swap-value-2-option-0">Apples</auro-menuoption>
<auro-menuoption value="Oranges" id="swap-value-2-option-1">Oranges</auro-menuoption>
<auro-menuoption value="Peaches" id="swap-value-2-option-2">Peaches</auro-menuoption>
<auro-menuoption value="Grapes" id="swap-value-2-option-3">Grapes</auro-menuoption>
<auro-menuoption value="Cherries" id="swap-value-2-option-4">Cherries</auro-menuoption>
<auro-menuoption static nomatch>No matching option</auro-menuoption>
</auro-menu>
</auro-combobox>
</div>
<style>
    #swapExample {
      display: flex;
      flex-direction: row;
      align-items: center;
    }
    #swapExampleLeft,
    #swapExampleRight {
      flex: 1;
    }
    #swapExampleBtn {
      margin: 0 5px;
    }
</style>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/swap-value.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/swap-value.html -->

<pre class="language-html"><code class="language-html">&lt;div id="swapExample"&gt;
  &lt;auro-combobox id="swapExampleLeft"&gt;
    &lt;span slot="bib.fullscreen.headline"&gt;Left combobox header&lt;/span&gt;
    &lt;span slot="label"&gt;Name&lt;/span&gt;
    &lt;span slot="ariaLabel.input.clear"&gt;Clear name&lt;/span&gt;
    &lt;span slot="ariaLabel.bib.close"&gt;Close combobox&lt;/span&gt;
    &lt;auro-menu&gt;
      &lt;auro-menuoption value="Apples" id="swap-value-1-option-0"&gt;Apples&lt;/auro-menuoption&gt;
      &lt;auro-menuoption value="Oranges" id="swap-value-1-option-1"&gt;Oranges&lt;/auro-menuoption&gt;
      &lt;auro-menuoption value="Peaches" id="swap-value-1-option-2"&gt;Peaches&lt;/auro-menuoption&gt;
      &lt;auro-menuoption value="Grapes" id="swap-value-1-option-3"&gt;Grapes&lt;/auro-menuoption&gt;
      &lt;auro-menuoption value="Cherries" id="swap-value-1-option-4"&gt;Cherries&lt;/auro-menuoption&gt;
      &lt;auro-menuoption static nomatch&gt;No matching option&lt;/auro-menuoption&gt;
    &lt;/auro-menu&gt;
  &lt;/auro-combobox&gt;
  &lt;auro-button id="swapExampleBtn" shape="circle"&gt;
    &lt;span slot="ariaLabel"&gt;Swap values&lt;/span&gt;
    &lt;auro-icon
      customColor
      category="terminal" 
      name="round-trip-arrows"&gt;
    &lt;/auro-icon&gt;
  &lt;/auro-button&gt;
  &lt;auro-combobox id="swapExampleRight"&gt;
    &lt;span slot="bib.fullscreen.headline"&gt;Right combobox header&lt;/span&gt;
    &lt;span slot="label"&gt;Name&lt;/span&gt;
    &lt;span slot="ariaLabel.input.clear"&gt;Clear name&lt;/span&gt;
    &lt;span slot="ariaLabel.bib.close"&gt;Close combobox&lt;/span&gt;
    &lt;auro-menu&gt;
      &lt;auro-menuoption value="Apples" id="swap-value-2-option-0"&gt;Apples&lt;/auro-menuoption&gt;
      &lt;auro-menuoption value="Oranges" id="swap-value-2-option-1"&gt;Oranges&lt;/auro-menuoption&gt;
      &lt;auro-menuoption value="Peaches" id="swap-value-2-option-2"&gt;Peaches&lt;/auro-menuoption&gt;
      &lt;auro-menuoption value="Grapes" id="swap-value-2-option-3"&gt;Grapes&lt;/auro-menuoption&gt;
      &lt;auro-menuoption value="Cherries" id="swap-value-2-option-4"&gt;Cherries&lt;/auro-menuoption&gt;
      &lt;auro-menuoption static nomatch&gt;No matching option&lt;/auro-menuoption&gt;
    &lt;/auro-menu&gt;
  &lt;/auro-combobox&gt;
&lt;/div&gt;
&lt;style&gt;
  #swapExample {
    display: flex;
    flex-direction: row;
    align-items: center;
  }
  #swapExampleLeft,
  #swapExampleRight {
    flex: 1;
  }
  #swapExampleBtn {
    margin: 0 5px;
  }
&lt;/style&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/swap-value.js) -->
<!-- The below code snippet is automatically added from ./../apiExamples/swap-value.js -->

<pre class="language-js"><code class="language-js">export function swapValueExample() {
  const btn = document.querySelector('#swapExampleBtn');
  const comboboxOne = document.querySelector('#swapExampleLeft');
  const comboboxTwo = document.querySelector('#swapExampleRight');
&#10;  btn.addEventListener('click', () =&gt; {
    console.warn('swap value example button clicked');
    const valueOne = comboboxOne.value;
    const valueTwo = comboboxTwo.value;
&#10;    comboboxOne.value = valueTwo;
    comboboxTwo.value = valueOne;
  });
}</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Dynamic menu

<p>The combobox supports dynamically generated menu options. Use them when you fetch the menu options from an external API based on user input, such as a city search.</p>
<p>Use the <code>noFilter</code> and <code>persistInput</code> attributes together when implementing a dynamic menu. The <code>noFilter</code> attribute prevents the combobox from filtering the options internally (since the API handles filtering), and <code>persistInput</code> keeps the typed value visible while the user browses results.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/dynamic-menu.html) -->
<!-- The below content is automatically added from ./../apiExamples/dynamic-menu.html -->
<!-- HTML example file -->
<!-- ----------------- -->
<auro-combobox
    id="dynamicMenuExample"
    value="TAN"
    noFilter
    setCustomValidityValueMissing="Please select an option from the list."
    required>
<span slot="bib.fullscreen.headline">Dynamic combobox header</span>
<span slot="label">First</span>
<span slot="ariaLabel.input.clear">Clear selection</span>
<span slot="ariaLabel.bib.close">Close combobox</span>
<!--
      The auro-combobox element requires an empty auro-menu element
      due to the requirements of auro-dropdown and auro-input
    -->
<auro-menu id="initMenu"></auro-menu>
</auro-combobox>
<br>
<auro-combobox
    id="dynamicMenuExampleTwo"
    value="GER"
    noFilter
    setCustomValidityValueMissing="Please select an option from the list."
    required>
<span slot="bib.fullscreen.headline">Dynamic combobox header</span>
<span slot="label">Second</span>
<span slot="ariaLabel.input.clear">Clear selection</span>
<span slot="ariaLabel.bib.close">Close combobox</span>
<!--
      The auro-combobox element requires an empty auro-menu element
      due to the requirements of auro-dropdown and auro-input
    -->
<auro-menu id="initMenuTwo"></auro-menu>
</auro-combobox>
<br>
<auro-button id="dynamicMenuSwapButton">
    Swap values
</auro-button>
<auro-button id="dynamicMenuPersistButton">
    Toggle persist input
</auro-button>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/dynamic-menu.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/dynamic-menu.html -->

<pre class="language-html"><code class="language-html">&lt;!-- HTML example file --&gt;
&lt;!-- ----------------- --&gt;
&lt;auro-combobox
  id="dynamicMenuExample"
  value="TAN"
  noFilter
  setCustomValidityValueMissing="Please select an option from the list."
  required&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Dynamic combobox header&lt;/span&gt;
  &lt;span slot="label"&gt;First&lt;/span&gt;
  &lt;span slot="ariaLabel.input.clear"&gt;Clear selection&lt;/span&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close combobox&lt;/span&gt;
  &lt;!--
    The auro-combobox element requires an empty auro-menu element
    due to the requirements of auro-dropdown and auro-input
  --&gt;
  &lt;auro-menu id="initMenu"&gt;&lt;/auro-menu&gt;
&lt;/auro-combobox&gt;
&lt;br&gt;
&lt;auro-combobox
  id="dynamicMenuExampleTwo"
  value="GER"
  noFilter
  setCustomValidityValueMissing="Please select an option from the list."
  required&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Dynamic combobox header&lt;/span&gt;
  &lt;span slot="label"&gt;Second&lt;/span&gt;
  &lt;span slot="ariaLabel.input.clear"&gt;Clear selection&lt;/span&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close combobox&lt;/span&gt;
  &lt;!--
    The auro-combobox element requires an empty auro-menu element
    due to the requirements of auro-dropdown and auro-input
  --&gt;
  &lt;auro-menu id="initMenuTwo"&gt;&lt;/auro-menu&gt;
&lt;/auro-combobox&gt;
&lt;br&gt;
&lt;auro-button id="dynamicMenuSwapButton"&gt;
  Swap values
&lt;/auro-button&gt;
&#10;&lt;auro-button id="dynamicMenuPersistButton"&gt;
  Toggle persist input
&lt;/auro-button&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Non-unique option values

<p>Two or more <code>auro-menuoption</code> elements may share the same <code>value</code>. This is common when the <code>value</code> represents a coarser grouping than the option label, such as several airports that all serve the same city. When the user filters the list and selects one of several options that share a <code>value</code>, the combobox resolves to the exact option chosen, so the correct label is displayed even though the underlying <code>value</code> is duplicated.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/duplicate-values.html) -->
<!-- The below content is automatically added from ./../apiExamples/duplicate-values.html -->
<auro-combobox>
<span slot="ariaLabel.bib.close">Close combobox</span>
<span slot="ariaLabel.input.clear">Clear departure airport</span>
<span slot="bib.fullscreen.headline">Choose an airport</span>
<span slot="label">Departure airport</span>
<auro-menu>
<auro-menuoption value="seattle" suggest="seattle sea seatac tacoma">Seattle&ndash;Tacoma International (SEA)</auro-menuoption>
<auro-menuoption value="seattle" suggest="seattle pae paine field everett">Seattle Paine Field (PAE)</auro-menuoption>
<auro-menuoption value="portland" suggest="portland pdx oregon">Portland International (PDX)</auro-menuoption>
<auro-menuoption value="spokane" suggest="spokane geg washington">Spokane International (GEG)</auro-menuoption>
<auro-menuoption static nomatch>No matching airport</auro-menuoption>
</auro-menu>
</auro-combobox>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/duplicate-values.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/duplicate-values.html -->

<pre class="language-html"><code class="language-html">&lt;auro-combobox&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close combobox&lt;/span&gt;
  &lt;span slot="ariaLabel.input.clear"&gt;Clear departure airport&lt;/span&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Choose an airport&lt;/span&gt;
  &lt;span slot="label"&gt;Departure airport&lt;/span&gt;
  &lt;auro-menu&gt;
    &lt;auro-menuoption value="seattle" suggest="seattle sea seatac tacoma"&gt;Seattle&amp;ndash;Tacoma International (SEA)&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="seattle" suggest="seattle pae paine field everett"&gt;Seattle Paine Field (PAE)&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="portland" suggest="portland pdx oregon"&gt;Portland International (PDX)&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="spokane" suggest="spokane geg washington"&gt;Spokane International (GEG)&lt;/auro-menuoption&gt;
    &lt;auro-menuoption static nomatch&gt;No matching airport&lt;/auro-menuoption&gt;
  &lt;/auro-menu&gt;
&lt;/auro-combobox&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## Restyle with CSS custom properties

Restyle the component by changing the values of the following tokens.

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../../dropdown/src/styles/tokens.scss) -->
<!-- The below code snippet is automatically added from ./../../dropdown/src/styles/tokens.scss -->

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
