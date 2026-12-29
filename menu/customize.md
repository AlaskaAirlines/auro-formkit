<auro-header level="1" id="overview">Menu: Customize</auro-header>
<div class="contentWrapper">
<nav>
<auro-nav anchorNavContent=".scrollWrapper">
<span slot="mobileToggleCollapsed">View more</span>
<span slot="mobileToggleExpanded">View less</span>
<auro-anchorlink fluid href="#appearance">Appearance</auro-anchorlink>
<auro-anchorlink fluid href="#cssTokens" class="level2 body-xs">Tokens</auro-anchorlink>
<auro-anchorlink fluid href="#restrictedWidth" class="level2 body-xs">Restricted width</auro-anchorlink>
<auro-anchorlink fluid href="#scroll" class="level2 body-xs">Scroll</auro-anchorlink>
<auro-anchorlink fluid href="#nocheckmark" class="level2 body-xs">No checkmark</auro-anchorlink>
<auro-anchorlink fluid href="#dividers" class="level2 body-xs">Dividers</auro-anchorlink>
<auro-anchorlink fluid href="#nestedMenu" class="level2 body-xs">Nested menu</auro-anchorlink>
<auro-anchorlink fluid href="#customBehavior">Behavior</auro-anchorlink>
<auro-anchorlink fluid href="#static" class="level2 body-xs">Static options</auro-anchorlink>
<auro-anchorlink fluid href="#matchWord" class="level2 body-xs">Match word</auro-anchorlink>
<auro-anchorlink fluid href="#persistent" class="level2 body-xs">Persistent option</auro-anchorlink>
<auro-anchorlink fluid href="#nomatch" class="level2 body-xs">No match placeholder</auro-anchorlink>
<auro-anchorlink fluid href="#disabled" class="level2 body-xs">Disabled options</auro-anchorlink>
<auro-anchorlink fluid href="#disabledMenu" class="level2 body-xs">Disabled menu</auro-anchorlink>
<auro-anchorlink fluid href="#loading" class="level2 body-xs">Loading</auro-anchorlink>
<auro-anchorlink fluid href="#hidden" class="level2 body-xs">Hidden options</auro-anchorlink>
<auro-anchorlink fluid href="#multiselect" class="level2 body-xs">Multi-select</auro-anchorlink>
<auro-anchorlink fluid href="#presetValue" class="level2 body-xs">Preset value</auro-anchorlink>
<auro-anchorlink fluid href="#presetValueMultiselect" class="level2 body-xs">Preset value (multi-select)</auro-anchorlink>
<auro-anchorlink fluid href="#nonUniqueValues" class="level2 body-xs">Non-unique option values</auro-anchorlink>
</auro-nav>
</nav>
<div class="mainContent">
<div class="scrollWrapper">
<section>
<auro-header level="2" id="appearance">Appearance</auro-header>
<auro-header level="3" id="cssTokens">Tokens</auro-header>
<p>Restyle the component by overriding the following CSS custom properties (design tokens).</p>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../src/styles/default/tokens.scss) -->
<!-- The below code snippet is automatically added from ./../src/styles/default/tokens.scss -->
<pre class="language-scss"><code class="language-scss">@use "@aurodesignsystem/design-tokens/dist/themes/alaska/SCSSVariables--alaska" as v;
&#10;:host {
  --ds-auro-menu-divider-color: var(--ds-basic-color-border-divider, #{v.$ds-basic-color-border-divider});
  --ds-auro-menu-loader-color: var(--ds-basic-color-brand-primary, #{v.$ds-basic-color-brand-primary});
  --ds-auro-menu-loader-text-color: var(--ds-basic-color-texticon-default, #{v.$ds-basic-color-texticon-default});
  --ds-auro-menuoption-container-color: transparent;
  --ds-auro-menuoption-container-border-color: var(--ds-auro-menuoption-container-color);
  --ds-auro-menuoption-icon-color: transparent;
  --ds-auro-menuoption-text-color: var(--ds-basic-color-texticon-default, #{v.$ds-basic-color-texticon-default});
}</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/custom-tokens.html) -->
<!-- The below content is automatically added from ./../apiExamples/custom-tokens.html -->
<style>
          #customTokensMenu {
            --ds-auro-menu-divider-color: #c9a4db;
            --ds-auro-menuoption-container-color: #f3eaf8;
            --ds-auro-menuoption-container-border-color: #7b2d8e;
            --ds-auro-menuoption-icon-color: #5b1a6e;
            --ds-auro-menuoption-text-color: #5b1a6e;
          }
</style>
<auro-menu id="customTokensMenu" value="price">
<auro-menuoption value="stops">Stops</auro-menuoption>
<auro-menuoption value="price">Price</auro-menuoption>
<auro-menuoption value="duration">Duration</auro-menuoption>
<hr>
<auro-menuoption value="departure">Departure</auro-menuoption>
<auro-menuoption value="arrival">Arrival</auro-menuoption>
</auro-menu>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/custom-tokens.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/custom-tokens.html -->
<pre class="language-html"><code class="language-html">&lt;style&gt;
  #customTokensMenu {
    --ds-auro-menu-divider-color: #c9a4db;
    --ds-auro-menuoption-container-color: #f3eaf8;
    --ds-auro-menuoption-container-border-color: #7b2d8e;
    --ds-auro-menuoption-icon-color: #5b1a6e;
    --ds-auro-menuoption-text-color: #5b1a6e;
  }
&lt;/style&gt;
&#10;&lt;auro-menu id="customTokensMenu" value="price"&gt;
  &lt;auro-menuoption value="stops"&gt;Stops&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="price"&gt;Price&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="duration"&gt;Duration&lt;/auro-menuoption&gt;
  &lt;hr&gt;
  &lt;auro-menuoption value="departure"&gt;Departure&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="arrival"&gt;Arrival&lt;/auro-menuoption&gt;
