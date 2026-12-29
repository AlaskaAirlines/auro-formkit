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

# Datepicker

<!-- AURO-GENERATED-CONTENT:START (FILE:src=./docs/partials/description.md) -->
<!-- The below content is automatically added from ./docs/partials/description.md -->
The <code>&lt;auro-datepicker&gt;</code> element allows users to select a date, or a pair of dates identifying a range, either with text input or by making a selection in a calendar. The <code>&lt;auro-datepicker&gt;</code> element is the combination of <auro-hyperlink href="http://auro.alaskaair.com/components/auro/dropdown">auro-dropdown</auro-hyperlink>, <auro-hyperlink href="http://auro.alaskaair.com/components/auro/input">auro-input</auro-hyperlink>, and Auro's extension of <auro-hyperlink href="https://www.npmjs.com/package/wc-range-datepicker" target="_blank">wc-range-datepicker</auro-hyperlink>.
<!-- AURO-GENERATED-CONTENT:END -->

## Datepicker use cases

<!-- AURO-GENERATED-CONTENT:START (FILE:src=./docs/partials/useCases.md) -->
<!-- The below content is automatically added from ./docs/partials/useCases.md -->
Use the <code>&lt;auro-datepicker&gt;</code> element when people need to:

* Select a single date.
* Select a pair of dates that sets a range, such as a trip's start and end dates.
<!-- AURO-GENERATED-CONTENT:END -->

## Getting started

<!-- AURO-GENERATED-CONTENT:START (FILE:src=./docs/partials/readmeGettingStarted.md) -->
<!-- The below content is automatically added from ./docs/partials/readmeGettingStarted.md -->

### Install

`<auro-datepicker>` ships in the `@aurodesignsystem/auro-formkit` package. Install it with npm:

<pre class="language-shell"><code class="language-shell">npm i @aurodesignsystem/auro-formkit</code></pre>

### Register the component

#### Custom registration (recommended)

Every Auro component has two key parts: a JavaScript class and a custom element definition. The class defines the component's behavior, and the custom element definition registers it under a tag name so it can be used in HTML.

Import only the component class and call its `register(name)` method with a unique name:

<pre class="language-js"><code class="language-js">// Import the class only
import { AuroDatePicker } from '@aurodesignsystem/auro-formkit/auro-datepicker/class';
&#10;// Register with a custom name
AuroDatePicker.register('custom-datepicker');</code></pre>

This creates the custom element `<custom-datepicker>`, which behaves exactly like `<auro-datepicker>`. Registering under your own name lets more than one version of the component share a page, such as when two projects depend on different versions.

#### Default registration

Import the component's registered module, which registers the `<auro-datepicker>` custom element globally:

<pre class="language-js"><code class="language-js">import '@aurodesignsystem/auro-formkit/auro-datepicker';</code></pre>

> **Warning:** Default registration can cause conflicts if another package registers the same tag name with a different version of the component. Use custom registration to avoid this risk.

#### CDN

To load the component without a build step, add this script tag to your HTML. It registers the `<auro-datepicker>` custom element globally. Legacy browsers, such as IE11, aren't supported.

<pre class="language-html"><code class="language-html">&lt;script type="module" src="https://cdn.jsdelivr.net/npm/@aurodesignsystem/auro-formkit@latest/auro-datepicker/+esm"&gt;&lt;/script&gt;</code></pre>

> **Warning:** CDN registration can cause the same tag name conflicts as default registration. Use custom registration to avoid this risk.

### Use the component

After registering, use the element in your HTML. With custom registration, use your custom tag names instead.

<pre class="language-html"><code class="language-html">&lt;auro-datepicker&gt;
  &lt;span slot="fromLabel"&gt;Choose a date&lt;/span&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close calendar&lt;/span&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Select date&lt;/span&gt;
  &lt;span slot="bib.fullscreen.fromLabel"&gt;Choose a date&lt;/span&gt;
&lt;/auro-datepicker&gt;</code></pre>

### Frameworks

React 19 and Svelte support custom elements natively, so `<auro-datepicker>` works in JSX and Svelte templates without a wrapper library.

- **React:** Import and register the component class once, at the top level of your app, such as in `main.tsx` or `App.tsx`. Auro components emit native `CustomEvent`s, so attach event listeners through a `ref` in a `useEffect`. For type checking in JSX, declare the tag names in `JSX.IntrinsicElements` in a `.d.ts` file.
- **Svelte:** Import and register the component class in the `<script>` block. Handle events with attributes such as `oninput` directly on the element. For prop hints in templates, declare the tag names in `svelteHTML.IntrinsicElements` in a `.d.ts` file.

With TypeScript, set `moduleResolution` to `bundler` in your `tsconfig.json` so TypeScript can resolve the package exports:

<pre class="language-json"><code class="language-json">{
  "compilerOptions": {
    "moduleResolution": "bundler"
  }
}</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
