<!--
The README.md file is a compiled document. No edits should be made directly to this file.

README.md is created by running `npm run build:docs`.

This file is generated based on a template fetched from
`../../docs/templates/componentReadmeTemplate.md`
and copied to `./componentDocs/README.md` each time the docs are compiled.

The following sections are editable by making changes to the following files:

| SECTION                | DESCRIPTION                                       | FILE LOCATION                              |
|------------------------|---------------------------------------------------|--------------------------------------------|
| Description            | Description of the component                      | `./docs/partials/description.md`           |
| Use Cases              | Examples for when to use this component           | `./docs/partials/useCases.md`              |
| Getting Started        | Install, registration and framework setup steps   | `./docs/partials/readmeGettingStarted.md`  |
-->

# Combobox

<!-- AURO-GENERATED-CONTENT:START (FILE:src=./docs/partials/description.md) -->
<!-- The below content is automatically added from ./docs/partials/description.md -->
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
<!-- AURO-GENERATED-CONTENT:END -->

## Combobox use cases

<!-- AURO-GENERATED-CONTENT:START (FILE:src=./docs/partials/useCases.md) -->
<!-- The below content is automatically added from ./docs/partials/useCases.md -->
Use `<auro-combobox>` when users need to:

* Search
  * Airports: The user looks for a specific airport by searching for the city name or airport code.
  * Sitewide: The user searches the whole site for a topic, and the combobox suggests matching results.
* Filter
  * Options: The user chooses filters for their search with the combobox.
* Select
  * Quantity: The user types a quantity to choose an option within a range, such as 2–34.
<!-- AURO-GENERATED-CONTENT:END -->

## Getting started

<!-- AURO-GENERATED-CONTENT:START (FILE:src=./docs/partials/readmeGettingStarted.md) -->
<!-- The below content is automatically added from ./docs/partials/readmeGettingStarted.md -->

### Install

`<auro-combobox>` ships in the `@aurodesignsystem/auro-formkit` package. Install it with npm:

<pre class="language-shell"><code class="language-shell">npm i @aurodesignsystem/auro-formkit</code></pre>

### Register the component

#### Custom registration (recommended)

Every Auro component has two key parts: a JavaScript class and a custom element definition. The class defines the component's behavior, and the custom element definition registers it under a tag name so it can be used in HTML.

Import only the component class and call its `register(name)` method with a unique name:

<pre class="language-js"><code class="language-js">// Import the class only
import { AuroCombobox } from '@aurodesignsystem/auro-formkit/auro-combobox/class';
&#10;// Register with a custom name
AuroCombobox.register('custom-combobox');</code></pre>

This creates the custom element `<custom-combobox>`, which behaves exactly like `<auro-combobox>`. Registering under your own name lets more than one version of the component share a page, such as when two projects depend on different versions.

#### Default registration

Import the component's registered module, which registers the `<auro-combobox>` custom element globally:

<pre class="language-js"><code class="language-js">import '@aurodesignsystem/auro-formkit/auro-combobox';</code></pre>

> **Warning:** Default registration can cause conflicts if another package registers the same tag name with a different version of the component. Use custom registration to avoid this risk.

#### CDN

To load the component without a build step, add this script tag to your HTML. It registers the `<auro-combobox>` custom element globally. Legacy browsers, such as IE11, aren't supported.

<pre class="language-html"><code class="language-html">&lt;script type="module" src="https://cdn.jsdelivr.net/npm/@aurodesignsystem/auro-formkit@latest/auro-combobox/+esm"&gt;&lt;/script&gt;</code></pre>

> **Warning:** CDN registration can cause the same tag name conflicts as default registration. Use custom registration to avoid this risk.

### Use the component

After registering, use the element in your HTML. With custom registration, use your custom tag names instead.

<pre class="language-html"><code class="language-html">&lt;auro-combobox&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Choose an option&lt;/span&gt;
  &lt;span slot="label"&gt;Choose an option&lt;/span&gt;
  &lt;span slot="ariaLabel.input.clear"&gt;Clear selection&lt;/span&gt;
  &lt;auro-menu&gt;
    &lt;auro-menuoption value="option1"&gt;Option 1&lt;/auro-menuoption&gt;
    &lt;auro-menuoption value="option2"&gt;Option 2&lt;/auro-menuoption&gt;
    &lt;auro-menuoption static nomatch&gt;No matching option&lt;/auro-menuoption&gt;
  &lt;/auro-menu&gt;
&lt;/auro-combobox&gt;</code></pre>

### Frameworks

React 19 and Svelte support custom elements natively, so `<auro-combobox>` works in JSX and Svelte templates without a wrapper library.

- **React:** Import and register the component class once, at the top level of your app, such as in `main.tsx` or `App.tsx`. Auro components emit native `CustomEvent`s, so attach event listeners through a `ref` in a `useEffect`. For type checking in JSX, declare the tag names in `JSX.IntrinsicElements` in a `.d.ts` file.
- **Svelte:** Import and register the component class in the `<script>` block. Handle events with attributes such as `oninput` directly on the element. For prop hints in templates, declare the tag names in `svelteHTML.IntrinsicElements` in a `.d.ts` file.

With TypeScript, set `moduleResolution` to `bundler` in your `tsconfig.json` so TypeScript can resolve the package exports:

<pre class="language-json"><code class="language-json">{
  "compilerOptions": {
    "moduleResolution": "bundler"
  }
}</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