&lt;/auro-menu&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>
<auro-header level="3" id="restrictedWidth">Restricted width</auro-header>
<p>Use inline styles or a wrapping container to restrict the width of the menu. Long option text doesn't wrap: it's cut off with an ellipsis.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/restricted-width.html) -->
<!-- The below content is automatically added from ./../apiExamples/restricted-width.html -->
<auro-menu style="width: 300px">
<auro-menuoption value="new tab">New tab</auro-menuoption>
<auro-menuoption value="new window">New window</auro-menuoption>
<auro-menuoption value="open file">Open file</auro-menuoption>
<auro-menuoption value="open location">Open location</auro-menuoption>
<hr>
<auro-menuoption value="close window">Close window</auro-menuoption>
<auro-menuoption value="close tab">Close tab</auro-menuoption>
<hr>
<auro-menuoption value="share">Share</auro-menuoption>
<hr>
<auro-menuoption value="print">Print</auro-menuoption>
</auro-menu>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/restricted-width.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/restricted-width.html -->
<pre class="language-html"><code class="language-html">&lt;auro-menu style="width: 300px"&gt;
  &lt;auro-menuoption value="new tab"&gt;New tab&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="new window"&gt;New window&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="open file"&gt;Open file&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="open location"&gt;Open location&lt;/auro-menuoption&gt;
  &lt;hr&gt;
  &lt;auro-menuoption value="close window"&gt;Close window&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="close tab"&gt;Close tab&lt;/auro-menuoption&gt;
  &lt;hr&gt;
  &lt;auro-menuoption value="share"&gt;Share&lt;/auro-menuoption&gt;
  &lt;hr&gt;
  &lt;auro-menuoption value="print"&gt;Print&lt;/auro-menuoption&gt;
&lt;/auro-menu&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>
<auro-header level="3" id="scroll">Scroll</auro-header>
<p>Use <code>max-height</code> to constrain the menu height. When options overflow the container, the menu becomes scrollable.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/scroll.html) -->
<!-- The below content is automatically added from ./../apiExamples/scroll.html -->
<auro-menu id="scroll-alpha" style="max-height: 200px">
<auro-menuoption value="stops">Stops</auro-menuoption>
<auro-menuoption value="price">Price</auro-menuoption>
<auro-menuoption value="duration">Duration</auro-menuoption>
<hr>
<auro-menu id="scroll-beta">
<auro-menuoption value="apples">Apples</auro-menuoption>
<auro-menuoption value="oranges">Oranges</auro-menuoption>
<auro-menuoption value="pears">Pears</auro-menuoption>
<auro-menuoption value="grapes">Grapes</auro-menuoption>
<auro-menuoption value="kiwi">Kiwi</auro-menuoption>
<hr>
<auro-menu id="scroll-charlie">
<auro-menuoption value="person">Person</auro-menuoption>
<auro-menuoption value="woman">Woman</auro-menuoption>
<auro-menuoption value="man">Man</auro-menuoption>
<auro-menuoption value="camera">Camera</auro-menuoption>
<auro-menuoption value="tv">TV</auro-menuoption>
</auro-menu>
</auro-menu>
<hr>
<auro-menuoption value="departure">Departure</auro-menuoption>
<auro-menuoption value="arrival">Arrival</auro-menuoption>
<hr>
<auro-menu id="scroll-delta">
<auro-menuoption value="cars">Cars</auro-menuoption>
<auro-menuoption value="trucks">Trucks</auro-menuoption>
<auro-menuoption value="boats">Boats</auro-menuoption>
<auro-menuoption value="planes">Planes</auro-menuoption>
<auro-menuoption value="motorcycles">Motorcycles</auro-menuoption>
</auro-menu>
</auro-menu>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/scroll.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/scroll.html -->
<pre class="language-html"><code class="language-html">&lt;auro-menu id="scroll-alpha" style="max-height: 200px"&gt;
  &lt;auro-menuoption value="stops"&gt;Stops&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="price"&gt;Price&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="duration"&gt;Duration&lt;/auro-menuoption&gt;
  &lt;hr&gt;
  &lt;auro-menu id="scroll-beta"&gt;
    &lt;auro-menuoption value="apples"&gt;Apples&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="oranges"&gt;Oranges&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="pears"&gt;Pears&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="grapes"&gt;Grapes&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="kiwi"&gt;Kiwi&lt;/auro-menuoption&gt;
    &lt;hr&gt;
    &lt;auro-menu id="scroll-charlie"&gt;
      &lt;auro-menuoption value="person"&gt;Person&lt;/auro-menuoption&gt;
      &lt;auro-menuoption value="woman"&gt;Woman&lt;/auro-menuoption&gt;
      &lt;auro-menuoption value="man"&gt;Man&lt;/auro-menuoption&gt;
      &lt;auro-menuoption value="camera"&gt;Camera&lt;/auro-menuoption&gt;
      &lt;auro-menuoption value="tv"&gt;TV&lt;/auro-menuoption&gt;
    &lt;/auro-menu&gt;
  &lt;/auro-menu&gt;
  &lt;hr&gt;
  &lt;auro-menuoption value="departure"&gt;Departure&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="arrival"&gt;Arrival&lt;/auro-menuoption&gt;
  &lt;hr&gt;
  &lt;auro-menu id="scroll-delta"&gt;
    &lt;auro-menuoption value="cars"&gt;Cars&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="trucks"&gt;Trucks&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="boats"&gt;Boats&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="planes"&gt;Planes&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="motorcycles"&gt;Motorcycles&lt;/auro-menuoption&gt;
  &lt;/auro-menu&gt;
