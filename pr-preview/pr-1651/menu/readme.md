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

# Menu

<!-- AURO-GENERATED-CONTENT:START (FILE:src=./docs/partials/description.md) -->
<!-- The below content is automatically added from ./docs/partials/description.md -->
<p>The <code>&lt;auro-menu&gt;</code> element shows a list of options that people choose from.</p>
<p>Add each option as an <code>&lt;auro-menuoption&gt;</code> element inside <code>&lt;auro-menu&gt;</code>. Use a standard <code>&lt;hr&gt;</code> element to add a divider between options.</p>
<p>Use <code>&lt;auro-menu&gt;</code> as the options list of a selection control, such as a dropdown. Don't use it for site navigation menus, which need different ARIA roles. The menu doesn't show or hide itself: the component that wraps it, such as <code>&lt;auro-select&gt;</code> or <code>&lt;auro-combobox&gt;</code>, handles that.</p>
<!-- AURO-GENERATED-CONTENT:END -->

## Menu use cases

<!-- AURO-GENERATED-CONTENT:START (FILE:src=./docs/partials/useCases.md) -->
<!-- The below content is automatically added from ./docs/partials/useCases.md -->
The <code>&lt;auro-menu&gt;</code> element isn't intended for stand-alone use. It serves as the options list within <auro-hyperlink href="https://auro.alaskaair.com/components/auro/select" target="_blank">auro-select</auro-hyperlink> and <auro-hyperlink href="https://auro.alaskaair.com/components/auro/combobox" target="_blank">auro-combobox</auro-hyperlink>. Refer to those components for use cases and implementation guidance.
<!-- AURO-GENERATED-CONTENT:END -->

## Getting started

<!-- AURO-GENERATED-CONTENT:START (FILE:src=./docs/partials/readmeGettingStarted.md) -->
<!-- The below content is automatically added from ./docs/partials/readmeGettingStarted.md -->

### Install

`<auro-menu>` ships in the `@aurodesignsystem/auro-formkit` package. Install it with npm:

<pre class="language-shell"><code class="language-shell">npm i @aurodesignsystem/auro-formkit</code></pre>

### Register the component

#### Custom registration (recommended)

Every Auro component has two key parts: a JavaScript class and a custom element definition. The class defines the component's behavior, and the custom element definition registers it under a tag name so it can be used in HTML.

Import only the component class and call its `register(name)` method with a unique name:

<pre class="language-js"><code class="language-js">// Import the class only
import { AuroMenu, AuroMenuOption } from '@aurodesignsystem/auro-formkit/auro-menu/class';
&#10;// Register with a custom name
AuroMenu.register('custom-menu');
AuroMenuOption.register('custom-menuoption');</code></pre>

This creates the custom elements `<custom-menu>` and `<custom-menuoption>`, which behave exactly like `<auro-menu>` and `<auro-menuoption>`. Registering under your own name lets more than one version of the component share a page, such as when two projects depend on different versions.

#### Default registration

Import the component's registered module, which registers the `<auro-menu>` and `<auro-menuoption>` custom elements globally:

<pre class="language-js"><code class="language-js">import '@aurodesignsystem/auro-formkit/auro-menu';</code></pre>

> **Warning:** Default registration can cause conflicts if another package registers the same tag name with a different version of the component. Use custom registration to avoid this risk.

#### CDN

To load the component without a build step, add this script tag to your HTML. It registers the `<auro-menu>` and `<auro-menuoption>` custom elements globally. Legacy browsers, such as IE11, aren't supported.

<pre class="language-html"><code class="language-html">&lt;script type="module" src="https://cdn.jsdelivr.net/npm/@aurodesignsystem/auro-formkit@latest/auro-menu/+esm"&gt;&lt;/script&gt;</code></pre>

> **Warning:** CDN registration can cause the same tag name conflicts as default registration. Use custom registration to avoid this risk.

### Use the component

After registering, use the elements in your HTML. With custom registration, use your custom tag names instead.

<pre class="language-html"><code class="language-html">&lt;auro-menu&gt;
  &lt;auro-menuoption value="option1"&gt;Option 1&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="option2"&gt;Option 2&lt;/auro-menuoption&gt;
  &lt;auro-menuoption value="option3"&gt;Option 3&lt;/auro-menuoption&gt;
&lt;/auro-menu&gt;</code></pre>

### Frameworks

React 19 and Svelte support custom elements natively, so `<auro-menu>` works in JSX and Svelte templates without a wrapper library.

- **React:** Import and register the component class once, at the top level of your app, such as in `main.tsx` or `App.tsx`. Auro components emit native `CustomEvent`s, so attach event listeners through a `ref` in a `useEffect`. For type checking in JSX, declare the tag names in `JSX.IntrinsicElements` in a `.d.ts` file.
- **Svelte:** Import and register the component class in the `<script>` block. Handle events with attributes such as `oninput` directly on the element. For prop hints in templates, declare the tag names in `svelteHTML.IntrinsicElements` in a `.d.ts` file.

With TypeScript, set `moduleResolution` to `bundler` in your `tsconfig.json` so TypeScript can resolve the package exports:

<pre class="language-json"><code class="language-json">{
  "compilerOptions": {
    "moduleResolution": "bundler"
  }
}</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
