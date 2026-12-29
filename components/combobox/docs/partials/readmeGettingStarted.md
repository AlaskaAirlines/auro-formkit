### Install

`<auro-combobox>` ships in the `@aurodesignsystem/auro-formkit` package. Install it with npm:

```shell
npm i @aurodesignsystem/auro-formkit
```

### Register the component

#### Custom registration (recommended)

Every Auro component has two key parts: a JavaScript class and a custom element definition. The class defines the component's behavior, and the custom element definition registers it under a tag name so it can be used in HTML.

Import only the component class and call its `register(name)` method with a unique name:

```js
// Import the class only
import { AuroCombobox } from '@aurodesignsystem/auro-formkit/auro-combobox/class';

// Register with a custom name
AuroCombobox.register('custom-combobox');
```

This creates the custom element `<custom-combobox>`, which behaves exactly like `<auro-combobox>`. Registering under your own name lets more than one version of the component share a page, such as when two projects depend on different versions.

#### Default registration

Import the component's registered module, which registers the `<auro-combobox>` custom element globally:

```js
import '@aurodesignsystem/auro-formkit/auro-combobox';
```

> **Warning:** Default registration can cause conflicts if another package registers the same tag name with a different version of the component. Use custom registration to avoid this risk.

#### CDN

To load the component without a build step, add this script tag to your HTML. It registers the `<auro-combobox>` custom element globally. Legacy browsers, such as IE11, aren't supported.

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@aurodesignsystem/auro-formkit@latest/auro-combobox/+esm"></script>
```

> **Warning:** CDN registration can cause the same tag name conflicts as default registration. Use custom registration to avoid this risk.

### Use the component

After registering, use the element in your HTML. With custom registration, use your custom tag names instead.

```html
<auro-combobox>
  <span slot="bib.fullscreen.headline">Choose an option</span>
  <span slot="label">Choose an option</span>
  <span slot="ariaLabel.input.clear">Clear selection</span>
  <auro-menu>
    <auro-menuoption value="option1">Option 1</auro-menuoption>
    <auro-menuoption value="option2">Option 2</auro-menuoption>
    <auro-menuoption static nomatch>No matching option</auro-menuoption>
  </auro-menu>
</auro-combobox>
```

### Frameworks

React 19 and Svelte support custom elements natively, so `<auro-combobox>` works in JSX and Svelte templates without a wrapper library.

- **React:** Import and register the component class once, at the top level of your app, such as in `main.tsx` or `App.tsx`. Auro components emit native `CustomEvent`s, so attach event listeners through a `ref` in a `useEffect`. For type checking in JSX, declare the tag names in `JSX.IntrinsicElements` in a `.d.ts` file.
- **Svelte:** Import and register the component class in the `<script>` block. Handle events with attributes such as `oninput` directly on the element. For prop hints in templates, declare the tag names in `svelteHTML.IntrinsicElements` in a `.d.ts` file.

With TypeScript, set `moduleResolution` to `bundler` in your `tsconfig.json` so TypeScript can resolve the package exports:

```json
{
  "compilerOptions": {
    "moduleResolution": "bundler"
  }
}
```