&lt;/auro-menu&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>
<auro-header level="3" id="nocheckmark">No checkmark</auro-header>
<p>Use the <code>nocheckmark</code> attribute to hide the selection checkmark icon on menu options.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/nocheckmark.html) -->
<!-- The below content is automatically added from ./../apiExamples/nocheckmark.html -->
<auro-menu nocheckmark>
<auro-menuoption value="stops">Stops</auro-menuoption>
<auro-menuoption value="price">Price</auro-menuoption>
<auro-menuoption value="duration">Duration</auro-menuoption>
<hr>
<auro-menu>
<auro-menuoption value="apples">Apples</auro-menuoption>
<auro-menuoption value="oranges">Oranges</auro-menuoption>
<auro-menuoption value="pears">Pears</auro-menuoption>
<auro-menuoption value="grapes">Grapes</auro-menuoption>
<auro-menuoption value="kiwi">Kiwi</auro-menuoption>
<hr>
<auro-menu>
<auro-menuoption value="person">Person</auro-menuoption>
<auro-menuoption value="woman">Woman</auro-menuoption>
<auro-menuoption value="man">Man</auro-menuoption>
<auro-menuoption value="camera">Camera</auro-menuoption>
<auro-menuoption value="tv">TV</auro-menuoption>
</auro-menu>
</auro-menu>
<hr>
<auro-menuoption value="departure">Departure</auro-menuoption>
<auro-menuoption value="arrival">Arrival</auro-menuoption>
<hr>
<auro-menu>
<auro-menuoption value="cars">Cars</auro-menuoption>
<auro-menuoption value="trucks">Trucks</auro-menuoption>
<auro-menuoption value="boats">Boats</auro-menuoption>
<auro-menuoption value="planes">Planes</auro-menuoption>
<auro-menuoption value="motorcycles">Motorcycles</auro-menuoption>
</auro-menu>
</auro-menu>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/nocheckmark.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/nocheckmark.html -->
<pre class="language-html"><code class="language-html">&lt;auro-menu nocheckmark&gt;
  &lt;auro-menuoption value="stops"&gt;Stops&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="price"&gt;Price&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="duration"&gt;Duration&lt;/auro-menuoption&gt;
  &lt;hr&gt;
  &lt;auro-menu&gt;
    &lt;auro-menuoption value="apples"&gt;Apples&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="oranges"&gt;Oranges&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="pears"&gt;Pears&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="grapes"&gt;Grapes&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="kiwi"&gt;Kiwi&lt;/auro-menuoption&gt;
    &lt;hr&gt;
    &lt;auro-menu&gt;
      &lt;auro-menuoption value="person"&gt;Person&lt;/auro-menuoption&gt;
      &lt;auro-menuoption value="woman"&gt;Woman&lt;/auro-menuoption&gt;
      &lt;auro-menuoption value="man"&gt;Man&lt;/auro-menuoption&gt;
      &lt;auro-menuoption value="camera"&gt;Camera&lt;/auro-menuoption&gt;
      &lt;auro-menuoption value="tv"&gt;TV&lt;/auro-menuoption&gt;
    &lt;/auro-menu&gt;
  &lt;/auro-menu&gt;
  &lt;hr&gt;
  &lt;auro-menuoption value="departure"&gt;Departure&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="arrival"&gt;Arrival&lt;/auro-menuoption&gt;
  &lt;hr&gt;
  &lt;auro-menu&gt;
    &lt;auro-menuoption value="cars"&gt;Cars&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="trucks"&gt;Trucks&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="boats"&gt;Boats&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="planes"&gt;Planes&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="motorcycles"&gt;Motorcycles&lt;/auro-menuoption&gt;
  &lt;/auro-menu&gt;
&lt;/auro-menu&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>
<auro-header level="3" id="dividers">Dividers</auro-header>
<p>Insert standard <code>&lt;hr&gt;</code> elements between <code>auro-menuoption</code> elements to create visual group separators. Dividers can't be selected, and keyboard navigation skips them.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/hr.html) -->
<!-- The below content is automatically added from ./../apiExamples/hr.html -->
<auro-menu>
<auro-menuoption value="new tab">New tab</auro-menuoption>
<auro-menuoption value="new window">New window</auro-menuoption>
<auro-menuoption value="open file">Open file</auro-menuoption>
<auro-menuoption value="open location">Open location</auro-menuoption>
<hr>
<auro-menuoption value="close window">Close window</auro-menuoption>
<auro-menuoption value="close tab">Close tab</auro-menuoption>
<auro-menuoption value="save page as...">Save page as...</auro-menuoption>
<hr>
<auro-menuoption value="share">Share</auro-menuoption>
<hr>
<auro-menuoption value="print">Print</auro-menuoption>
</auro-menu>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/hr.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/hr.html -->
<pre class="language-html"><code class="language-html">&lt;auro-menu&gt;
  &lt;auro-menuoption value="new tab"&gt;New tab&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="new window"&gt;New window&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="open file"&gt;Open file&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="open location"&gt;Open location&lt;/auro-menuoption&gt;
  &lt;hr&gt;
  &lt;auro-menuoption value="close window"&gt;Close window&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="close tab"&gt;Close tab&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="save page as..."&gt;Save page as...&lt;/auro-menuoption&gt;
  &lt;hr&gt;
  &lt;auro-menuoption value="share"&gt;Share&lt;/auro-menuoption&gt;
  &lt;hr&gt;
  &lt;auro-menuoption value="print"&gt;Print&lt;/auro-menuoption&gt;
