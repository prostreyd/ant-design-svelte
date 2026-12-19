# ConfigProvider

Settings for every component of the library inside it: the language of the built-in texts, the direction, the default
size, the disabled state of the fields, the theme, where popups go, the empty state of lists, and defaults for each
component. A provider inside another one changes only what it sets.

The API is inspired by Ant Design (MIT); the implementation is original for Svelte.

## Usage

Import the design tokens once in the application entry point:

```ts
import 'svelte-ant-design/tokens.css';
```

```svelte
<script lang="ts">
  import { ConfigProvider } from 'svelte-ant-design';
  import ru from 'svelte-ant-design/locales/ru';
</script>

<ConfigProvider
  locale={ru}
  componentSize="small"
  theme={{ token: { colorPrimary: '#00b96b', borderRadius: 4 } }}
  tag={{ variant: 'outlined' }}
>
  <App />
</ConfigProvider>
```

Which value wins: the prop of the component (`false` and `0` included), then the nearest provider, then the outer ones,
then the default of the library. A `Form` is a provider of `disabled`, `size` and `variant` for the fields inside it.

## Props

| Prop | Type | Description |
|---|---|---|
| `locale` | `Locale` | The language: `svelte-ant-design/locales/en`, `ru`, `zh-cn`, or any part of one (laid over the language above key by key). English without any. |
| `direction` | `'ltr' \| 'rtl'` | `dir` on the wrapper and on what the components move out of it. |
| `componentSize` | `'small' \| 'medium' \| 'middle' \| 'large'` | The size of the components without a `size` of their own; a size a component does not have leaves its default. |
| `componentDisabled` | `boolean` | Disables the fields and buttons without a `disabled` of their own. |
| `theme` | `{ token?, algorithm?, inherit? }` | `token`: `colorPrimary`, `colorError`, `colorLink`, `borderRadius`, `fontSize`, `fontFamily`, `controlHeight`, `motion`. `algorithm`: `'default'` or `'dark'` (or an array). `inherit: false` starts from the library defaults. |
| `container` | `HTMLElement \| ((anchor?: HTMLElement) => HTMLElement)` | Where popups, dialogs, drawers and notices go. A panel is kept inside the window, not inside the visible part of a scrolled container: in a box with `overflow` it can open past what the box shows. |
| `renderEmpty` | `Snippet<[componentName: string]>` | The empty state of Select and Table. |
| `virtual` | `boolean` | `false` turns off the virtual lists of Tree and Table. |
| `popupMatchSelectWidth` | `boolean \| number` | The default of Select. |
| `variant` | `'outlined' \| 'filled' \| 'borderless' \| 'underlined'` | The look of Input, Select, DatePicker and TimePicker without a `variant` of their own. |
| `children` | `Snippet` | The part of the page. |
| `badge`, `button`, `card`, … | the props of the component | One key per component: its `class`, `style`, `classNames`, `styles` and the defaults of some props (the table of keys on the site and in [`specs/config-provider.md`](../../../specs/config-provider.md)). |

`getConfig()`, called while a component is created, returns `componentSize`, `componentDisabled`, `direction` and
`locale` in force there (React `ConfigProvider.useConfig`).

## Theme

A seed color sets every token of `tokens.css` that follows it, from its palette (`@ant-design/colors`); a radius, a font
size or a control height sets the sizes that follow it in proportion. `tokens.css` declares the tokens again on the
wrapper (`[data-ads-theme]`), so a token derived from another is computed from the theme. `algorithm: 'dark'` makes the
part dark, also on a light page; without `algorithm` the part keeps the palette of the page, and a theme color takes its
light shades (give `algorithm: 'dark'` with a color on a dark page). A theme color replaces the values of
`tokens-accessible.css` for the tokens it sets: check the contrast of a brand color yourself.

## Dialogs and messages from code

`modal.*`, `message.*` and `notification.*` draw where a `ModalHost`, `MessageHost` or `NotificationHost` stands: place
the hosts inside the provider. With no host, the library's own layer takes the settings of the outermost provider
mounted.

## Accessibility

- The wrapper is a `div` with `display: contents` and no role: no box, no effect on a flex or grid layout around it.
- The direction is the `dir` attribute, also on popups moved to the end of the page.
- Not checked with a screen reader: the provider says nothing of its own; a language changes the names the components
  say.

## Notes

- Differences from Ant Design: the wrapper element; `container` instead of `getPopupContainer` (no `ShadowRoot`); the
  seed tokens and algorithms listed above (no compact theme, no `theme.components`); no `prefixCls`, `iconPrefixCls`,
  `csp`, `wave`, `warning` or `ConfigProvider.config()`; our own language packages, not `antd/locale`.
- See [`specs/config-provider.md`](../../../specs/config-provider.md) for the full comparison and the reasoning.
