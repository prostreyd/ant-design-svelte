# TimePicker

`TimePicker` chooses a time of day in columns of hours, minutes and seconds; `TimeRangePicker` chooses a start and an end. The
API is inspired by Ant Design (MIT); the implementation is original for Svelte.

## Usage

Import the design tokens once in the application entry point:

```ts
import 'svelte-ant-design/tokens.css';
```

```svelte
<script lang="ts">
  import { TimePicker, TimeRangePicker, type DateRange } from 'svelte-ant-design';
  import ru from 'svelte-ant-design/locales/ru';

  let start = $state<Date | null>(null);
  let shift = $state<DateRange | null>(null);
</script>

<TimePicker aria-label="Start" bind:value={start} format="HH:mm" minuteStep={15} />
<TimePicker aria-label="Alarm" use12Hours changeOnScroll />
<TimeRangePicker aria-label="Shift" bind:value={shift} order={false} locale={ru} />
```

- Values are native `Date` objects. A chosen time keeps the date of the value; without one it takes the date of
  `defaultOpenValue`, else today.
- `format` writes and reads the text of the field with the patterns of `dayjs` (`HH:mm:ss` by default, `h:mm:ss a` with
  `use12Hours`), or is a function; the pattern decides the columns.
- A `value` given from outside is shown at once: a time chosen and not yet confirmed is dropped, a text that is being typed stays.
- Enter in the field opens the panel or takes a typed time; it never sends the form around.
- The value waits for OK (`needConfirm={false}` takes every choice). With `changeOnScroll` the number a column comes to rest on
  after a scroll is chosen.
- `disabledTime` takes hours, minutes and seconds out; `hourStep`, `minuteStep` and `secondStep` set the distance between them.
- `TimeRangePicker` asks for the start and then the end and calls `onchange` once. Ends are compared by the time of day; with
  `order` (the default) two ends chosen now swap when they are the wrong way round, and an end kept from before is asked again.
- `locale` is the same object `DatePicker` takes: `en` is built in; `ru` and `zh-cn` come from `svelte-ant-design/locales/...`.
  A locale of your own may give the texts of a time in `texts.time`; without them they are English.

The full API, the tokens and live examples are on the documentation site.

## Accessibility

The field is a `combobox`, the panel a `dialog` and each column a `listbox` with a name. Arrow Down moves from the field into
the columns, the arrows move in them, Enter chooses and, on the chosen number, confirms; Escape returns. A range is a `group`
with two named inputs; name it with `aria-label`. The default light colors do not all reach 4.5:1: load
`tokens-accessible.css`. Checked with Orca and Firefox (`screen-reader/time-picker.spec.ts`). Orca does not say the value of an
editable combo box, so every input also has its value as its description: NVDA, JAWS and VoiceOver, not checked, may say it
twice. Orca does not say that a number is disabled, and for the Enter that chooses a number it says only the key. Not checked with NVDA, JAWS, VoiceOver or on a
phone.