&lt;/auro-menu&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>
<auro-header level="3" id="nestedMenu">Nested menu</auro-header>
<p>Nest additional <code>auro-menu</code> elements inside the default slot to create indented groups of options. The outermost menu owns the selection for every option, including options in nested menus.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/nested-menu.html) -->
<!-- The below content is automatically added from ./../apiExamples/nested-menu.html -->
<auro-menu id="nested-alpha">
<auro-menuoption value="stops">Stops</auro-menuoption>
<auro-menuoption value="price">Price</auro-menuoption>
<auro-menuoption value="duration">Duration</auro-menuoption>
<hr>
<auro-menu id="nested-beta">
<auro-menuoption value="apples">Apples</auro-menuoption>
<auro-menuoption value="oranges">Oranges</auro-menuoption>
<auro-menuoption value="pears">Pears</auro-menuoption>
<auro-menuoption value="grapes">Grapes</auro-menuoption>
<auro-menuoption value="kiwi">Kiwi</auro-menuoption>
<hr>
<auro-menu id="nested-charlie">
<auro-menuoption value="person">Person</auro-menuoption>
<auro-menuoption value="woman">Woman</auro-menuoption>
<auro-menuoption value="man">Man</auro-menuoption>
<auro-menuoption value="camera">Camera</auro-menuoption>
<auro-menuoption value="tv">TV</auro-menuoption>
</auro-menu>
</auro-menu>
<hr>
<auro-menuoption value="departure">Departure</auro-menuoption>
<auro-menuoption value="arrival">Arrival</auro-menuoption>
<hr>
<auro-menu id="nested-delta">
<auro-menuoption value="cars">Cars</auro-menuoption>
<auro-menuoption value="trucks">Trucks</auro-menuoption>
<auro-menuoption value="boats">Boats</auro-menuoption>
<auro-menuoption value="planes">Planes</auro-menuoption>
<auro-menuoption value="motorcycles">Motorcycles</auro-menuoption>
</auro-menu>
</auro-menu>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/nested-menu.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/nested-menu.html -->
<pre class="language-html"><code class="language-html">&lt;auro-menu id="nested-alpha"&gt;
  &lt;auro-menuoption value="stops"&gt;Stops&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="price"&gt;Price&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="duration"&gt;Duration&lt;/auro-menuoption&gt;
  &lt;hr&gt;
  &lt;auro-menu id="nested-beta"&gt;
    &lt;auro-menuoption value="apples"&gt;Apples&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="oranges"&gt;Oranges&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="pears"&gt;Pears&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="grapes"&gt;Grapes&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="kiwi"&gt;Kiwi&lt;/auro-menuoption&gt;
    &lt;hr&gt;
    &lt;auro-menu id="nested-charlie"&gt;
      &lt;auro-menuoption value="person"&gt;Person&lt;/auro-menuoption&gt;
      &lt;auro-menuoption value="woman"&gt;Woman&lt;/auro-menuoption&gt;
      &lt;auro-menuoption value="man"&gt;Man&lt;/auro-menuoption&gt;
      &lt;auro-menuoption value="camera"&gt;Camera&lt;/auro-menuoption&gt;
      &lt;auro-menuoption value="tv"&gt;TV&lt;/auro-menuoption&gt;
    &lt;/auro-menu&gt;
  &lt;/auro-menu&gt;
  &lt;hr&gt;
  &lt;auro-menuoption value="departure"&gt;Departure&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="arrival"&gt;Arrival&lt;/auro-menuoption&gt;
  &lt;hr&gt;
  &lt;auro-menu id="nested-delta"&gt;
    &lt;auro-menuoption value="cars"&gt;Cars&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="trucks"&gt;Trucks&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="boats"&gt;Boats&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="planes"&gt;Planes&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="motorcycles"&gt;Motorcycles&lt;/auro-menuoption&gt;
  &lt;/auro-menu&gt;
&lt;/auro-menu&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>
</section>
<section>
<auro-header level="2" id="customBehavior">Behavior</auro-header>
<auro-header level="3" id="static">Static options</auro-header>
<p>Add the <code>static</code> attribute to an <code>auro-menuoption</code> to make it non-interactive: the option renders, but keyboard navigation skips it and it can't be selected. Use it for section headings or informational rows inside a menu.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/static.html) -->
<!-- The below content is automatically added from ./../apiExamples/static.html -->
<auro-menu>
<auro-menuoption static>Popular destinations</auro-menuoption>
<auro-menuoption value="sea">Seattle (SEA)</auro-menuoption>
<auro-menuoption value="pdx">Portland (PDX)</auro-menuoption>
<auro-menuoption value="sfo">San Francisco (SFO)</auro-menuoption>
<auro-menuoption static>International</auro-menuoption>
<auro-menuoption value="lhr">London (LHR)</auro-menuoption>
<auro-menuoption value="nrt">Tokyo (NRT)</auro-menuoption>
</auro-menu>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/static.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/static.html -->
<pre class="language-html"><code class="language-html">&lt;auro-menu&gt;
  &lt;auro-menuoption static&gt;Popular destinations&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="sea"&gt;Seattle (SEA)&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="pdx"&gt;Portland (PDX)&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="sfo"&gt;San Francisco (SFO)&lt;/auro-menuoption&gt;
  &lt;auro-menuoption static&gt;International&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="lhr"&gt;London (LHR)&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="nrt"&gt;Tokyo (NRT)&lt;/auro-menuoption&gt;
