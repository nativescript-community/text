// Types only: no tag to register. The `span` of core is the one used, the plugin patches it with
// `overrideSpanAndFormattedString()`, which is the activation point, so a `register()` here would duplicate the app one.
// The `reference` brings in the `svelteNative.JSX` types declared below: an `import type {}` would be dropped by the declaration emit.
/// <reference types="@nativescript-community/svelte-native" preserve="true" />
import type { EventData } from '@nativescript/core';
import type { SpanProperties } from '..';

export type { SpanProperties, SpanVerticalAlignment } from '..';

// the attributes of the core `span` tag, to type a span registered under another name (see the README)
export type SpanAttributes = svelteNative.JSX.SpanAttributes;

// The core `SpanAttributes` of the `span` tag are extended in place. `fontWeight` and `text` are core ones.
declare global {
    namespace svelteNative.JSX {
        interface SpanAttributes extends Partial<SpanProperties> {
            // the link of a span with `html` is not part of the data: the event only tells which span was tapped
            'on:linkTap'?: (args: EventData) => void;
            onlinkTap?: (args: EventData) => void;
        }
    }
}
