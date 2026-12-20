[![npm](https://img.shields.io/npm/v/@nativescript-community/text.svg)](https://www.npmjs.com/package/@nativescript-community/text)
[![npm](https://img.shields.io/npm/dt/@nativescript-community/text.svg?label=npm%20downloads)](https://www.npmjs.com/package/@nativescript-community/text)
[![GitHub forks](https://img.shields.io/github/forks/nativescript-community/text.svg)](https://github.com/nativescript-community/text/network)
[![GitHub stars](https://img.shields.io/github/stars/nativescript-community/text.svg)](https://github.com/nativescript-community/text/stargazers)

## Installation

* `tns plugin add @nativescript-community/text`

Be sure to run a new build after adding plugins to avoid any issues.

## Usage

For now this plugin only brings "shared" property for other plugins using verticalTextAlignment

### Svelte 5

With `@nativescript-community/svelte-native` >= 5, the attributes the plugin adds to `<span>` are typed in svelte-check by a types-only entry (nothing to register: `span` is the core one, patched by `overrideSpanAndFormattedString()`). Reference it once, for example in a `.d.ts` of your app:

```ts
/// <reference types="@nativescript-community/text/svelte5" />
```

or import it for its types from any `.ts` file: `import type {} from '@nativescript-community/text/svelte5';`.

`<span>` then accepts `html`, `linkColor`, `linkDecoration`, `verticalAlignment`, `verticalTextAlignment`, `relativeSize` (the `SpanProperties`, also merged into the core `Span` class) and the `linkTap` event (`on:linkTap` / `onlinkTap`). `SpanAttributes` is exported to type a span registered under another name:

```ts
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { SpanAttributes } from '@nativescript-community/text/svelte5';

registerNativeViewElement('richSpan', () => require('@nativescript/core').Span);

declare global {
    namespace svelteNative.JSX {
        interface IntrinsicElements {
            richSpan: SpanAttributes;
        }
    }
}
```