&lt;/auro-menu&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>
<auro-header level="3" id="matchWord">Match word</auro-header>
<p>Set the <code>matchWord</code> property to a string, and any option whose text contains it, ignoring case, shows the matching part in bold. Set it from an input's <code>keyup</code> handler to highlight matches as someone types. <code>&lt;auro-combobox&gt;</code> sets it for you.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/match-word.html) -->
<!-- The below content is automatically added from ./../apiExamples/match-word.html -->
<auro-input id="matchWordInput" required>
<span slot="label">Enter a value to match in the menu</span>
</auro-input>
<br />
<auro-menu id="matchWordMenu">
<auro-menuoption value="stops">Stops</auro-menuoption>
<auro-menuoption value="price">Price</auro-menuoption>
<auro-menuoption value="duration">Duration</auro-menuoption>
<auro-menuoption value="departure">Departure</auro-menuoption>
<auro-menu>
<auro-menuoption value="apples">Apples</auro-menuoption>
<auro-menuoption value="oranges">Oranges</auro-menuoption>
<auro-menuoption value="peaches">Peaches</auro-menuoption>
</auro-menu>
<auro-menuoption value="arrival">Arrival</auro-menuoption>
</auro-menu>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/match-word.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/match-word.html -->
<pre class="language-html"><code class="language-html">&lt;auro-input id="matchWordInput" required&gt;
  &lt;span slot="label"&gt;Enter a value to match in the menu&lt;/span&gt;
&lt;/auro-input&gt;
&lt;br /&gt;
&lt;auro-menu id="matchWordMenu"&gt;
  &lt;auro-menuoption value="stops"&gt;Stops&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="price"&gt;Price&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="duration"&gt;Duration&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="departure"&gt;Departure&lt;/auro-menuoption&gt;
  &lt;auro-menu&gt;
    &lt;auro-menuoption value="apples"&gt;Apples&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="oranges"&gt;Oranges&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="peaches"&gt;Peaches&lt;/auro-menuoption&gt;
  &lt;/auro-menu&gt;
  &lt;auro-menuoption value="arrival"&gt;Arrival&lt;/auro-menuoption&gt;
&lt;/auro-menu&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>
<auro-header level="3" id="persistent">Persistent option</auro-header>
<p>Add the <code>persistent</code> attribute to an <code>auro-menuoption</code> to opt it out of <code>matchWord</code> highlighting. The option remains fully interactive, but its label is never rewritten. Use it for utility rows, such as "Add new…", that should render the same whatever the filter string is.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/persistent.html) -->
<!-- The below content is automatically added from ./../apiExamples/persistent.html -->
<auro-input id="persistentExampleInput">
<span slot="label">Type to highlight matches</span>
</auro-input>
<br />
<auro-menu id="persistentExampleMenu">
<auro-menuoption value="stops">Stops</auro-menuoption>
<auro-menuoption value="price">Price</auro-menuoption>
<auro-menuoption value="duration">Duration</auro-menuoption>
<auro-menuoption value="departure">Departure</auro-menuoption>
<auro-menuoption value="arrival">Arrival</auro-menuoption>
<auro-menuoption value="add" persistent>+ Add a new sort option</auro-menuoption>
</auro-menu>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/persistent.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/persistent.html -->
<pre class="language-html"><code class="language-html">&lt;auro-input id="persistentExampleInput"&gt;
  &lt;span slot="label"&gt;Type to highlight matches&lt;/span&gt;
&lt;/auro-input&gt;
&lt;br /&gt;
&lt;auro-menu id="persistentExampleMenu"&gt;
  &lt;auro-menuoption value="stops"&gt;Stops&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="price"&gt;Price&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="duration"&gt;Duration&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="departure"&gt;Departure&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="arrival"&gt;Arrival&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="add" persistent&gt;+ Add a new sort option&lt;/auro-menuoption&gt;
&lt;/auro-menu&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>
<auro-header level="3" id="nomatch">No match placeholder</auro-header>
<p>Add the <code>nomatch</code> attribute to an option to mark it as the "no matching results" row. <code>&lt;auro-combobox&gt;</code> shows it only when nothing matches what someone typed, and hides it otherwise. On its own, <code>auro-menu</code> shows it like any other option.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/nomatch.html) -->
<!-- The below content is automatically added from ./../apiExamples/nomatch.html -->
<auro-menu>
<auro-menuoption value="stops">Stops</auro-menuoption>
<auro-menuoption value="price">Price</auro-menuoption>
<auro-menuoption value="duration">Duration</auro-menuoption>
<auro-menuoption nomatch>No matching results</auro-menuoption>
</auro-menu>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/nomatch.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/nomatch.html -->
<pre class="language-html"><code class="language-html">&lt;auro-menu&gt;
  &lt;auro-menuoption value="stops"&gt;Stops&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="price"&gt;Price&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="duration"&gt;Duration&lt;/auro-menuoption&gt;
  &lt;auro-menuoption nomatch&gt;No matching results&lt;/auro-menuoption&gt;
&lt;/auro-menu&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>
<auro-header level="3" id="disabled">Disabled options</auro-header>
<p>Use the <code>disabled</code> attribute on <code>auro-menuoption</code> to prevent interaction with specific options.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/disabled.html) -->
<!-- The below content is automatically added from ./../apiExamples/disabled.html -->
<auro-menu>
<auro-menuoption value="new tab">New tab</auro-menuoption>
<auro-menuoption value="new window">New window</auro-menuoption>
<auro-menuoption value="open file">Open file</auro-menuoption>
<auro-menuoption value="open location">Open location</auro-menuoption>
<hr>
<auro-menuoption value="close window">Close window</auro-menuoption>
<auro-menuoption value="close tab" disabled>Close tab</auro-menuoption>
<auro-menuoption value="save page as...">Save page as...</auro-menuoption>
<hr>
<auro-menuoption value="share" disabled>Share</auro-menuoption>
<hr>
<auro-menuoption value="print">Print</auro-menuoption>
</auro-menu>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/disabled.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/disabled.html -->
<pre class="language-html"><code class="language-html">&lt;auro-menu&gt;
  &lt;auro-menuoption value="new tab"&gt;New tab&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="new window"&gt;New window&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="open file"&gt;Open file&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="open location"&gt;Open location&lt;/auro-menuoption&gt;
  &lt;hr&gt;
  &lt;auro-menuoption value="close window"&gt;Close window&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="close tab" disabled&gt;Close tab&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="save page as..."&gt;Save page as...&lt;/auro-menuoption&gt;
  &lt;hr&gt;
  &lt;auro-menuoption value="share" disabled&gt;Share&lt;/auro-menuoption&gt;
  &lt;hr&gt;
  &lt;auro-menuoption value="print"&gt;Print&lt;/auro-menuoption&gt;
