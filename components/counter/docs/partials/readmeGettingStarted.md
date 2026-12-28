### Install

`<auro-counter>` ships in the `@aurodesignsystem/auro-formkit` package. Install it with npm:

```shell
npm i @aurodesignsystem/auro-formkit
```

### Register the component

#### Custom registration (recommended)

Every Auro component has two key parts: a JavaScript class and a custom element definition. The class defines the component's behavior, and the custom element definition registers it under a tag name so it can be used in HTML.

Import only the component class and call its `register(name)` method with a unique name:

```js
// Import the class only
import { AuroCounter, AuroCounterGroup } from '@aurodesignsystem/auro-formkit/auro-counter/class';

// Register with a custom name
AuroCounter.register('custom-counter');
AuroCounterGroup.register('custom-counter-group');
```

This creates the custom elements `<custom-counter>` and `<custom-counter-group>`, which behave exactly like `<auro-counter>` and `<auro-counter-group>`. Registering under your own name lets more than one version of the component share a page, such as when two projects depend on different versions.

#### Default registration

Import the component's registered module, which registers the `<auro-counter>` and `<auro-counter-group>` custom elements globally:

```js
import '@aurodesignsystem/auro-formkit/auro-counter';
```

> **Warning:** Default registration can cause conflicts if another package registers the same tag name with a different version of the component. Use custom registration to avoid this risk.

#### CDN

To load the component without a build step, add this script tag to your HTML. It registers the `<auro-counter>` and `<auro-counter-group>` custom elements globally. Legacy browsers, such as IE11, aren't supported.

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@aurodesignsystem/auro-formkit@latest/auro-counter/+esm"></script>
```

> **Warning:** CDN registration can cause the same tag name conflicts as default registration. Use custom registration to avoid this risk.

### Use the component

After registering, use the elements in your HTML. With custom registration, use your custom tag names instead.

```html
<auro-counter-group>
  <auro-counter>
    Adults
    <span slot="ariaLabel.minus">Remove adult</span>
    <span slot="ariaLabel.plus">Add adult</span>
  </auro-counter>
  <auro-counter>
    Children
    <span slot="ariaLabel.minus">Remove child</span>
    <span slot="ariaLabel.plus">Add child</span>
  </auro-counter>
</auro-counter-group>
```

### Frameworks

React 19 and Svelte support custom elements natively, so `<auro-counter>` works in JSX and Svelte templates without a wrapper library.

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
