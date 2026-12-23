# Alert

A box in the page that tells the reader about success, information, a warning or an error. `AlertErrorBoundary` shows
such a box in place of content that failed to draw.

The API is inspired by Ant Design (MIT); the implementation is original for Svelte.

## Usage

Import the design tokens once in the application entry point:

```ts
import 'svelte-ant-design/tokens.css';
```

```svelte
<script lang="ts">
  import { Alert, AlertErrorBoundary, Button } from 'svelte-ant-design';
  import Report from './Report.svelte';
</script>

<Alert type="success" showIcon title="Payment received" />

<Alert
  type="warning"
  title="Your trial ends on Friday"
  closable
  onafterclose={() => console.log('closed')}
>
  {#snippet action()}
    <Button size="small">Choose a plan</Button>
  {/snippet}
</Alert>

<AlertErrorBoundary title="The report could not be shown">
  <Report />
</AlertErrorBoundary>
```

## Props of Alert

| Prop | Type | Default | Description |
|---|---|---|---|
| `type` | `'success' \| 'info' \| 'warning' \| 'error'` | `'info'`, with `banner` `'warning'` | Colors, icon, role and hidden type word. |
| `title` | `string \| number \| Snippet` | — | The main text. |
| `description` | `string \| number \| Snippet` | — | More text under the title; switches to the larger layout. |
| `showIcon` | `boolean` | `false`, with `banner` `true` | Shows the icon. |
| `icon` | `string \| number \| Snippet` | the mark of the type | Replaces the icon; drawn only with `showIcon`. |
| `action` | `string \| number \| Snippet` | — | Buttons or links after the text. |
| `banner` | `boolean` | `false` | A strip without border and rounded corners. |
| `variant` | `'outlined' \| 'filled'` | `'outlined'` | `filled` hides the border. |
| `closable` | `boolean \| { closeIcon?, disabled?, 'aria-label'? }` | `false` | Shows the close button. |
| `onclose` | `(event: MouseEvent) => void` | — | The close button was pressed; `event.preventDefault()` keeps the alert. |
| `onafterclose` | `() => void` | — | The alert has left the page. |
| `labels` | `Partial<Record<AlertType, string>>` | the language of ConfigProvider, else English | The hidden type words; `''` removes one. |
| `classNames`, `styles` | per part | — | Parts `root`, `icon`, `section`, `title`, `description`, `actions`, `close`. |
| `class`, `style` | `string` | — | Class and inline style of the root. |

Native attributes go to the root `<div>`. A wrong `type` or `variant` throws an error outside production; in production
the default is drawn.

## Props of AlertErrorBoundary

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `string \| number \| Snippet` | the message of the error | Title of the alert. |
| `description` | `string \| number \| Snippet` | the stack outside production, nothing in production | Description of the alert. |
| `onerror` | `(error: unknown, reset: () => void) => void` | — | Report the error; `reset()` draws the content again. |
| `children` | `Snippet` | — | The content that is watched. |

It catches errors of drawing and of effects. Errors in event handlers, timers and promises are not caught. On the server
an error is thrown out of `render`, unless the application gives Svelte's `transformError` to it.

The alert always has the icon of an error. The stack takes one line per call and scrolls sideways; after 12 lines it
scrolls down too. Tab reaches it.

## Accessibility

- `error` and `warning` have `role="alert"` and are announced at once; `success` and `info` have `role="status"` and wait
  for a pause. Your own `role` wins, for example `role="note"` for a remark that never changes.
- A hidden word names the type before the text. The icon is decorative.
- The close button is a real button named `Close`; a text in `closeIcon` is its name. With a snippet in `closeIcon` give
  `'aria-label'`. Its press area is at least 24 × 24 px.
- Focus is not moved when the alert closes. Move it in `onafterclose` if you know where it belongs.
- The light colors are Ant Design's own; `tokens-accessible.css` darkens the icons and the cross to at least 3:1.
- Not checked with a screen reader (NVDA, JAWS, VoiceOver, Orca) or on a real touch device.

## Tokens

`--ads-alert-padding`, `--ads-alert-radius`, `--ads-alert-text-color`, `--ads-alert-icon-size`, `--ads-alert-icon-gap`,
`--ads-alert-with-description-padding`, `--ads-alert-with-description-icon-size`,
`--ads-alert-with-description-icon-gap`, `--ads-alert-title-size`, `--ads-alert-title-gap`, `--ads-alert-actions-gap`,
`--ads-alert-close-size`, `--ads-alert-close-color`, `--ads-alert-close-color-hover` and
`--ads-alert-{success,info,warning,error}-{bg,border,icon}`.

## Notes

- Differences from Ant Design: with a long title and no description the icon, the buttons and the cross stand at the first
  line instead of the middle; `onclose` and `onafterclose` are props, not fields of `closable`; success and information
  are announced politely; the boundary has an icon, limits the height of the stack and
  hides it in production.
- Global defaults come from the `alert` key of ConfigProvider: the look, `variant`, `closable`, `closeIcon` and
  `successIcon`, `infoIcon`, `warningIcon`, `errorIcon`.