&lt;/auro-menu&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>
<auro-header level="3" id="disabledMenu">Disabled menu</auro-header>
<p>Use the <code>disabled</code> attribute on <code>auro-menu</code> to disable the entire menu and all of its options.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/disabled-menu.html) -->
<!-- The below content is automatically added from ./../apiExamples/disabled-menu.html -->
<auro-menu disabled>
<auro-menuoption value="new tab">New tab</auro-menuoption>
<auro-menuoption value="new window">New window</auro-menuoption>
<auro-menuoption value="open file">Open file</auro-menuoption>
<auro-menuoption value="open location">Open location</auro-menuoption>
<hr>
<auro-menuoption value="close window">Close window</auro-menuoption>
<auro-menuoption value="close tab">Close tab</auro-menuoption>
<auro-menuoption value="save page as...">Save page as...</auro-menuoption>
<hr>
<auro-menuoption value="share">Share</auro-menuoption>
<hr>
<auro-menuoption value="print">Print</auro-menuoption>
</auro-menu>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/disabled-menu.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/disabled-menu.html -->
<pre class="language-html"><code class="language-html">&lt;auro-menu disabled&gt;
  &lt;auro-menuoption value="new tab"&gt;New tab&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="new window"&gt;New window&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="open file"&gt;Open file&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="open location"&gt;Open location&lt;/auro-menuoption&gt;
  &lt;hr&gt;
  &lt;auro-menuoption value="close window"&gt;Close window&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="close tab"&gt;Close tab&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="save page as..."&gt;Save page as...&lt;/auro-menuoption&gt;
  &lt;hr&gt;
  &lt;auro-menuoption value="share"&gt;Share&lt;/auro-menuoption&gt;
  &lt;hr&gt;
  &lt;auro-menuoption value="print"&gt;Print&lt;/auro-menuoption&gt;
&lt;/auro-menu&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>
<auro-header level="3" id="loading">Loading</auro-header>
<p>Use the <code>loading</code> attribute on <code>auro-menu</code> to indicate that options are being fetched asynchronously. Optional <code>loadingIcon</code> and <code>loadingText</code> slots let you customize the placeholder: a spinner, a message, both, or neither.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/loading.html) -->
<!-- The below content is automatically added from ./../apiExamples/loading.html -->
<auro-button id="loadingExampleToggleButton">Toggle loading</auro-button>
<table id="loadingExampleTable">
<thead>
<tr>
<td width="25%">Spinner and text</td>
<td width="25%">Text only</td>
<td width="25%">Spinner only</td>
<td width="25%">None</td>
</tr>
</thead>
<tr>
<td>
<auro-menu>
<auro-loader slot="loadingIcon" orbit xs></auro-loader><span slot="loadingText">Loading...</span>
<auro-menuoption value="stops">Stops</auro-menuoption>
<auro-menuoption value="price">Price</auro-menuoption>
<auro-menuoption value="duration">Duration</auro-menuoption>
<auro-menuoption value="departure">Departure</auro-menuoption>
<auro-menuoption value="arrival">Arrival</auro-menuoption>
</auro-menu>
</td>
<td>
<auro-menu>
<span slot="loadingText">Loading...</span>
<auro-menuoption value="stops">Stops</auro-menuoption>
<auro-menuoption value="price">Price</auro-menuoption>
<auro-menuoption value="duration">Duration</auro-menuoption>
<auro-menuoption value="departure">Departure</auro-menuoption>
<auro-menuoption value="arrival">Arrival</auro-menuoption>
</auro-menu>
</td>
<td>
<auro-menu>
<auro-loader slot="loadingIcon" orbit xs></auro-loader>
<auro-menuoption value="stops">Stops</auro-menuoption>
<auro-menuoption value="price">Price</auro-menuoption>
<auro-menuoption value="duration">Duration</auro-menuoption>
<auro-menuoption value="departure">Departure</auro-menuoption>
<auro-menuoption value="arrival">Arrival</auro-menuoption>
</auro-menu>
</td>
<td>
<auro-menu>
<auro-menuoption value="stops">Stops</auro-menuoption>
<auro-menuoption value="price">Price</auro-menuoption>
<auro-menuoption value="duration">Duration</auro-menuoption>
<auro-menuoption value="departure">Departure</auro-menuoption>
<auro-menuoption value="arrival">Arrival</auro-menuoption>
</auro-menu>
</td>
</tr>
</table>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/loading.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/loading.html -->
<pre class="language-html"><code class="language-html">&lt;auro-button id="loadingExampleToggleButton"&gt;Toggle loading&lt;/auro-button&gt;
&lt;table id="loadingExampleTable"&gt;
  &lt;thead&gt;
    &lt;tr&gt;
      &lt;td width="25%"&gt;Spinner and text&lt;/td&gt;
      &lt;td width="25%"&gt;Text only&lt;/td&gt;
      &lt;td width="25%"&gt;Spinner only&lt;/td&gt;
      &lt;td width="25%"&gt;None&lt;/td&gt;
    &lt;/tr&gt;
  &lt;/thead&gt;
  &lt;tr&gt;
    &lt;td&gt;
      &lt;auro-menu&gt;
        &lt;auro-loader slot="loadingIcon" orbit xs&gt;&lt;/auro-loader&gt;&lt;span slot="loadingText"&gt;Loading...&lt;/span&gt;
        &lt;auro-menuoption value="stops"&gt;Stops&lt;/auro-menuoption&gt;
        &lt;auro-menuoption value="price"&gt;Price&lt;/auro-menuoption&gt;
        &lt;auro-menuoption value="duration"&gt;Duration&lt;/auro-menuoption&gt;
        &lt;auro-menuoption value="departure"&gt;Departure&lt;/auro-menuoption&gt;
        &lt;auro-menuoption value="arrival"&gt;Arrival&lt;/auro-menuoption&gt;
      &lt;/auro-menu&gt;
    &lt;/td&gt;
    &lt;td&gt;
      &lt;auro-menu&gt;
        &lt;span slot="loadingText"&gt;Loading...&lt;/span&gt;
        &lt;auro-menuoption value="stops"&gt;Stops&lt;/auro-menuoption&gt;
        &lt;auro-menuoption value="price"&gt;Price&lt;/auro-menuoption&gt;
        &lt;auro-menuoption value="duration"&gt;Duration&lt;/auro-menuoption&gt;
        &lt;auro-menuoption value="departure"&gt;Departure&lt;/auro-menuoption&gt;
        &lt;auro-menuoption value="arrival"&gt;Arrival&lt;/auro-menuoption&gt;
      &lt;/auro-menu&gt;
    &lt;/td&gt;
    &lt;td&gt;
      &lt;auro-menu&gt;
        &lt;auro-loader slot="loadingIcon" orbit xs&gt;&lt;/auro-loader&gt;
        &lt;auro-menuoption value="stops"&gt;Stops&lt;/auro-menuoption&gt;
        &lt;auro-menuoption value="price"&gt;Price&lt;/auro-menuoption&gt;
        &lt;auro-menuoption value="duration"&gt;Duration&lt;/auro-menuoption&gt;
        &lt;auro-menuoption value="departure"&gt;Departure&lt;/auro-menuoption&gt;
        &lt;auro-menuoption value="arrival"&gt;Arrival&lt;/auro-menuoption&gt;
      &lt;/auro-menu&gt;
    &lt;/td&gt;
    &lt;td&gt;
      &lt;auro-menu&gt;
        &lt;auro-menuoption value="stops"&gt;Stops&lt;/auro-menuoption&gt;
        &lt;auro-menuoption value="price"&gt;Price&lt;/auro-menuoption&gt;
        &lt;auro-menuoption value="duration"&gt;Duration&lt;/auro-menuoption&gt;
        &lt;auro-menuoption value="departure"&gt;Departure&lt;/auro-menuoption&gt;
        &lt;auro-menuoption value="arrival"&gt;Arrival&lt;/auro-menuoption&gt;
      &lt;/auro-menu&gt;
    &lt;/td&gt;
