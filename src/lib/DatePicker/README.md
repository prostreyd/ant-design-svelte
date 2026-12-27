# DatePicker

`DatePicker` chooses a date, a week, a month, a quarter or a year, with a time or several at once; `DateRangePicker` chooses a
start and an end. The API is inspired by Ant Design (MIT); the implementation is original for Svelte.

## Usage

Import the design tokens once in the application entry point:

```ts
import 'svelte-ant-design/tokens.css';
```

```svelte
<script lang="ts">
  import { DatePicker, DateRangePicker, type DateRange } from 'svelte-ant-design';
  import ru from 'svelte-ant-design/locales/ru';

  let date = $state<Date | null>(null);
  let stay = $state<DateRange | null>(null);
</script>

<DatePicker aria-label="Delivery day" bind:value={date} minDate={new Date()} />
<DatePicker aria-label="Meeting" showTime={{ format: 'HH:mm', minuteStep: 15 }} />
<DatePicker aria-label="Training days" multiple maxTagCount="responsive" />
<DateRangePicker aria-label="Stay" bind:value={stay} locale={ru} />
```

- Values are native `Date` objects. A week, a month, a quarter or a year is its first day.
- `format` writes and reads the text of the field with the patterns of `dayjs` (`YYYY-MM-DD` by default), or is a function.
- A `value` given from outside is shown at once: a date chosen and not yet confirmed is dropped, a text that is being typed stays.
- Enter in the field opens the panel or takes a typed date; it never sends the form around.
- With `showTime` the value waits for OK (`needConfirm={false}` takes every choice).
- `DateRangePicker` asks for the start and then the end and calls `onchange` once; with `order` (the default) two ends chosen now
  swap when they are the wrong way round, and an end kept from before is asked again.
- `locale` is an object: `en` is built in; `ru` and `zh-cn` come from `svelte-ant-design/locales/...`. Another one has the
  same shape: the calendar data of a `dayjs` locale, the texts and the date patterns of the panels.

The full API, the tokens and live examples are on the documentation site.

## Accessibility

The WAI-ARIA "Date Picker Combobox" pattern: the field is a `combobox`, the panel a `dialog`, the calendar a `grid` with every
day named by its full date. Arrow Down moves from the field into the calendar, Escape returns. A range is a `group` with two
named inputs; name it with `aria-label`. The default light colors do not all reach 4.5:1: load `tokens-accessible.css`.
Checked with Orca and Firefox (`screen-reader/date-picker.spec.ts`). Orca does not say the value of an editable combo box, so
every input also has its value as its description: NVDA, JAWS and VoiceOver, not checked, may say it twice. A date of several
dates that is chosen or removed is said ("2026-12-24 selected"); the words are `texts.announce` of the locale, English if a
locale of your own has none. Not checked with NVDA, JAWS, VoiceOver or on a phone.