&lt;/tr&gt;
&lt;/table&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>
<auro-header level="3" id="hidden">Hidden options</auro-header>
<p>Use the <code>hidden</code> attribute on <code>auro-menuoption</code> to hide an option from view and from screen readers while keeping it in the DOM. Keyboard navigation skips hidden options, but the menu's <code>value</code> and <code>selectByValue()</code> can still select them.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/hidden.html) -->
<!-- The below content is automatically added from ./../apiExamples/hidden.html -->
<auro-menu>
<auro-menuoption value="new tab">New tab</auro-menuoption>
<auro-menuoption value="new window">New window</auro-menuoption>
<auro-menuoption value="open file">Open file</auro-menuoption>
<auro-menuoption value="open location">Open location</auro-menuoption>
<hr>
<auro-menuoption value="close window">Close window</auro-menuoption>
<auro-menuoption value="close tab" hidden>Close tab</auro-menuoption>
<auro-menuoption value="save page as...">Save page as...</auro-menuoption>
<hr>
<auro-menuoption value="share" disabled>Share</auro-menuoption>
<hr>
<auro-menuoption value="print">Print</auro-menuoption>
</auro-menu>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/hidden.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/hidden.html -->
<pre class="language-html"><code class="language-html">&lt;auro-menu&gt;
  &lt;auro-menuoption value="new tab"&gt;New tab&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="new window"&gt;New window&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="open file"&gt;Open file&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="open location"&gt;Open location&lt;/auro-menuoption&gt;
  &lt;hr&gt;
  &lt;auro-menuoption value="close window"&gt;Close window&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="close tab" hidden&gt;Close tab&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="save page as..."&gt;Save page as...&lt;/auro-menuoption&gt;
  &lt;hr&gt;
  &lt;auro-menuoption value="share" disabled&gt;Share&lt;/auro-menuoption&gt;
  &lt;hr&gt;
  &lt;auro-menuoption value="print"&gt;Print&lt;/auro-menuoption&gt;
&lt;/auro-menu&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>
<auro-header level="3" id="multiselect">Multi-select</auro-header>
<p>Use the <code>multiselect</code> attribute on <code>auro-menu</code> to let people select more than one option. Choosing a selected option again deselects it.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/multi-select.html) -->
<!-- The below content is automatically added from ./../apiExamples/multi-select.html -->
<auro-menu multiselect>
<auro-menuoption value="stops">Stops</auro-menuoption>
<auro-menuoption value="price">Price</auro-menuoption>
<auro-menuoption value="duration">Duration</auro-menuoption>
<auro-menuoption value="departure">Departure</auro-menuoption>
<auro-menuoption value="arrival">Arrival</auro-menuoption>
</auro-menu>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/multi-select.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/multi-select.html -->
<pre class="language-html"><code class="language-html">&lt;auro-menu multiselect&gt;
  &lt;auro-menuoption value="stops"&gt;Stops&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="price"&gt;Price&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="duration"&gt;Duration&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="departure"&gt;Departure&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="arrival"&gt;Arrival&lt;/auro-menuoption&gt;
&lt;/auro-menu&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>
<auro-header level="3" id="presetValue">Preset value</auro-header>
<p>Use the <code>value</code> attribute on <code>auro-menu</code> to set the selected option when the menu renders. The value must match a selectable option; if it matches an option marked <code>disabled</code> or <code>static</code>, no option is selected and <code>auroMenu-selectValueFailure</code> fires.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/preset-value.html) -->
<!-- The below content is automatically added from ./../apiExamples/preset-value.html -->
<auro-menu value="duration">
<auro-menuoption value="stops">Stops</auro-menuoption>
<auro-menuoption value="price">Price</auro-menuoption>
<auro-menuoption value="duration">Duration</auro-menuoption>
<auro-menuoption value="departure">Departure</auro-menuoption>
<auro-menuoption value="arrival">Arrival</auro-menuoption>
</auro-menu>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/preset-value.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/preset-value.html -->
<pre class="language-html"><code class="language-html">&lt;auro-menu value="duration"&gt;
  &lt;auro-menuoption value="stops"&gt;Stops&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="price"&gt;Price&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="duration"&gt;Duration&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="departure"&gt;Departure&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="arrival"&gt;Arrival&lt;/auro-menuoption&gt;
&lt;/auro-menu&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>
<auro-header level="3" id="presetValueMultiselect">Preset value with multi-select</auro-header>
<p>When using <code>multiselect</code>, set the <code>value</code> attribute to a JSON stringified array of values to pre-select multiple options.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/preset-value-multiselect.html) -->
<!-- The below content is automatically added from ./../apiExamples/preset-value-multiselect.html -->
<auro-menu value='["stops","duration","arrival"]' multiselect>
<auro-menuoption value="stops">Stops</auro-menuoption>
<auro-menuoption value="price">Price</auro-menuoption>
<auro-menuoption value="duration">Duration</auro-menuoption>
<auro-menuoption value="departure">Departure</auro-menuoption>
<auro-menuoption value="arrival">Arrival</auro-menuoption>
</auro-menu>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/preset-value-multiselect.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/preset-value-multiselect.html -->
<pre class="language-html"><code class="language-html">&lt;auro-menu value='["stops","duration","arrival"]' multiselect&gt;
  &lt;auro-menuoption value="stops"&gt;Stops&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="price"&gt;Price&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="duration"&gt;Duration&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="departure"&gt;Departure&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="arrival"&gt;Arrival&lt;/auro-menuoption&gt;
&lt;/auro-menu&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>
<auro-header level="3" id="nonUniqueValues">Non-unique option values</auro-header>
<p>Two or more <code>auro-menuoption</code> elements may share the same <code>value</code>. This is common when the <code>value</code> represents a coarser grouping than the option label, such as several airports that all serve the same city. The menu tracks the specific option a user selects rather than resolving by <code>value</code> alone, so selecting one of several options that share a <code>value</code> highlights exactly the option that was chosen.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/duplicate-values.html) -->
<!-- The below content is automatically added from ./../apiExamples/duplicate-values.html -->
<auro-menu>
<auro-menuoption value="seattle">Seattle&ndash;Tacoma International (SEA)</auro-menuoption>
<auro-menuoption value="seattle">Seattle Paine Field (PAE)</auro-menuoption>
<auro-menuoption value="portland">Portland International (PDX)</auro-menuoption>
<auro-menuoption value="spokane">Spokane International (GEG)</auro-menuoption>
</auro-menu>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/duplicate-values.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/duplicate-values.html -->
<pre class="language-html"><code class="language-html">&lt;auro-menu&gt;
  &lt;auro-menuoption value="seattle"&gt;Seattle&amp;ndash;Tacoma International (SEA)&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="seattle"&gt;Seattle Paine Field (PAE)&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="portland"&gt;Portland International (PDX)&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="spokane"&gt;Spokane International (GEG)&lt;/auro-menuoption&gt;
&lt;/auro-menu&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>
<p>In <code>multiselect</code> mode, options that share a <code>value</code> are tracked independently, so each can be selected and removed on its own. Selections are stored in DOM order regardless of the order in which they were chosen.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/duplicate-values-multiselect.html) -->
<!-- The below content is automatically added from ./../apiExamples/duplicate-values-multiselect.html -->
<auro-menu multiselect>
<auro-menuoption value="seattle">Seattle&ndash;Tacoma International (SEA)</auro-menuoption>
<auro-menuoption value="seattle">Seattle Paine Field (PAE)</auro-menuoption>
<auro-menuoption value="portland">Portland International (PDX)</auro-menuoption>
<auro-menuoption value="spokane">Spokane International (GEG)</auro-menuoption>
</auro-menu>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/duplicate-values-multiselect.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/duplicate-values-multiselect.html -->
<pre class="language-html"><code class="language-html">&lt;auro-menu multiselect&gt;
  &lt;auro-menuoption value="seattle"&gt;Seattle&amp;ndash;Tacoma International (SEA)&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="seattle"&gt;Seattle Paine Field (PAE)&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="portland"&gt;Portland International (PDX)&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="spokane"&gt;Spokane International (GEG)&lt;/auro-menuoption&gt;
&lt;/auro-menu&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>
</section>
</div>
</div>
</div>
