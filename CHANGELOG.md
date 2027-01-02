# Changelog

Public-facing change history. User-visible changes, new components, bug fixes,
improvements, and breaking changes go here. Internal debugging details and minor
development actions do not.

Format follows [Keep a Changelog](https://keepachangelog.com/) and
[Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.37.1] - 2027-01-02

### Changed

- `Menu`: on a dark page an expanded inline submenu is a little lighter than the page, as in Ant Design; it was darker
  (`--ads-menu-submenu-bg` of the dark theme).

### Fixed

- `Menu`: the selected item keeps its colors under the pointer and while pressed. It looked like an item that is not selected. The title of a
  submenu with the selected item and the entries of a bar keep the selected text color too. The same in a `Dropdown` with a selectable menu.

### Documentation

- `Notification`, `Modal`, `Empty`: the texts say that the `locale` of a `ConfigProvider` translates the built-in words. They still said that
  the library had no languages. The page of `Tooltip` names `Popover`, which it called missing.

## [0.37.0] - 2027-01-02

### Changed

- `Form`: `Input`, `InputTextArea`, `InputPassword`, `InputSearch`, `InputOTP`, `Select`, `DatePicker`, `DateRangePicker`, `TimePicker` and
  `TimeRangePicker` inside a `FormItem` show its error or warning by themselves, with `aria-invalid` for an error. `status={field.status}`
  can be removed; left in place, it works as before. A field whose author did not pass it turns red now: `status=""` keeps it plain. The
  status does not enter a popup, a `Modal` or a `Drawer` opened from the item.

### Added

- `status=""` on the same fields: no status, whatever the `FormItem` says.

## [0.36.10] - 2027-01-01

### Changed

- `Form`: a reset button (`<Button htmlType="reset">`) gives the fields their initial values and takes the messages away, as `resetFields()` does. It
  changed nothing, or left a native `<input>` empty. `preventDefault()` in `onreset` keeps the values. A native control with no `FormItem` is no longer
  emptied by the button.

### Fixed

- `CheckableTagGroup`: a change that the app refuses leaves the tags as the app has them. With "at least one" or "two at most" the group
  showed a choice that the app did not hold.
- `CheckableTagGroup`: a value repeated in `options` no longer throws. The tag is drawn again, and the value is in the array once.
- `CheckableTagGroup` with `multiple`: a press keeps the checked values that `options` do not show now, for example while a search filters
  them. They come after the known ones, each once, as in `CheckboxGroup`. To drop a value for good, take it out of `value` yourself.
- `Tag`: a custom `color` in any form (`oklch()`, `color-mix()`, `var()`) gets a readable text on the `solid` fill and a light `filled` fill.
  Before, white text could stand on a light `oklch()` fill.
- `Tag`: a `var()` color follows a change of the theme, a theme set on a nested block too. A browser without relative colors measures the
  color once, as before.
- `Tag`: `inherit`, `initial`, `unset`, `revert` and `revert-layer` in `color` give the default look.
- `Tag`, `CheckableTag`: the colors change smoothly, in 0.2 s, the border of a `solid` tag together with its fill, and at once with reduced
  motion. They always changed at once.
- `Tag`: the focus ring of the cross is seen on a `solid` tag: it takes the color of the text. On a blue tag it was the color of the fill.
- `CheckableTag`, `CheckableTagGroup`: in forced colors (Windows High Contrast) a disabled checked tag is filled. It looked like an unchecked
  one.

### Documentation

- English opened from the language menu in another tab stays in that tab after a reload, a section link or a move to another page.
  The saved language of the other tabs does not change. A reload could switch the page back to the saved language.
- The icon gallery enables its search when the full set has loaded, and offers a reload if the download fails or stalls.
  The search looked ready and did nothing.
- A component opened from the catalogue shows its article sooner on a slow connection: the other languages are
  downloaded after it, not together with it.
- Tag, "Add and remove": the Enter that confirms a word of an input method (Chinese, Japanese, Korean) no longer adds an unfinished tag.
- Tag: in a list, give `{#each}` a key or call `event.preventDefault()` in `onclose`. Otherwise closing one tag hides the next one.
- Tag, "Long text": `min-width: 0` keeps a long tag and its cross inside a row that does not wrap.

## [0.36.9] - 2026-12-31

### Changed

- `DatePicker`, `DateRangePicker`: with a time or a long format the field asks for the width of its longest text, which was cut. A field that shows only the
  date is as wide as before.
- `DatePicker`, `DateRangePicker`: with no value and no `pickerValue` the panel opens at `minDate` or `maxDate` when today is past it. It opened at today,
  where nothing could be chosen and the arrows were off.
- `DatePicker`, `DateRangePicker`: a month, a year or a decade is disabled only when every date in it is. `disabledDate` is asked about the dates inside,
  with the `type` of the panel shown. With "nothing before today" the present month could not be chosen. A function that refused a month by comparing with
  its exact first day has to look at the month instead: `date.getMonth()`.
- `DatePicker`, `DateRangePicker`, `TimePicker`, `TimeRangePicker`: choosing the value that is already held is no change: `onchange` is not called, and the
  time of a value of a date picker stays; it was replaced by the start of the day (of the week). `onok` gives the value that is held.
- `DatePicker`, `DateRangePicker`: a choice of a month, a year or a decade calls `onpanelchange` once, with the final panel and period. The first call, with
  the panel being left, is gone (`'month'` for a choice of a month).
- `DatePicker`, `DateRangePicker`: the accessible name of a month holds the text of its cell ("Jan 2026" for "Jan"), so voice control finds it.
- `DatePicker`, `DateRangePicker`, `TimePicker`, `TimeRangePicker`: with `inputReadOnly` the clear button and the remove buttons of tags stay; only typing is
  off. A chosen date could not be taken back. `allowClear={false}` hides the clear button.
- `Form`: `validateFields([])` checks no field and gives `{}`. It checked the whole form.
- `FormItem`: `name={[]}` throws while developing. The field showed all the values and stored nothing.
- `FormItem`: a plain `div`, a `Row` or a nested item that is alone in an item takes the whole width. `width: fit-content` on it gives the old look
  back.
- `Form`: with `validateTrigger="blur"` a check that a press of the mouse causes waits for its click and starts before the handlers of the page. `Tab`
  still checks at once.
- `Form`: with `preserve={false}` the value of an item that leaves is removed at the end of the same turn, not at once. Read it after `await tick()`.

### Fixed

- `DateRangePicker`: `bind:value` with a variable that has no value yet threw an error; the field is now empty.
- `DatePicker`, `DateRangePicker`: with an own first day of the week the days stand under their own names, also beside a field with another first day.
- `DatePicker`, `DateRangePicker`: a double click on a month, a year or a day of the month beside no longer chooses another date.
- `DateRangePicker`, `TimeRangePicker`: a look at another tab or window no longer drops the text being typed.
- `DateRangePicker`: `aria-required`, `aria-invalid` and `aria-describedby` (a `FormItem` gives them) go to both inputs, not to the group.
- `DatePicker`, `DateRangePicker`: `bind:pickerValue` with a variable that starts empty is told every period shown.
- `DatePicker`: in a chosen week the ring of the focused day is seen.
- `DatePicker`, `DateRangePicker`, `TimePicker`, `TimeRangePicker`: in Firefox the ring is seen when the arrows are used after a click on the field.
- `DatePicker`, `DateRangePicker`: a date pasted into the closed field is shown in the calendar, and the arrows go on from it.
- `DateRangePicker`: Down in the end input goes to the end of the range. It went to the month before.
- `DateRangePicker`: in a range of weeks the first and the last one are filled evenly, and the weeks between carry a whole band.
- `DateRangePicker`: under the pointer only the range that a click would give is shaded.
- `DatePicker`, `DateRangePicker`: in forced colors only today is outlined, not every day.
- `DatePicker` with `multiple`: a date typed and not yet taken is no longer lost when another one is chosen in the calendar or a tag is removed.
- `DatePicker`, `DateRangePicker`, `TimePicker`, `TimeRangePicker`: in a `Modal` or a `Drawer` on a low screen the panel stays inside the window and "OK" is
  in sight; the rest scrolls.
- `DatePicker`, `DateRangePicker`, `TimeRangePicker`: a long name of a preset takes more lines. It was cut. With a mouse the whole name is also shown on
  hover.
- `DatePicker`, `DateRangePicker`: after a header button moved the panel away from the chosen date, Enter and Space choose the date that has the focus, and
  the arrows go on from it. They acted on the date left in the period that is no longer shown.
- `DatePicker`, `DateRangePicker` with `showTime`: a date and a time typed and not yet taken are kept when a day or a number of the time is pressed, and the
  columns mark the typed time. The typed text was dropped, and the old value came back under the press.
- `Form`: a value changed while a submit was being checked no longer reaches `onfinish` unchecked. The rules of the changed field and of the fields that
  list it in `dependencies` run again. A form that is reset meanwhile stays clean, and the failure has `outOfDate: true`.
- `Form`: with `preserve={false}` removing or swapping rows of a list no longer empties the other rows, and a removed last row no longer comes back
  empty.
- `Form`: the message of an empty row of a list no longer passes to a filled one when rows are added or moved.
- `Form`: a press on a button is no longer lost when a message comes or goes as the focus leaves the field.
- `Form`: a check that waits (`validateDebounce`) is taken back by a submit, so the rules do not run twice, and by `resetFields`, so no error appears on
  a clean form.
- `Form`: a field no longer stays "validating" for ever when it is changed during a check and no new check starts.
- `Form`: a `URL` or an object of your own class reaches `onfinish` and the other callbacks as it is, not as a text or a plain copy.
- `Form`: `setFieldValue` and `resetFields(names)` with the name of an object also clear the messages of the fields inside it.
- `Form`: `resetFields(names)` gives the same values as `resetFields()` when an initial value is `null`.
- `Form`: a `Map` or a `Set` in `model` no longer counts as a change by the user when the form is shown.
- `Form`: a text typed before the page hydrates gives `onvalueschange` the values of every field, not only of those above. With controls that bind the
  `model` the change is no longer passed over: the field is touched and checked.
- `Form`: a field named `constructor`, `toString` or `valueOf` keeps its value like any other.
- `Form`: a `__proto__` key in values or in `validateMessages` is passed over. It added properties to every object on the page.
- `Form`: a message for a part of a value (`defaultField`, `fields`) shows the number of its own rule, not `${min}`.
- `Form`: `scrollToField` with `focus` finds an editor with `contenteditable=""` or `"plaintext-only"`.
- `Form`: in an `inline` form a long message breaks to the width of its control and no longer pushes the next items aside; a control narrower than 120
  px (a Switch) gives way to it up to that width.
- `Form`: in an `inline` form a long `extra` breaks at the width of its control (240 px for a narrower one). It took the room of the label, which was cut
  to its first letter.
- `FormItem`: a `name` given again as a new list with the same steps no longer drops the error, the touched flag and the value.
- `FormItem`: a click on the label of a `DateRangePicker` or a `TimeRangePicker` puts the focus in its start.
- `FormItem`: with `xs` columns that share the row the label stays at its control on a phone.
- `CheckboxGroup`, `CheckableTagGroup`: a required group in a `FormItem` no longer has the `aria-required` that ARIA forbids on a group. A screen reader
  hears "required" in its description; the text is `checkbox.required` of the locale.
- `DatePicker`, `DateRangePicker`, `TimePicker`, `TimeRangePicker`: a native reset of the form no longer empties the text while the value stays. The
  text that is being typed and a choice without OK are dropped.

### Documentation

- `DatePicker`: `minDate` and `maxDate` are whole days; hours are taken out by `disabledTime`.
- `DatePicker` and `TimePicker` pages: the texts of the range fields in the examples can be read whole at every width; some ended with an ellipsis.
- Switching languages no longer waits for example scripts when reading a component article on a slow connection.
  The switch keeps live examples, query parameters and links to sections intact.
  Links without a language prefix now use the language chosen in the header across tabs when browser storage is available.
  An English link opened in another tab preserves the recipient's language preference.
  Component articles load other languages separately at low priority. Table and Form can start their examples
  without waiting for translations or a fixed delay.
- Pages load their own styles and translations. Table, Form, and ConfigProvider
  load the first three examples first, then fetch the remaining modules together and connect up to two per frame.
  Articles opened through search include their preview styles even when starting outside the catalogue.
  Each preview disables controls and shows a spinner until ready. Its text remains searchable and accessible.
  A failed example offers recovery without stopping other previews.
  The icon gallery loads separately. On slow links, quickly leaving a large article can skip its example scripts.
- Hovering over Playground no longer downloads the editor. The built-in starters run without downloading the compiler
  until the reader edits them.
- `Form`: the page and the specification say that `onfieldschange` does not hear what code sets, and how to follow that.
- `Form`: the "Binding other controls" example no longer turns typed text into `NaN`; every method and prop has a row of its own, so the tables fit the
  page; the page and the README say that `disabled`, `size` and `variant` reach the fields by themselves.
- `Checkbox`: in the "Accessible name" example every box has a line of its own, next to its name.
- `Tag`: the "Colors" example shows all 13 presets; `pink` and `yellow` were missing.
- `DatePicker` and `TimePicker` pages: the descriptions in the token tables are no longer squeezed into a narrow column by one long value.

## [0.36.8] - 2026-12-29

### Documentation

- Open the playground from the main navigation or any example. The editor keeps separate drafts in the current tab, supports additional
  Svelte files, ZIP downloads, console output, manual runs and a resizable preview with device presets and rotation.
  Share copies a link to an editable snapshot of all files. Opening the link keeps the current tab's regular draft intact.
  The editor uses the library controls for actions, dialogs, resolution and zoom. The link to the original example replaces
  the breadcrumb trail. The initial Focus timer demonstrates two local imports. The preview uses light gray in light mode
  and charcoal in dark mode. At a fixed resolution the device sits on the opposite color.
  Closing tags retain their highlighting after self-closing Svelte components.
  On narrow screens, open the playground from the main menu. The library tabs switch between files, code, result and
  console. Choose or add a file in Files and copy the active file beside Editor help. A brief message confirms
  the copy or reports a clipboard error. Use the left-align icon beside Copy to format the active Svelte file with Prettier.
  Right-click files or tabs to rename or delete components. Renaming updates local imports in valid files.
  The Files pane keeps names on one line and shows the full name on hover when space runs out.
  Deletion requires confirmation, including from the × button. The editor protects `App.svelte`.
  The formatter loads on demand and runs in the browser. The toolbar shows the active file, a save indicator and a link
  back to the component when applicable. Reloading restores the current project. A new session starts with the original files.

### Fixed

- `Table`: with `sticky`, a table wider than its place no longer loses half of the way when it is scrolled sideways fast, by the wheel or by the bar at
  its bottom.

## [0.36.7] - 2026-12-28

### Fixed

- `Dropdown`, `Select`, `DatePicker`, `Tooltip` and everything else that opens a panel: in a sticky header the panel no longer jumps off its button for a
  frame at every step of the scroll.

## [0.36.6] - 2026-12-28

### Changed

- The checks on GitHub depend on what changed: a text no longer starts the browsers, and a change of the documentation site does not run the tests of the
  library. A release is always checked in full.

### Fixed

- `Dropdown`: a context menu moves with its element when the page, or a box around the element, scrolls. It stayed at its place on the screen. It closes when
  the point of the click goes out of view.
- Documentation site: the key `/`, which goes to the search, works in a Cyrillic layout too. In the editor of the playground it no longer takes the
  focus out of the code.

## [0.36.5] - 2026-12-27

### Changed

- `TimePicker`, `TimeRangePicker`: with 12 hours the field asks for the width of its longest time, so the half of the day is seen. A field with 24 hours is as
  wide as before.
- `SpaceCompact`: in a row that is not a `block`, a `Select` beside a date or time field is as wide as its content. The date or the time was cut.
- `TimePicker`, `TimeRangePicker`, `DatePicker`, `DateRangePicker`: Enter in the field no longer sends the form around. It opens the panel or takes what is
  typed; before, the same press opened the panel and sent the form, also with a text like "99". A submit button works as before.
- `TimePicker`, `TimeRangePicker`, `DatePicker` and `DateRangePicker` with a time: "Now" has zero in the parts smaller than the smallest column. With
  `format="HH:mm"` it gives 10:30:00, not 10:30:45, as the same time typed does.
- `TimeRangePicker`: "Now" keeps the date of an end that has one. It took today's date, and the start could end up years after the end. An empty end takes
  today, as before, unless the start would then stand on a later day than the end.
- `InputPassword`, `InputSearch`: with `allowClear`, the clear button and the button beside it are 24px apart from center to center (18px before), so a
  press beside the eye no longer empties the password. The clear button of every field stands 1px further from the text. The tokens did not change.
- `Input`, `InputTextArea`, `InputPassword`, `InputSearch`: a text past `count.max` sets `aria-invalid` without a visible count too. The look does not
  change: show the reason yourself, for example with `status` and a message.
- `Input`, `InputSearch`: with `variant="underlined"` the addons stand on the same bottom line as the field, without a box and a background, and no longer
  touch the text. `--ads-input-addon-bg` has no effect in this variant.

### Fixed

- Documentation site: the `Table` page has an example with a search of your own above the table, which goes back to the first page when the search changes.
- Documentation site: the code of an example opens over the blocks below it, like a list that drops down, and nothing on the page moves. One code is open
  at a time: another one closes it, and so does the focus or a link of the contents that goes to a block under it. Hide code no longer scrolls the page
  back to the example and no longer leaves the tooltip of the Show code button on the screen.
- Documentation site: it no longer says that the tests run only in Chromium (they run in Chromium, Firefox and WebKit), that `Drawer` and `Popover` are planned,
  or that the home page has a roadmap. The README links the pages of `Table`, `Tree` and `Empty` too.
- Documentation site: the list of the search in the header closes with a press outside it and when Tab leaves it. The query stays, and the list opens
  again when the field is pressed or gets the focus.
- Documentation site: the table of orders on the home page goes back to its first page when the search or the status changes.
- `Popover`, `Popconfirm`, `Tooltip`: in a card that opens on hover, an option of a `Select`, a day of a `DatePicker` or a button of a card opened from it can
  be reached with the mouse. Everything closed as soon as the pointer left the card. The same with a finger: the list closed right after the tap.
- `Tooltip`, `Popover`, `Popconfirm`, `Dropdown`: an `<svg>` can be the trigger. Nothing was shown, and nothing was said in the console.
- `Popover`, `Popconfirm`, `Tooltip`: with `trigger={['focus', 'click']}` a press opens the card. It opened and closed at once.
- A change of the theme of a `ConfigProvider` (`colorPrimary` and other tokens) no longer moves an open card, tip or list away from its trigger, and one that
  was closed keeps its layer, its shadow and its `zIndex`.
- `Menu`: a submenu in a popup stays when the application keeps its key in `openKeys`. A press outside or Escape hid it, while `openKeys` and
  `aria-expanded` said that it was open.
- `Select`, `DatePicker`, `TimePicker`: an editor with `contenteditable="plaintext-only"` in `popupRender` or `extraFooter` takes the focus.
- In an open shadow root a press in the panel of a `Select`, a `Popover` or another popup whose `container` is in that root is a press inside: it no longer
  closes the panel. Other behavior in a shadow root has not been checked.
- `Modal` and `Drawer`: the focus goes back to an `<svg>` with a `tabindex` that opened them.
- `TimeRangePicker`: an end dropped by the order of the two came back on today's date; it now keeps its own, and an empty end takes the date of the other.
- `TimeRangePicker`: two ends the wrong way round swap their times and keep their own days. They took each other's date.
- `TimeRangePicker`, `DateRangePicker`: a preset that a disabled end would put out of order is disabled. It emptied the other end.
- `TimeRangePicker`: `aria-required`, `aria-invalid` and `aria-describedby` (a `FormItem` gives them) go to both inputs, not to the group.
- `TimePicker`, `TimeRangePicker`, `DatePicker` and `DateRangePicker` with a time: a double click on a number no longer chooses another one.
- `TimeRangePicker`, `DateRangePicker` with a time: at the other end the arrows start from its own time, not from the number chosen for the first one.
- `TimeRangePicker` with `changeOnScroll`: a column still moving when the other end is asked no longer writes its number into that end.
- `TimePicker`, `TimeRangePicker`, `DatePicker`, `DateRangePicker`: without OK, Tab past an end of the panel takes what was typed. It was lost.
- `TimePicker`, `TimeRangePicker`, `DatePicker`, `DateRangePicker`: a `value` given from outside while a choice waits for OK is shown at once, and the choice
  goes on from it. The old choice stayed in the field, and OK put it on the old date. A text that is being typed stays.
- `TimePicker`, `TimeRangePicker`, `DatePicker`, `DateRangePicker`: OK and Enter no longer take the choice under a text that is not a value ("99", an empty
  field, a refused time). OK is off until the text reads or a number is chosen.
- The same four: in Safari the Enter that ends an input method composition no longer takes the typed text.
- The same four: a time with a word of the half of the day is read back in every language ("1:05 дня", "中午12:05").
- The same four: the clear button stands 1px further from the text, as in `Input`, and has a press area of 24px.
- The same four: `null` in `format`, `prefix`, `extraFooter`, `allowClear.clearIcon`, `presets`, `separator`, `allowEmpty`, `showTime` and `showTime.format` is
  as not given. Most of them threw an error.
- The same four: a time column stays where the user scrolled it when `disabledTime` changes. A limit that follows the clock put it back every time.
- `InputOTP`: Tab leaves an unfinished code. The cells past the first empty one are no Tab stops any more; before, the focus came back from them and the
  keyboard could not get out of the group.
- `InputOTP`: a character that the parent refuses (a function binding) leaves the focus in its cell, so the next one is typed there and not over the
  following character.
- `Input`, `InputSearch`, `InputPassword`, `InputTextArea`: in Safari the Enter that ends an IME composition no longer calls `onpressenter` or
  `onsearch`. In `InputOTP` the Backspace that ends one no longer removes the character of the cell before.
- `InputTextArea`: the clear button lies beside the scrollbar of a long text, not on it.
- `InputSearch`, `InputPassword`, `Input`, `InputTextArea`: `null` in `searchIcon`, `iconRender`, `clearIcon`, `visible`, the `size` of `InputSearch` and
  the keys of `count` is as not given. `searchIcon={null}` and `clearIcon: null` threw, and `count={{ max: null }}` marked every text as too long.
- `InputTextArea`: with `autoSize`, typing in a long text no longer scrolls the page or the box around the field.
- `InputSearch`: with an `addonBefore` and an `enterButton` the text of the button is no longer cut while the field has room, and the field has straight
  corners where it joins the button.
- `InputOTP`: in a required `FormItem` the cells are announced as required, not the group, which screen readers do not allow.
- `InputOTP`: every click on a cell selects its character. Safari dropped the selection on the first click and Chromium on the second one.
- `InputSearch`: a disabled field and its button have one line between them, not two.
- `InputTextArea`: in Safari an empty field with `autoSize` and a long placeholder is as high as the same text, 4px more than before.
- `InputOTP`: a click on its `<label for>`, or on the label of its `FormItem`, focuses the first empty cell. A text selected in the label stays selected.
- `InputTextArea`: with `autoSize`, the `height`, the `flex` and a `padding` with a variable in `styles.textarea` stay as you set them. The height was
  lost after a letter that did not change the measured one.
- `InputTextArea`: with `autoSize`, a change of the placeholder or of `allowClear` measures the height again. A line of the text could stay hidden.
- `InputOTP`: a character cannot be dragged into another cell with the mouse; that changed the code.
- `InputOTP`: when the application empties a wrong code, the focus goes from the last cell to the first one.
- `InputTextArea`: on a page drawn by a server the caret and the selection stay in a text nobody changed while the scripts start. The caret went to
  the end, and the next letter with it.

### Tests

- The browser tests that look at every page of the site open a page twice, not six times, and turn it into the other widths and themes. They
  wait until the page has come alive; in WebKit some checks read it before that. These tests take about half the time.
- `npm run test:affected`: a changed text of the site runs the tests of the pages that show it, not of the whole site; lint and the two type
  checks run side by side.
- CI divides the browser tests anew between the same number of jobs, so that they end closer together.

### Documentation

- The rules for AI assistants ask for a journal of the checks that failed their purpose: a test that was green and missed a fault, a check that did
  harm, a long run that could find nothing new. It is read before tests are written or run.
- The rules for AI assistants ask every fix to name the root of the fault first, to look for the same fault in the whole library, and to mend a
  shared cause in the shared code.
- The rules for AI assistants: a fault with a high harm is always in the first group of the queue (A), also when it is rare and seen at once, as it
  holds a release back. The places after it move (`A16 (H1 F3 S2 R1)` was B1), and the scenarios of the check in three views have the new ones.
- `TimePicker`, `DatePicker`: the pages say that Up and Down in a time column go to the number beside and Enter chooses it, what Enter does in the field, and
  what "Now" gives.
- The site: the title of an example that takes two lines no longer covers the first line of the description. It was seen on a phone and in two columns.
- The Space page: the controls named for `children` of `SpaceCompact` include `DatePicker`, `DateRangePicker`, `TimePicker` and `TimeRangePicker`, which join the block.
- `Input`: the names of the clear and show-password buttons follow the `locale` and are changed with `label`; the search button has no
  such option, as the page had said.
- `Input`: with a plain `value` and props from an object (`{...rest}`), a change of any key of the object replaces the typed text; hold
  the text with `bind:value`.
- `InputOTP`: the page says that the names of the cells are in English whatever the `locale` is. It called a translation planned.

## [0.36.4] - 2026-12-26

### Changed

- `Select`: in `tags`, Enter chooses the option whose text differs from the typed one only in the case of its letters, as a separator did: `beta` chooses
  `Beta`. An exact match comes first, for a separator too. A tag that differs from an option only in the case can no longer be typed: add it to `options`.
- `Select`: a long value or placeholder of a single field no longer widens the field in a flex row, a grid column or a table cell, where the page could
  scroll sideways. The text asks for at most 10em and is cut with an ellipsis; set a width with `style` or `class` for more.
- `Select`: on a low screen the list is only as high as the room beside its field (not under 120px), and scrolls. In a `Modal` or a `Drawer` on a phone
  held sideways the last options were past the edge and could not be reached. The highlighted option stays in view when the open list gets lower.

### Fixed

- `Select`: text typed into the search before the scripts of the page ran is no longer lost. `DatePicker`, `DateRangePicker`, `TimePicker`,
  `TimeRangePicker` and `Pagination` keep what was typed too, and `Radio` and `RadioButton` keep the choice.
- `Select`: the selected option is in view each time the list opens, not only the first time. The columns of `TimePicker`, `TimeRangePicker` and of a
  `DatePicker` or `DateRangePicker` with a time stand at the chosen time on every opening too.
- `Select`: options that come while the list is open are highlighted, so Enter chooses one. Nothing was highlighted before.
- `Select`: the highlight is seen on a selected option too, so it is clear which one Enter acts on.
- `Select`: when an input in `popupRender` has the focus, a choice or Escape gives it back to the field. It was lost and `onblur` was called.
- `Select`: a click on the label of a `FormItem` focuses a field without a search too. A click on a link or a button inside a label leaves the focus
  there.
- `Select`: `null` in `options` and in other props that an application fills later is as not given. It threw, and `maxCount={null}` let nothing be chosen.
- `Select`: a search with no match no longer throws when `popupRender` does not draw the list.
- `Select`: in Safari the highlight moved with the arrow keys no longer jumps back to the option under a resting pointer.
- `Select`: in Safari the Enter that ends an IME composition no longer chooses an option.
- `Select`: a `tokenSeparators` character typed inside an IME composition no longer splits it into tags; the text is split when the composition ends.
- `Select`: `oncompositionstart` and `oncompositionend` are called.
- `Select`: in high contrast mode the text of the highlighted option is seen in Chromium browsers, also a text that an application colors in
  `optionRender`; only the selected option has the bar, and a disabled field is gray.
- `Select`: a small field with tags and a `prefix` is 24px high, as without the `prefix`.
- `Select`: a field with tags and `width: auto` no longer wraps a tag to a second row for want of one pixel.
- `Select`: choosing the longest option no longer makes the list wider.
- `Message`: in Safari the icons of a pile are whole after it has opened.
- `Pagination`: in the dark theme the disabled fields and the disabled button of the quick jumper have the dim border of a disabled field, as the size
  changer beside them does.

### Documentation

- A component page opens as fast from any page of the site (another component, the home page, the documentation, the playground) as from the
  catalogue: the address and the heading change at once. The site waited for all the code of the page first, long for a heavy one such as `Table`.
- Back and Forward to and from a component page return to the place where the page was left.
- A move from one component page to another shows the top of the new page at once. In Chromium and Firefox the page slid there, and Back in the
  middle of the slide returned a few pixels away from the place that was left.
- The rules for AI assistants say what is tested first: four marks, for the harm of a fault, how often users come to it, whether anyone would
  notice it and how easy it is to repeat, give it a place from A1 to D6. Each new scenario of the check in three views has such a place with its
  marks (`Place` in `cases.md`, as `A7 (H1 F2 S1 R1)`); `npm run check:docs` asks for it and compares the place with the marks. The scenarios
  written before are rated one by one.
- `Pagination`: the page and the README say that the `locale` of a `ConfigProvider` sets the language. They said there was no global setting.
- `Message`: the page and the README say the same about the language, and the page names `Modal` and `Notification`, which it called planned.
- `Radio`: the heights of the button style on a screen narrower than 400px are given: 36, 28 and 24px.

## [0.36.3] - 2026-12-25

### Changed

- `Table`: a `pagination.total` that is not larger than the data does not count, also while a filter leaves fewer records. The table showed the same
  rows on several pages, an empty last page, or no way to the records after `total`. A larger `total` still means that the data is the page of a server.
- `Table`: with `checkStrictly: false` and a filter, the box of the header, the box of a parent and a Shift range select the records in sight only;
  what the filter hides stays as it was. A hidden child was selected too and could not be taken back.
- `Table`: a table with `sticky` that is wider than its place scrolls by itself, as with `scroll.x`; the whole page scrolled sideways on a phone. With a
  summary fixed at the bottom, or a sticky table in an open row, give it `scroll.x`.

### Fixed

- `Table`: a page, page size, sort, filter, selection, expansion or column width that the app gives back to an earlier value is shown again.
  After the user had changed it, the table stayed on the user's value.
- `Table`: a `sortOrder` the app gives takes the place of an earlier sort of another column. Both headers were shown as sorted.
- `Table`: of two columns with one `dataIndex`, the first of them hidden, the one in sight sorts and filters.
- `Table`: a `rowKey` that uses the index works with pages and sorting: the index is the place of the record in `dataSource`. The second page
  repeated the first one, or threw. Records with one key are each drawn with their own data.
- `Table`: tree data made of objects of a class with `$state` fields is no longer empty after a sort or a filter.
- `Table`: "Invert current page" with `checkStrictly: false` inverts the records without children, and does not select everything.
- `Table`: in a filter tree with a search, a choice and "Select all items" touch only the values the search shows. The parent of a found value and the
  hidden values were chosen too.
- `Table`: a filter panel that the app opens or keeps open shows the applied values, also those the app gives after a press outside or Escape.
  Closing an untouched panel no longer drops a value the app gave meanwhile.
- `Table`: in a disabled `Form` or `ConfigProvider` the box in the header and the menu of `selections` are disabled as the rows are.
- `Table`: with `expandedRowRender`, records that have `children` get one expand button, not two, and the children take no part in the selection.
- `Table`: fixed columns and a header of several rows stand in their places in a `Modal` that opens with an animation.
- `Table`: `TableSummary fixed="top"` stands under the header when the body scrolls, and several fixed rows no longer lie on each other.
- `Table`: the focus is seen on every side of a table that scrolls, and a control reached by the keyboard is no longer hidden under the header, a fixed
  summary or a fixed column. `scrollTo` stops a row beside them, not under them.
- `Table`: a table inside an open row no longer takes the lines, hover, shadows and header position of the table around it. `scrollTo` and the kept
  focus of a virtual table no longer mistake its rows for their own.
- `Table`: with `ellipsis`, the title of a header ends with "…" before the sort and filter icons, and the text of `customRender` is the title of a
  cut cell.
- `Table`: the resize handle can be pressed on its whole width, also with `ellipsis`, in a header that stays (`sticky`, `scroll.y`) and in fixed
  columns. The next cell covered half of it.
- `Table`: a long value in a filter menu ends with "…" and has its full text as a title.
- `Table`: on a phone "No data", `locale.emptyText` and `error` are in sight in a table wider than the screen. `locale.emptyText` has a color that can
  be read.
- `Table`: `virtual` with `forceRender` leaves no blank places, and `scrollTo` with `align: 'center'` puts the row in the middle.
- `Table`: `components.table` gets the id, size and row count of the table, so `scroll.x`, fixed columns and `virtual` work with it.
- `Table`: `colSpan` and `rowSpan` from `onHeaderCell`, `title` and `scope` from `onCell`, `hidden` and `responsive` in `column`, and
  `filterDropdownProps.container` take effect.
- `Table`: `onresizecolumn` is not called when the width stays the same. The handle of the last column no longer makes the table scroll.
- `Table`: a scroll area is named by the title of the table; a screen reader was given the text of every cell.
- `Table`: right to left, the filter icon no longer lies on the sort arrows; the shadows of fixed columns turn when `dir` changes on the page.
- `Table`: a header with a checkbox is as high as one without it, and boxes stand in the middle of the line at any font size.
- `Table`: in high contrast mode the focus of a resize handle is seen, and a selected row can be read under the pointer.
- `Table`: `null` in `dataSource`, `loading`, `error`, `title`, `footer`, `sticky`, `sortDirections` or `showSorterTooltip` is as not given. The
  table threw.
- `Table`: on a narrow screen the resize handle tells the width that is drawn and starts from it, and the column gets the width asked for. A width the
  app rounds in `onresizecolumn` counts as well. The second fixed column stays beside the first one that is resized.
- `Table`: a header moved by hand (`sticky` with `scroll.x`) stands inside the border and the padding of the box that scrolls, and follows a box in a
  shadow root or one that begins to scroll later.
- `Table`: in forced colors the links and the Typography text of a selected row can be read.
- `Table`: the bar at the bottom of a `sticky` table is as long as the table after a column was made wider. It kept its old length and pulled the table
  back, so the last columns were out of reach.
- `Table`: on a phone `scrollTo` of a `virtual` table stops exactly at the row. It stopped up to 4 px beside it, because the height of a row was
  taken as a whole number.
- `Table`, `VirtualList`: a virtual list scrolled before the scripts of the page ran shows the rows of that place. It was blank until the next scroll.
- `Table`: a `sortOrder` or `defaultSortOrder` that is not `ascend`, `descend` or `null` sorts nothing, with a warning while developing. The column
  looked sorted, and the sort of another column was lost.
- `Table`: with an empty `sortDirections` the hint "Click to cancel sorting" no longer appears on a column that is not sorted.
- `Table`: a `sortIcon` that is a text is seen, in the size of the carets. Its size was 0.
- `Table`: without rows, a table as wide as its content keeps `locale.emptyText` on one line and grows with a longer text.
- Documentation site: Back from a component returns to the same place of the catalogue at once. The page slid there, and in Firefox a click on a card
  during that time was lost. The search field takes the focus only when it is in sight.

### Tests

- A browser test that passes only when it is run again now makes the CI red. Before, the second run hid it.
- `Tag`, `Badge` and `ConfigProvider` have checks of their own on the lowest supported browser versions. Before, only their CSS was read there.

### Documentation

- The rules for AI assistants ask more of the tests: the exact result and not only a count, a test for each pair of functions that
  change the same thing, and a value changed in turn by the app and by the user. A new component with logic also passes mutation
  testing, and the names of its tests start with the number of the item of the specification.
- The rules for AI assistants say how the cases of the tests are chosen, for every component: groups of values, boundaries, pairs of props,
  decision tables and changes of state. The specification records them in a section `Test design`. The components that are ready follow one by one.
  How deep a component and each of its functions are tested follows the risk: how likely a fault is, and how much harm it does.
- `Checkbox`, `Select`, `Switch` and the popup primitive have a quality matrix in their specifications, so every specification has one. The
  rows of the browsers name the test of the component, not the command that runs all of them.
- `Table`: how an app refuses a change (`page = next; await tick(); page = 1`), `aria-sort` on each sorted header, and that the level of tree data is not
  told to a screen reader.
- `ConfigProvider`: `virtual` is about Tree; a `Table` is virtual only by its own prop.
- `Table`: on a phone the links of the Basic example begin at the start of the cell when they take two lines.

## [0.36.2] - 2026-12-24

### Fixed

- `Input`, `InputPassword`, `InputSearch`, `InputTextArea`, `InputOTP`: a text typed into a server-rendered page before its scripts have run is
  kept and reaches `value` and `onchange`. It was lost.
- `Checkbox`, `CheckboxGroup`: the same for a box checked before the scripts have run.
- `Popover`: an element with `autofocus` no longer takes the focus when the card opens by hover, by focus or by the parent. In Safari
  it took it even from a field you were typing in. A press on the trigger still moves the focus to it.
- `Notification`: a pile taller than the window that opens at a bottom place shows the newest notification, not the oldest ones, so it stays under the
  pointer and the focused button stays in view. In Safari such a list scrolls by the wheel, and the icons of an open pile are not cut.
- `Modal`: without a `title` the first line of the content no longer runs under the close button. A short first line does not move, but
  such a dialog is 6 px higher (14 px on a phone); a field or a picture as wide as the dialog starts under the button.

## [0.36.1] - 2026-12-24

### Fixed

- `Menu`: the server HTML of a horizontal menu no longer holds a NUL character, which HTML does not allow. The menu itself worked.
- `Table`: the same in the HTML of an expanded row and of rows with one key.

### Tests

- The browser tests of the library open stands that are built once for a run, not the development server, which sent every module
  as a request of its own on every page. The tests are the same and take about half the time. A server that already runs on the
  port is used only with `E2E_REUSE=1`.

## [0.36.0] - 2026-12-24

### Added

- `Button`: `focus()` and `blur()`; `classNames` and `styles` for the parts `root`, `icon`, `content` and `loadingIcon`; an icon
  of your own while loading, `loading={{ icon }}`, where `delay` is now optional. `ConfigProvider`: the `button` key takes
  `classNames`, `styles` and `loadingIcon`.
- `Button`: `color` (`default`, `primary`, `danger` and the 13 preset colors) and `variant` (`outlined`, `dashed`, `solid`, `filled`,
  `text`, `link`). `type` and `danger` stay as short names for the common pairs. The `button` key of `ConfigProvider` takes both.
  New tokens `--ads-button-<color>-…`; every text reaches 4.5:1 in the dark theme and with `tokens-accessible.css`.
- `Button`: a text color of your own by the CSS variables `--ads-button-color`, `--ads-button-color-hover` and
  `--ads-button-color-active`.

### Changed

- `Button`: while loading, the spinner takes the place of the icon instead of standing beside it, so a button with an icon keeps
  its width. The spinner is 14 px wide with its border (it was 18 px), and it follows `iconPlacement`.
- `Button`: the border of a default or dashed `danger` button is red at rest (it was gray until the pointer came), and a `text`
  button with `danger` gets a light red background under the pointer instead of a gray one.

### Fixed

- `Button` in forced colors (Windows High Contrast): the turning of the spinner can be seen, and a disabled link looks disabled.

### Tests

- A component is described once, in `tests/componentRegistry.ts`, for the tests of the common props and of `ConfigProvider`;
  it used to have rows in up to four tables and in the lists of exceptions. The checks are the same.

## [0.35.4] - 2026-12-24

### Changed

- `Pagination`: a row that does not fit goes to a second line instead of leaving its place.
- `Tooltip`, `Popover`, `Popconfirm`: with no room at the left or the right the panel goes above or below its trigger,
  and an aligned one (`bottomRight`) is moved into the window. It no longer leaves the screen or covers the trigger while
  another side has room.
- `Menu`: a submenu with no room on either side stays inside the window at any width, over its title; it used to do so
  only below 400 px. The same for the "…" popup and the tips of a collapsed menu.

### Fixed

- `Menu`: a horizontal menu in a flex row folds only the entries that do not fit and shows them again when there is room.
  It used to shrink to "…" and stay so.
- `Menu`: a submenu that lies over its title no longer opens and closes again and again under a resting mouse, and a
  press on the title no longer chooses the item that has just appeared under the mouse.
- `TimePicker`, `TimeRangePicker`, `DatePicker`, `DateRangePicker`: a `locale` that is not a language package (`null` while
  it loads, `{}`) no longer stops the page in production, where the default language is used; in development the error
  names the prop.
- `Select`, `DatePicker`, `TimePicker`, `Tooltip`, `Popover`, `Popconfirm`, `Dropdown`, `Menu` and `Tabs`: a panel whose
  `container` is a box with `overflow` stays inside what the box shows. It flips and shifts at the edges of the box, not only of
  the window, is not wider than the box when its content allows, and follows the box when it scrolls or changes its size. A
  panel higher than the box is still cut. Panels in the body are placed as before.

## [0.35.3] - 2026-12-24

### Fixed

- `Tooltip`, `Popover`, `Popconfirm` and `Dropdown`: `arrow={null}` no longer stops the page with an error.
- `Checkbox`, `Radio`, `RadioButton` and their groups: a word longer than the place breaks instead of widening the page.
- `RadioButton`: the text of the chosen button can be read in forced colors (Windows High Contrast).
- `Button`: a round button that loads shows the spinner in place of its icon, not beside it.
- `Drawer`: a long `extra` leaves room for the title and a long word in `footer` breaks; a `maxSize` of 0 or less is
  ignored, so the panel cannot be dragged away; a `size` number that is not above 0 throws while developing and means the
  default in production; a `container` text that is no selector means the body in production.
- `Notification`: a long word in `actions` breaks inside the card.
- `Pagination`: a long `showTotal` wraps instead of widening the page.
- `Space`: a vertical or wrapping block is never wider than its place; `SpaceCompact` counts its own padding in its width.
- `Spin`: a word longer than the place breaks in `description`.
- `Tag`: with `color="transparent"` or `currentColor` the text can be read; the default colors stay.
- `TimePicker` and the time columns of `DatePicker`: a long content of `cellRender` stays in its row; it lay over the others.
- `Typography`: a long `symbol` of a cut text wraps.

### Documentation

- Every component of the library now has a record of its check in three views (`specs/three-views/`).
- Examples: the Grid playground keeps twelve columns on a phone, the TimePicker panel example counts "1 time", and every panel
  of the Drawer size example can be read on a phone; the day names of the Checkbox layout and the columns of the responsive
  Grid hold their text.

## [0.35.2] - 2026-12-24

### Fixed

- `InputOTP`: a code typed over an old one is right when a digit is the same in the same place; the focus stayed in that
  cell before, and 1956 over 1234 gave 9564.
- `InputOTP`: the spaces and hyphens of a pasted or autofilled code ("123 456", "123-456") are dropped instead of taking
  cells.
- `InputOTP`: beside a label in a flex row the cells shrink instead of going past its end; a long `separator` text is cut.
- `Input`, `InputTextArea`, `InputPassword`, `InputSearch`, `InputOTP`: a focused field with a `status` draws the focus
  outline; its border keeps the color of the status, so the focus was hardly seen.
- `Input` and the fields built on it: a long text in `prefix`, `suffix`, an addon, the count, the clear or search icon or the
  search button ends with an ellipsis and leaves room for the text of the field, instead of going past the field.
- `InputPassword`, `InputSearch`: there is a gap between a text `suffix` and the button after it, as after a snippet.
- `Input`, `InputTextArea`: the count keeps its order ("3 / 20") in a right-to-left page.
- `InputTextArea`: a disabled area has no resize handle.
- `Select`: a focused field with a `status` draws the focus outline on every variant.
- `Select`: a long text in `prefix`, `suffix`, `loadingIcon`, `allowClear.clearIcon`, `removeIcon` or `menuItemSelectedIcon` ends
  with an ellipsis and leaves room for the value.
- `Select`: a long search text in `multiple` and `tags` stays in the field instead of widening the page.
- `Select`: no empty row under the tags when they fill the last one and nothing is typed.
- `Select`, `DatePicker`: the tags of a small field do not cut the tails of the letters.
- `Select`: the ellipsis of a long placeholder has the color of the placeholder.
- `Select`: a `listHeight` that is not above 0 (the list could not be seen) and a negative `maxTagTextLength` (it cut the last
  letter) throw while developing; in production they mean 256 and "not cut".
- `DatePicker`, `DateRangePicker`: an invalid `Date` in `pickerValue`, `showTime.defaultOpenValue` or `presets` is ignored; it raised an
  error or became the value. A quick choice with such a date is disabled (`TimeRangePicker` too).
- `DateRangePicker`, `TimeRangePicker`: one disabled end is gray.
- `DatePicker`, `DateRangePicker`, `TimePicker`, `TimeRangePicker`: a focused field with a `status` draws the focus outline.
- The same four: a long text in `prefix`, `suffix`, `separator` or `allowClear.clearIcon` ends with an ellipsis and leaves room for
  the date, instead of going past the field.
- `DatePicker`: no empty row under the tags of `multiple` when they fill the last one and nothing is typed.
- `DatePicker`, `Select`: a tag of `tagRender` wider than the field is cut at its end.
- `DatePicker`, `DateRangePicker`: many `presets` scroll beside the calendar instead of making the panel higher than the screen.
- `DatePicker`, `DateRangePicker`: long texts keep to the panel: `cellRender` to its cell, `extraFooter`, the names of a locale, the
  buttons "Now" and OK and a text in place of an arrow.
- `DatePicker`, `DateRangePicker`: another `picker` shows its panel at once, also while the panel is open.
- `DatePicker`, `DateRangePicker`: an empty `format` means the default; the field showed `2026-06-03T00:00:00+06:00`.
- `TimePicker`, `TimeRangePicker`: an empty `format` means the default, and an invalid `Date` in `defaultOpenValue` is ignored.
- `DateRangePicker`, `TimeRangePicker`: in a right-to-left page a text as `separator` is no longer mirrored; the arrow still is. An
  arrow of your own, a snippet, has to point the right way itself.
- The steps of a time are whole numbers: `minuteStep: 1.5` offered the minute "1.5".
- `DatePicker` and the others beside an `Input` in a `SpaceCompact`: the date is not cut.
- `Form`: a long label ends with an ellipsis and keeps its star, `(optional)`, help icon and colon; in an inline form it leaves room for
  the field.
- `Form`: a word longer than its column breaks in a message, `help`, `extra` and a label above its field, instead of widening the page.
- `Form`: with `labelWrap` the mark `(optional)` is not broken into letters, and a long text as `tooltip.icon` is cut.
- `Form`: a failed submit goes to the first wrong field that can be seen, not to a hidden one, and shows it with its label and message.
- `Form`: on a screen narrower than 400px a message of one line no longer moves the form (`--ads-form-item-margin-bottom` is 20px there).
- `Form`: there is room between the lines of an inline form and after the label of a vertical item in it; with `size="large"` the
  label stands on the line of its field.
- `Form`: an empty `message` gives the generated text, an empty `help` takes no line, an empty `tooltip` draws no icon.
- `Form`, `FormItem`: an unknown `validateStatus` or `labelAlign` throws while developing; in production it means none and `end`.
- `Button`: a text longer than the room is cut with an ellipsis inside the button instead of widening the page.
- `Menu`: a long text in `extra`, `icon`, `expandIcon`, `overflowedIndicator` or a group title is cut and the label keeps its room; a
  popup is never wider than the screen, and one with more rows than fit scrolls inside it.
- `Menu`: the indent of a deep level leaves room for the label; a negative `inlineIndent` or `NaN` throws while developing and means
  24 in production.
- `Menu`: the arrow keys do not open a disabled submenu that got the focus from the mouse; a `title` of spaces shows no empty tip.
- `Modal`: long buttons wrap instead of leaving the dialog, a long title ends before the close button, and a long text as the `icon` of
  a static dialog is cut.
- `Modal`: a `width` of 0, a negative one or `NaN` throws while developing and means the default in production.
- `Popover`, `Tooltip`: `color="transparent"` and `color="currentColor"` leave the default colors; the text could not be read.
- `Tree`: a long text as an `icon` is cut and leaves room for the title.
- `DirectoryTree`: the focused node has an outline in forced colors.
- `Table`: a `scroll` size of 0, a negative one or `NaN` is ignored, with a warning while developing; it hid the rows or columns.
- `Table`: `NaN` in `pagination` (`current`, `pageSize`, their defaults, `total`) means the default instead of an empty table.
- `Table`: a long word in `title` or `footer` wraps, and long texts of the buttons of a filter stay in its panel.

### Added

- `locale` of `ConfigProvider`: `select.remove` and `select.resultsText`, the name of the remove button of a tag and the number of
  matches that a screen reader says. They were always English.

### Changed

- Releases: the publish workflow no longer repeats the lint, type and unit checks that CI has passed for the same commit, and starts
  the screen reader tests next to CI when the commit has no run of them. Every check is still required before a version goes to npm.

### Documentation

- Input page: long output wraps in the examples, Reset also empties the age, "1 word" is singular, the heights on a screen
  narrower than 400px are given, and the text on addons names `SpaceCompact`.
- Select page: the built-in texts are translated by `locale`, the heights on a screen narrower than 400px are given, and the empty
  fields of the examples have a placeholder.
- DatePicker and TimePicker pages: the heights on a screen narrower than 400px are given, and the long date of an example can be read.
- Form page: the messages of an example give the number of the field, and `{null}` and `{false}` are shown where they were lost.
- The Drawer page has an example with a field below a long list: Shift+Tab from the close button goes to the field and shows it.

## [0.35.1] - 2026-12-23

### Fixed

- `Modal` and `Drawer`: when Tab or Shift+Tab goes around the end, or comes in after a press on the mask, the element that takes focus
  is scrolled into view. With content taller than the window focus went to an element off the screen.
- `Modal`: in a narrow window with a scrollbar that takes room, the card no longer goes under the scrollbar and has equal margins on both sides.

## [0.35.0] - 2026-12-23

### Added

- `Alert`: a box in the page that reports success, information, a warning or an error. `title` and `description`,
  `showIcon` with an `icon` of your own, `action` for buttons, `banner` for a strip at the top of a page,
  `variant="filled"` without a border. `closable` shows a close button (`closeIcon`, `disabled`, `aria-label`);
  `onclose` can keep the alert with `event.preventDefault()`, `onafterclose` runs once it is gone. An error and a warning
  are announced at once (`role="alert"`), success and information politely (`role="status"`), each with a hidden type
  word that `labels` or the language of ConfigProvider translates. The key `alert` of ConfigProvider sets the look, the
  close button and the icons of the types. Unlike Ant Design the icon, the buttons and the cross stand at the first line
  of a long title.
- `AlertErrorBoundary`: shows an error alert in place of content that fails while it is drawn; the rest of the page keeps
  working. `title`, `description` and `onerror`. The stack of the error is shown only outside production, one line per
  call in a box that scrolls.

## [0.34.1] - 2026-12-23

### Fixed

- Button: the focus ring has the color and the gap of the shared focus tokens again, like the other components.

### Documentation

- Two examples of the Form page show only the code an application needs.
- Hide code gives the focus back to the Show code button at once, not when the panel has closed.

## [0.34.0] - 2026-12-23

### Added

- `ConfigProvider`: settings for every component inside it. `locale` translates the built-in texts of all components
  (the packages `svelte-ant-design/locales/en`, `ru` and `zh-cn`, which a DatePicker took before, now hold the texts of
  every component); `direction` sets `dir` also on popups, dialogs and notices moved to the end of the page;
  `componentSize`, `componentDisabled` and `variant` give the defaults of the fields; `theme` takes the seed tokens
  `colorPrimary`, `colorError`, `colorLink`, `borderRadius`, `fontSize`, `fontFamily`, `controlHeight` and `motion`, and
  `algorithm: 'dark'` for a dark part of a light page; `container`, `renderEmpty`, `virtual` and `popupMatchSelectWidth`;
  one key per component (`button`, `tag`, `modal`, …) with its `class`, `style`, `classNames`, `styles` and the defaults
  of some props. Providers nest. `getConfig()` reads the settings in force. `modal.*`, `message.*` and `notification.*`
  with no host take the settings of the outermost provider. Unlike Ant Design the provider draws a wrapper with
  `display: contents`, which carries the direction and the theme.
  Nested providers preserve inherited form validation messages by rule. In production, invalid theme tokens,
  algorithms, disabled and virtualization flags and popup widths fall back to the inherited settings.
- `tokens.css` and `tokens-accessible.css` declare the tokens again on the wrapper of a theme (`[data-ads-theme]`), so
  that a token derived from another follows the theme there. The selectors that existed keep their meaning.

### Changed

- `Form`: `disabled`, `size` and `variant` now reach every field of the library inside the form by themselves, as from a
  ConfigProvider; a field's own prop wins, and `field.disabled`, `field.size` and `field.variant` still give them to a
  field of your own.
- The defaults of `disabled`, `size`, `variant`, `locale` and of the props a ConfigProvider key can give are now "unset"
  in the components; with no provider the components draw and say what they did before.

### Fixed

- `TimePicker` and the time of `DatePicker` with `changeOnScroll`: a column turned by the wheel chose nothing when the
  browser applied the scroll more than 150 ms after the turn (a busy page, WebKit). The wait now goes on for that scroll,
  up to a second.

- `Input`, `InputTextArea`, `Select`, `DatePicker` and `TimePicker`: the placeholder of a disabled field is grey like its
  text. In the dark theme, and with `tokens-accessible.css`, it kept the bright color of an enabled field, so an empty
  disabled field looked usable.

### Documentation

- The rules of the project ask a new component to take the settings of ConfigProvider: its size, `disabled` and
  `variant`, a key of its own, a section of the language packages, the direction and theme of what it moves to the end of
  the page, and its rows in the shared tests; what it does not take is written in its specification.

## [0.33.1] - 2026-12-22

### Fixed

- Button keeps its resting colors when focused by keyboard. The focus ring sits closer to the button
  and stays visible when the pointer hovers over it.

### Documentation

- A popup example responds to the first hover even when the pointer reaches it before the scroll observer runs.
- Long translated component headings wrap on narrow screens. Examples that need JavaScript to link
  labels to custom controls now initialize without waiting for a scroll.
- Opening any component from the catalogue updates the URL and introduction immediately, keeps the
  header and menu in place, and loads the prerendered article separately. Examples become interactive near the
  viewport. The copy, playground and source icons stay in place and work while the application loads.
- Component pages highlight source code on first reveal and render nearby examples first during navigation.
  New pages open at their destination without scrolling up from the previous page.
  Slower transitions show a progress bar and a spinner below the component introduction.
- Example code panels now expand and collapse smoothly and respect reduced motion.
  Tab reaches Hide code and Edit code before the code block, which only takes focus when lines overflow horizontally.
- On the home page, Get Started opens the component catalogue and Installation opens the setup guide.
  The introduction now links to the Ant Design design language.

## [0.33.0] - 2026-12-18

### Added

- `Divider`: a line between parts of a page, across the width with an optional title at the start, in the center or at the
  end, or short and vertical between inline items; solid, dashed or dotted, with three sizes of space. Unlike Ant Design a
  line with a title has no `separator` role, so a heading or a link in the title keeps its own; a vertical line is a
  `<span>` that may stand inside a paragraph, says `aria-orientation="vertical"` and stays in the middle of a row of
  actions built as a flex row; the deprecated `orientationMargin` is the token `--ads-divider-orientation-margin`; in
  forced colors the line stays visible in WebKit too.

## [0.32.0] - 2026-12-18

### Added

- `Card` with `CardMeta` and `CardGrid`: a frame around the content of one subject, with a header, a picture, a row of actions,
  tabs in the header (`tabList`, also closable ones), cells, a skeleton while the content loads and a look for a card inside another one. Unlike Ant
  Design a picture of any kind is cut to the corners, a long corner of the header wraps, a title given as a snippet is not cut,
  a raised card is seen in the dark theme, the actions of a stretched card stand at its bottom, and with tabs the body is their
  panel for a screen reader.

### Fixed

- `Tabs`: in Firefox a bar with too many tabs was a stop of the `Tab` key of its own, with a focus ring around all of it.

### Documentation

- The code of the examples and of the README files puts every attribute of a tag that does not fit in a line of 100
  characters on a line of its own; a test holds it.

## [0.31.0] - 2026-12-17

### Added

- `Tabs` with `TabPane`: one of several panels in the same place. The tabs are written as markup or as an array (`items`), as a
  line, as cards or as cards that can be closed and added, at any side of the panel. A bar with too many tabs scrolls with a
  wheel or a finger, and its "…" button lists the hidden ones, on a phone too. Unlike Ant Design the list of tabs holds only
  tabs for a screen reader, `tabBarStyle` can take the gray line away, and a closed tab hands the focus to its neighbor.

## [0.30.0] - 2026-12-17

### Added

- `Skeleton`: a gray outline of the content that is still loading, with a title, lines of text and an avatar, whose sizes and
  widths are set in `avatar`, `title` and `paragraph`. `loading={false}` shows the content in its place, `active` runs a light
  over the shapes. Separate shapes: `SkeletonButton`, `SkeletonInput`, `SkeletonAvatar`, `SkeletonImage` and `SkeletonNode`
  for a box of any size. They have the height and the corners of our `Button` and `Input`, so nothing moves when the
  control comes. Unlike Ant Design a skeleton gives a screen reader no empty heading and list, its light stops with reduced
  motion, and it is visible in high contrast.

## [0.29.2] - 2026-12-17

### Fixed

- `Badge`: with a `title` of spaces only a screen reader got the spaces in place of the number; now the number is read, as
  with an empty `title`, and there is no empty tooltip.

### Documentation

- The check in three views leaves nothing to be done by hand but the looking. A scenario with a value that no example has
  keeps its code in `steps.mjs` and runs in the playground of the site, in forced colors too when it asks. The script
  writes `ok` after a run that passed, with the code it passed on, and `npm run check:docs` fails when that code has changed
  since. Every property and method that shows something has an edge scenario of its own; a text, a color and a number are
  tried with the values that break their kind (empty, spaces only, long, right-to-left; unknown, transparent,
  `currentColor`; zero, negative, huge), and the code of the scenario must hold them. Both scripts name the pictures that
  differ from the last run.
- One test holds `class`, `style`, `classNames`, `styles` and the native attributes of every component: empty values add
  nothing, nothing stays of the ones taken away, and the named part wins over `style`.

## [0.29.1] - 2026-12-16

### Fixed

- `BadgeRibbon`: a `text` of spaces only drew an empty ribbon; now there is none, as without a `text`.
- `Badge`, `BadgeRibbon`: `color="transparent"` drew white text with no fill under it, which is not seen on a light page;
  now it keeps the default look, as `currentColor` does.

### Documentation

- The code of every example and of the README files puts a tag that stands inside another tag or block on a line of its
  own; a link in a sentence stays in its line. The examples draw the same as before. A test holds it and names the file
  and the line.
- The playground: an edit of the `<style>` of an example had no effect; now it is drawn at once.
- Every page of the site is checked on the screen of a tablet (768 px) too, in Chromium: no error, no accessibility
  violation and no scroll sideways. Before, whole pages were checked at 390, 1100 and 1440 px.
- CI runs the browser tests of the site in more parts: Chromium in two instead of one, Firefox and WebKit in three instead
  of two. On a slower GitHub runner the longest parts came within one to five minutes of the time limit of their jobs.

## [0.29.0] - 2026-12-16

### Added

- `Badge`: a number or a dot on the corner of an element, or, without children, in a line of text. `count` (a number, a
  text or a snippet), `overflowCount`, `showZero`, `dot`, `status` with a `text`, `color` (the 13 presets or any CSS
  color), `size`, `offset`, `title`, `classNames` and `styles` for `root` and `indicator`. The digits that change roll,
  the mark grows and shrinks, and the element under it does not move; nothing moves on the first render or with reduced
  motion. In RTL the mark goes to the other corner and the number keeps its order. A screen reader reads the whole
  number once, or the `title` in its place. The text on a fill is white, and black where white is below 3:1 (Ant Design
  always writes white).
- `BadgeRibbon`: a strip with a short text on the corner of a card, with `text`, `color`, `placement`, `classNames` and
  `styles` for `root`, `indicator` and `content`. A long text ends with an ellipsis.
- Tokens `--ads-badge-*` in both themes; with `tokens-accessible.css` and in the dark theme every text on a preset
  reaches 4.5:1. Not checked with a screen reader.

### Documentation

- The code of a new example puts a tag that stands inside another tag or block on a line of its own, and sets only the
  properties the example shows or needs. The examples made before this are not changed yet.

## [0.28.0] - 2026-12-16

### Changed

- **Breaking: names that had another form than the rest of the library**, changed now because after 1.0 a name changes
  only in a major version. What to replace:

  | Where | Was | Is |
  | --- | --- | --- |
  | `Tag` | `onClose` | `onclose` |
  | `CheckableTag`, `CheckableTagGroup` | `onChange` | `onchange` |
  | `Table`, the argument of the `filterDropdown` snippet | `visible` | `open` |
  | Tokens of `Space` | `--ads-space-gap-small`, `-medium`, `-large` | `--ads-space-gap-sm`, `-md`, `-lg` |
  | Token of `Drawer` | `--ads-drawer-size-large` | `--ads-drawer-size-lg` |
  | Types of `Input` | `AllowClearConfig`, `CountConfig`, `CountInfo` | `InputAllowClear`, `InputCountConfig`, `InputCountInfo` |
  | Type of `Notification` (`data-*` and `aria-*` of the box) | `NotificationProps` | `NotificationAttributes` |
  | Types of the named parts | `ModalPart`, `DrawerPart`, `SpacePart` | `ModalSemanticName`, `DrawerSemanticName`, `SpaceSemanticName` |

- **Breaking:** `Input` (with `InputSearch`, `InputPassword`, `InputTextArea` and `InputOTP`), `Select`, `DatePicker`,
  `TimePicker` and the range fields take their height from `--ads-control-height`, `--ads-control-height-lg` and
  `--ads-control-height-sm`, as `Button` does. Before, setting these tokens made a button higher than the field beside it.
  With the default tokens only the fields that had another height change: an `underlined` one is 1 px higher (32, as the
  others), a range field with a text as its `separator` 3 px lower (it was 35), and below 400 px a date or time field with a text as
  its `suffix` 1.5 px lower (it was 29.5, not 28). The tokens that set the height of a field by its padding are gone:
  `--ads-input-padding-block`, `-lg`, `-sm` and `--ads-select-multiple-padding-block`; set the height instead.
- **Breaking:** the value of a `Select` after its clear button is `null`, as of the date and time fields, not `undefined`:
  a key with `undefined` is lost in JSON. `multiple` and `tags` still give `[]`. Compare with `== null`, or type the
  variable as `SelectValue | null`.
- CI runs the browser tests of the library in Firefox in three parts instead of two: a half no longer fitted in the time
  limit of its job on a slower GitHub runner.

### Added

- The types of the props of every component are exported: `ButtonProps`, `SwitchProps`, `CheckboxProps`,
  `CheckboxGroupProps`, `RadioProps`, `RadioButtonProps`, `RadioGroupProps`, `SpinProps`, `TooltipProps`, `PopoverProps`,
  `EmptyProps`, `TagProps`, `CheckableTagProps`, `CheckableTagGroupProps`, `RowProps`, `ColProps`, `InputProps`,
  `InputTextAreaProps`, `InputPasswordProps`, `InputSearchProps` and `InputOTPProps` were missing. Also
  `CheckableTagGroupValue`.

### Documentation

- A change to a component or to the site is looked at in a browser once its tests and its page are ready, at the
  widths of a phone (320 and 390 px), a tablet (768 and 1024 px) and a desktop (1100 and 1440 px): every control of
  every example is pressed and every block of the page is looked at. A fault found there gets a test that fails
  without the fix. In every example the states are looked at too: the focus ring whole on every side, hover, press,
  disabled, error and warning. For a new component the result is recorded in `specs/three-views/<component>/`: `blocks.md` per example and width, `api.md` and `methods.md` with the example in
  which each property and method was seen (or why it shows nothing), and `cases.md` with the scenarios of the check:
  typical, middle and edge ones, the edge ones naming the attacks they use from a list (a long text, an empty or a
  wrong value, a paste, quick presses, the keyboard only, a zoom of 200 % and others). An example needs at least 2
  typical, 1 middle and 3 edge scenarios with 3 different attacks; a property or a method that shows something 1
  typical and 2 edge ones with 2 attacks. The minimum is of attempts, not of faults found. A fault found is tried on
  the items like it (other variants, sizes, statuses, components), and its note says where. Their steps are in
  `steps.mjs`; `npm run three-views:cases` runs them in the ten views and makes a sheet of pictures per scenario. `npm run check:docs`, so CI too, fails when the
  record misses a block, a property or a method of the page, has an empty cell, an unconfirmed suggestion, a
  scenario without its result or steps, an item below its minimum of scenarios and attacks, a fault without the
  places where its attack was tried too, names a
  test or an example that does not exist, or is older than the files of the component or of an example.
  `npm run three-views` makes the record, suggests the examples that use each property and stamps it;
  `npm run three-views:shots` photographs every block in the ten views and notes what a machine can see (content past
  a side, text cut short, errors of the page). The pages made before this have no record yet.
- New components get no test with a real screen reader (Orca) after 1.0 either, for now; such tests were to start with
  1.0. Their pages and the README keep naming what is not checked. The existing Orca tests still run before every
  release.
- A test holds that the names of the public API keep one form: callbacks in lower case, `open`, the types of the named
  parts, and an exported type of the props of every component.
- A test holds that every token a component page documents is read by the library, and another that the test of
  each page reads every table of properties and methods of that page. The site test that no example goes past the
  sides of its box now runs at 390, 768, 1024, 1100 and 1440 px too (in Chromium), not only at 320 px.
- A playground. Each example has an "Edit in the playground" link (a lightning glyph) that opens, in a new tab, a page
  with its code in an editor (CodeMirror 6) and the example running beside it in a frame of its own. The code is
  compiled in the browser on every change (the Svelte compiler in a worker) and runs with the library of the site
  itself, so it opens in about a second, needs no install and works for API not yet on npm. A compile error is shown
  with its file, line and column while the frame keeps the last example that compiled; Reset brings the code back; an
  example with a part has a tab per file. Tab leaves the editor. Changes stay until the page is reloaded.
- The playground editor helps with the library. Hovering a component tells how many properties it has and links to its
  page; hovering a property shows its type, its default and its description in the language of the page, taken from the
  API tables of the site. Ctrl+Shift+Space shows the same tip at the cursor (Escape hides it). In the tag of a component
  the list offers its properties with their types first, those set already left out, and the attributes of HTML after
  them under a heading of their own. A property with a set of values offers them as soon as = is typed and while its
  value is typed: the string values of its type in their order, and true and false for a boolean. Tab or Enter puts the
  chosen one in at once, replacing what was typed; with no list open, Tab still leaves the editor.
- The buttons under an example are in a new order: copy on the left, the playground in the middle, the code toggle on
  the right. Each is named by a Tooltip of the library on hover and focus, instead of the title of the browser.
- The examples of a component page stand in two columns that go down on their own: each example is 16 px below the one
  before it in its column (odd ones on the left, even ones on the right), not below the taller example of a row. A short
  example no longer leaves a hole under it, opening the code of an example no longer moves the other column, and an
  example alone between two wide ones takes the whole row. On a phone the examples stay in one column.
- The code of an example opens across both columns, over the other one, like a list that drops down; its own column moves
  down under it. While the code is on the screen, a "Hide code" button stays at the bottom of the screen; it closes the
  code, brings the example back into view and gives the focus back to its code button. `Escape` closes the code too, from
  the buttons of the example or from the code, but not from a control inside the example, where it belongs to the control.
  A click outside the code does not close it.
- A new home page. Under the title, a live orders screen made of the library (menu, search, status filter, date picker
  and a table with selection and pages) shows what it is for; below it come the main facts, the reasons to use it, a
  quick start in three steps and the list of ready components by group. The roadmap with its long column is gone.
- The components overview has a search field. It has the focus when the page opens with a mouse or a keyboard (not on a
  touch screen, where it would open the keyboard over the list), filters the cards by the English or the translated name
  as you type, opens the first match with `Enter` and clears with `Escape`.
- A new logo: four rounded tiles laid in an S along the diagonal, the last one red. It is in the header (42 px on a
  wide screen, 34 px below 1100 px), the footer, the tab icon and the link preview image. While the header shows the menu
  button (960 px and narrower), it shows neither the logo nor the name, and the menu starts with a link to the home page.
- The sidebar and the phone menu of the site are the library `Menu` now, not markup of their own. The whole menu is one
  `Tab` stop that lands on the current page; the arrow keys move between pages and `Enter` opens one.

## [0.27.2] - 2026-12-12

### Fixed

- A popup (tooltip, popover, popconfirm, the list of a select and the others) whose button is no longer shown, as when a
  Modal around it closes, does not move to the top left corner of the page any more. It is out of sight while the button
  is, and comes back with it; `open` does not change.

## [0.27.1] - 2026-12-12

### Fixed

- `Tooltip`, `Popover` and `Popconfirm` with `trigger={[]}` are not closed by a press outside any more, as `Dropdown`
  already was not. Before, such a popup vanished at the first press anywhere on the page, and a button of the page that
  toggled it could not close it. `Escape` still closes it. A page that relied on the press outside closes the popup
  itself (`open`).
- A tooltip, popover or other popup that is centered on its anchor no longer stays at the edge of the window after the
  anchor has been scrolled out of it: it leaves the screen with the anchor.

### Documentation

- The examples of `Tooltip`, `Popconfirm` and `Select` that are controlled from outside work with the mouse and with
  touch: a press outside closed the popup and the click of the same button or switch opened it again. The outside control
  now only opens it.
- The README says what is and is not checked with a screen reader.

## [0.27.0] - 2026-12-11

### Added

- `Tag`: a small label with text, an optional `icon` before it and an optional close button after it. `color` takes the 13
  presets (`pink` and `yellow` too), the statuses `success`, `processing`, `warning`, `error`, `default`, or any CSS color;
  `variant` is `filled` (default), `solid` or `outlined`. `closable` (also as an object with the icon, `disabled` and the
  accessible name of the button), `closeIcon`, `onClose` (the tag removes itself unless `event.preventDefault()` is
  called), `disabled`, `href` and `target`, `classNames` and `styles` for `root`, `icon`, `content`, `close`. Long text
  stays on one line with an ellipsis. The close button is a real button; a closable link keeps a `<span>` around the link
  and the button. The text on a full fill is black or white, whichever contrasts more (Ant Design writes white).
- `CheckableTag`: a tag that toggles like a button (`aria-pressed`), with `bind:checked`, `onChange` and an `icon`.
- `CheckableTagGroup`: one CheckableTag per option, one value (`null` for none) or, with `multiple`, an array in the order
  of the options; `bind:value`, `onChange`, `disabled`, `classNames` and `styles` for `root` and `item`.
- Tokens `--ads-tag-*`: the sizes measured on the Ant Design demo and five colors for every preset and status, in the
  light and in the dark theme; `tokens-accessible.css` darkens the texts below 4.5:1. Not checked with a screen reader or
  on a real touch device.

## [0.26.2] - 2026-12-11

### Changed

- The cells of `InputOTP` have `autocomplete="one-time-code"` by default, so that a device can offer a code from a message.
  Pass `autocomplete="off"` to keep the old behavior.

### Fixed

- On a screen narrower than 400 px the placeholders of `DateRangePicker` and `TimeRangePicker` are whole: the clear button
  takes the place of the calendar or clock icon instead of standing beside it, and the icon is shown while there is nothing
  to clear. The longest Russian placeholder was cut at 320 px.

### Tests

- The test stands draw their text in Roboto, taken from a development dependency, so that a width measured on one machine is
  the width measured on another. The library and the documentation site keep their system fonts.

## [0.26.1] - 2026-12-11

### Fixed

- `Tooltip`, `Popover`, `Popconfirm`, `Dropdown`, `Select`, `Menu`, `DatePicker`, `TimePicker` and the other popups: a
  panel moved in from the edge of the screen keeps 8 px from it. On a phone a card next to a button near the edge touched
  the edge with its corner and shadow. A panel as wide as the screen still fills it.

## [0.26.0] - 2026-12-10

### Added

- `Popconfirm`: a question with OK and Cancel next to the control that starts an action: `title`, `description`, an `icon`
  (or none), the texts, `okType` and the props of both buttons, `showCancel`, `disabled`, and every placement, color and
  trigger of `Popover`, whose card it is. `onconfirm` may return a Promise: OK loads until it settles, a resolve closes the
  question and a reject keeps it open; `closeWhilePending={false}` (our addition, not in Ant Design) keeps a press outside
  and `Escape` from closing it meanwhile. The card is an alert dialog named by the question and described by the description;
  a click or a key opens it with the focus on Cancel, and OK, Cancel and `Escape` give the focus back to the trigger. Ant
  Design marks the card as a tooltip and leaves the keyboard outside. Not checked with a screen reader or on a real touch
  device.

### Fixed

- `Select`, `Dropdown`, `Tooltip`, `Popover` and the other popups: a popup opened by a handler of `Escape` no longer closes on
  that same key. It closed at once in Chromium and Safari, as a dialog did before 0.24.0.

### Documentation

- The Table examples "Editable cells" and "Editable rows" ask with `Popconfirm` instead of `modal.confirm`, as in Ant Design
  for React. Escape in an edited row opens the question with the focus on "Keep editing", which gives the focus back to the
  field.

## [0.25.1] - 2026-12-10

### Fixed

- `Input`, `InputTextArea`, `InputPassword`, `InputSearch` and `InputOTP` in forced-colors modes (Windows High Contrast): a
  focused field draws an outline in the system highlight color. The mode replaces the border color and drops the shadow
  ring that show the focus, so a focused field looked the same as one at rest.

### Documentation

- `Input`: the specification has its quality matrix, and the page and the README name what is not checked (screen readers
  other than Orca, a real touch device, a real input method).

## [0.25.0] - 2026-12-10

### Added

- `Popover`: a card with a `title` and `content` next to an element, opened by hover, focus, click or the context menu, with
  the 12 placements, the arrow, the 13 preset colors of Tooltip or any CSS color, and `classNames` / `styles` for five parts.
  The card is a non-modal dialog named by its title, and its trigger says so (`aria-haspopup`, `aria-expanded`). Opened by a
  click or a key it takes focus (`autofocus`, else the first control); Tab from the trigger reaches it and Tab past its end
  goes on after the trigger; `Escape` gives focus back. Ant Design marks the card as a tooltip and leaves the keyboard
  outside. Not checked with a screen reader or on a real touch device.

### Fixed

- `Tooltip` around another `Tooltip` or a `Dropdown` on the same child is placed at the child. It stood at the corner of the
  page, because it took the wrapper of the inner one, which has no box, for its trigger.
- `Tooltip` with `anchor` and a `click` trigger: a second click on the trigger closes the tip. The click counted as a press
  outside, so the tip closed and opened again at once.
- `Input`, `InputTextArea`, `InputPassword`, `InputSearch` and `InputOTP`: a press inside the border of a field but outside its
  text (the padding, the prefix, the suffix, the count) now puts the caret in the field, as in Ant Design for React. Before, it
  did nothing, and in a focused field it took the focus away. A focused field keeps its caret; the clear button, the password
  toggle and buttons or links in a prefix or suffix keep their own press; a disabled field and the addons are unchanged.

## [0.24.0] - 2026-12-10

### Added

- `Table`, with `TableColumn`, `TableColumnGroup`, `TableSummary`, `TableSummaryRow` and `TableSummaryCell`: rows of records in
  columns, from `columns` or written as markup. Cells are drawn by a `render` snippet, by the text of `customRender`, or by the
  table-wide `bodyCell` and `headerCell` snippets. Rows are sorted (several columns with `sorter.multiple`), filtered (a menu,
  a tree, a search field, or a panel of your own), split into pages by `Pagination`, selected (`rowSelection`: boxes, radios,
  the menu of `selections`, Shift for a range, tree data linked with `checkStrictly: false`) and expanded (`expandable`: a row
  of details, tree data, expand all). The header and columns stay while the body scrolls (`scroll`, `fixed`, `sticky`), a
  `virtual` table keeps only the rows in view in the page, and columns can be resized with the pointer or the keys
  (`resizable`, as in Ant Design Vue). Values given in the objects (`selectedRowKeys`, `sortOrder`, `filteredValue`, …) are the
  starting ones and are followed when they change; the `default…` names of React are accepted too. `error`, our own prop, shows a failure (a
  request that failed) in place of the rows, drawn by a snippet with a button of your own to load again. One native `<table>` in
  every mode; every control is reachable with Tab, the filter included. Checked with Orca and Firefox by an automated test;
  not with NVDA, JAWS or VoiceOver.
- The constants `SELECTION_COLUMN`, `EXPAND_COLUMN`, `SELECTION_ALL`, `SELECTION_INVERT`, `SELECTION_NONE` and the texts
  `TABLE_LOCALE`.

### Fixed

- A `Modal`, a `Drawer` or a `modal.confirm` dialog opened by a handler of Escape no longer closes at once on that same key
  (Chromium and WebKit).

### Changed

- `Radio` draws its circle with an internal part that the filter of a `Table` shares. Its look and API are unchanged.

### Documentation

- The rules for AI assistants were reorganised, and their sections were numbered anew, without letters or gaps. The
  specifications, scripts and comments that name a section use the new numbers. Older entries of this changelog keep the old
  ones (the quality matrix, rule 7a, is now 9.2).

## [0.23.0] - 2026-12-05

### Added

- `Tree`, with `DirectoryTree` and `TreeNode`: data with levels. Nodes come from `treeData` or as markup; they open and close,
  are selected (`multiple`), checked (`checkable`, `checkStrictly`), loaded on demand (`loadData`), highlighted
  (`filterTreeNode`) and dragged (`draggable`, `allowDrop`, `ondrop`), with lines, icons and custom titles. With a `height`
  only the rows in view are drawn, and `scrollTo` goes to a node. The state is bound (`bind:expandedKeys`,
  `bind:selectedKeys`, `bind:checkedKeys`). The keyboard follows the WAI-ARIA tree view: arrows, typing, `*`, ranges, and
  Alt with the arrows to move a node. `Enter` selects (in Ant Design it opens a folder). Not checked with a real screen reader.

### Changed

- Dark theme: the selected item of a `Menu` (also in a `Dropdown`) is easier to see: `--ads-menu-item-selected-bg` and
  `--ads-menu-item-active-bg` are `#15325b` instead of `#111a2c`, and the danger ones `#641a1f` instead of `#2a1215`. The old
  fills showed less than a hovered item. The light theme is unchanged.

### Documentation

- On a screen of 320 px the Russian footer of the documentation site no longer scrolls the pages sideways.

## [0.22.0] - 2026-12-04

### Added

- `Empty`: a placeholder for "there is nothing here". A picture (`image`: the two built-in ones, `'default'` and `'simple'`, the
  address of an image, a snippet or `false`), a text (`description`, "No data" by default) and actions (the content between the
  tags). `imageAlt` names the picture; with a text the picture is decorative, so a screen reader reads the text once.
  `classNames` and `styles` (`root`, `image`, `description`, `footer`) and the `--ads-empty-*` tokens. The two built-in pictures
  are the drawings of Ant Design (MIT License, Copyright (c) 2015-present Ant UED); the notice ships in the new
  `THIRD-PARTY-NOTICES.md`.

### Changed

- Dark theme: what stands on a blue or red fill is now white, as in Ant Design, instead of dark: the text of primary and danger
  buttons and of a chosen solid radio button, the chosen date, the check mark, the radio dot and the text inside a switch. The
  fills are darker to match (primary `#1668dc`, danger `#d9363e`, the off track of a switch `#737373`). `--ads-color-text-inverse`
  is `#ffffff` in the dark theme now: if you use it on a fill of your own, or gave a checkbox, a radio or a switch a light fill of
  your own, check that fill. The light theme is unchanged.
- **Screens narrower than 400 px look different**, so that components fit a phone of 320 px: `tokens.css` makes boxes, texts and
  paddings smaller there (a medium control is 28 px high with a 13 px text, large 36 px, small stays 24 px, no text under 12 px).
  A token that you set in your own `:root` wins at every width. From 400 px on nothing changes.
- On such a screen a compact block with a date or time field and three controls or more takes a column, an `inline` form becomes
  vertical, and the popups of a `Menu` stay inside the screen, over the menu if need be.
- `Select`: a list with no option shows a small `Empty` (a picture and "No data") in place of the plain line of text, so the
  panel is taller. `notFoundContent` replaces it as before. New tokens `--ads-select-empty-image-height` and
  `--ads-select-empty-margin-block`.

### Fixed

- `Notification`: a collapsed pile is no wider than the screen.
- `Select`: a list asked to be wider than the screen (`popupMatchSelectWidth`) is as wide as the screen.

- `SpaceCompact`: a `Select` keeps its value readable and a `DatePicker` or `TimePicker` takes the room that is left, in place
  of claiming the whole width (the value was cut at every width). A row that is not a `block` is no wider than its container.
- `Select`: a list wider than the room beside its field is moved into the window.
- `InputOTP`: with less room than the cells ask for, they shrink together.
- `Form`: an item of the `inline` layout wider than the form narrows its control; the icon of a `tooltip` stands before the
  colon and no longer touches the control.

### Documentation

- Until 1.0 new components get no test with a real screen reader (Orca), and their README and page say that no screen reader
  has checked them. The existing tests still run before every release, and the automatic accessibility tests are unchanged.
- On narrow phones (320 px) the examples of the `Checkbox`, `DatePicker`, `Form`, `Input`, `Radio`, `Select`, `Space`, `Spin`,
  `TimePicker` and `Tooltip` pages are no longer cut at the side.

## [0.21.0] - 2026-12-03

### Added

- `Pagination`: picks one page of a long list (`bind:current`, `bind:pageSize`, `total`). The list folds from 8 pages on into seven places, so the
  buttons do not move; `showLessItems` shows fewer numbers. The page size is chosen with a `Select` that appears by itself above 50 items
  (`showSizeChanger`, `totalBoundaryShowSizeChanger`, `pageSizeOptions`; an object is given to the `Select`), with a recommended page in
  `onchange`. `showQuickJumper` (with `goButton`), a `showTotal` snippet, a `simple` form (`readOnly`), `size`, `responsive`, `align`,
  `disabled`, `hideOnSinglePage`, `showTitle`, `locale`, `classNames` and `styles` (`root`, `item`). `itemRender` draws the controls, as your own
  buttons or real links. A `nav` landmark with named buttons and `aria-current`; focus moves to the current page when the pressed control goes
  away. At 992 px and below the neighbors of the jump controls are not shown, and at 576 px and below neither are the size changer and the
  quick jumper.

## [0.20.0] - 2026-12-02

### Fixed

- A `Select` (and any other popup: `Dropdown`, `DatePicker`, `TimePicker`, `Tooltip`) used inside a `Modal` did nothing the **second** time the
  `Modal` was opened: its list had been made on the first use and kept in the page, and opening the `Modal` again put it out of reach (`inert`) before
  the `Select` showed it. The layer of a popup is now never put out of reach by a `Modal` or a `Drawer`.
- A layer that is already in the page when another one opens, and then opens from inside it (a nested `Drawer`, or a `Modal` opened from a `Drawer`,
  made on an earlier use), was put out of reach with the rest, so nothing in it could be pressed, its close button included. It is now reachable
  while it is open, and out of reach again after it closes, behind the layer that is still open; a layer that opens over it hides it again.

### Changed

- Internal, no change for users of the `Modal`: the registry that keeps a `Modal` opened over another one from dimming the page twice moved from `Modal/` to the shared `overlay`
  part, because the `Drawer` uses it too: a `Modal` opened over a `Drawer` (and the other way round) no longer dims the page a second time.

### Added

- `Drawer`: a panel that slides in from the edge of the screen over the page, for a form, the details of an item or a set of actions. Write it in the
  markup (`<Drawer bind:open title>`). With a mask the page does not scroll (and does not jump sideways), the page behind it is out of reach of the
  keyboard, the pointer and assistive technology, focus goes to the panel (which carries `role="dialog"` and the name of its title), Tab stays inside,
  Escape closes the topmost layer, and focus comes back to what had it. The close button, a press on the mask and Escape call `onclose(event)` and
  then close, unless the handler calls `event.preventDefault()`. Props: `title`, `extra`, `footer`, `placement` (`top`, `right`, `bottom`, `left`),
  `size` (`default` 378 px, `large` 736 px, a number or a CSS length), `closable` (`closeIcon`, `disabled`, `placement: 'start' | 'end'`, `aria-label`),
  `closeIcon`, `mask` (`{ enabled, closable }`), `keyboard`, `push`, `zIndex`, `container`, `destroyOnHidden`, `forceRender`, `focusable` (`trap`,
  `focusTriggerAfterClose`), `resizable`, `maxSize`, `minSize`, `drawerRender`, `class`, `style`, `rootClassName`, `rootStyle`, `classNames` and `styles` (eleven
  parts), `onclose` and `onafteropenchange`. A Drawer written inside another one is nested: the parent moves aside by its `push` distance (180 px; `false` keeps it
  still) for a child of the same side. Only the lowest of the open layers dims the page, Drawers and Modals alike (a layer above keeps a clear mask that still takes the press outside it). A Drawer with no mask, or rendered in place (`container={false}`), is a panel
  beside the page and is not modal: the page works, Tab is not trapped, `aria-modal` is `false`, and Escape closes it while focus is inside. `resizable`
  draws a strip on the inner edge that the pointer or the keys move (a focusable `separator`; arrow keys, Home and End), with `minSize` (100 px by default;
  Ant Design has none) and `maxSize`. Design tokens `--ads-drawer-*` (light and dark). The slide stops under `prefers-reduced-motion`.
- The page of the `Drawer` on the documentation site, with sixteen examples and the tables of props and tokens in English, Russian and Chinese. Checked with a
  real screen reader (Orca with Firefox): the document starts inside a modal Drawer, Tab stays inside, the strip is read as a splitter with its value. Not
  checked: NVDA, JAWS, VoiceOver, a phone screen reader, a real touch device. Not yet: `loading` and `mask.blur`. A Drawer opened from inside a popup is not
  supported (the press in the Drawer is outside the popup and closes it); use `container`.

## [0.19.1] - 2026-12-02

### Added

- Locales of the pickers: an optional `texts.announce` (`selected`, `removed`), the words said after a date of several is chosen or removed. English
  without it; `ru` and `zh-cn` give them.

### Fixed

- `DatePicker`, `DateRangePicker`, `TimePicker` and `TimeRangePicker` with Orca: an input now gives its value as its description (Orca does not say
  the value of an editable combo box), the name of the dialog is said when the panel opens (the month no longer takes its place; it is said when it
  changes), and in a field of several dates each date chosen or removed is said.

## [0.19.0] - 2026-12-02

### Added

- `TimePicker`: a time of day, chosen in columns of hours, minutes and seconds or typed. `format` (the pattern decides the
  columns), `use12Hours`, the three steps, `disabledTime`, `hideDisabledOptions`, `defaultOpenValue`, `needConfirm`, `showNow`,
  `changeOnScroll`, `cellRender`, `extraFooter`, controlled `open`, sizes, variants and status like `DatePicker`; the keyboard
  moves through the columns; in a `SpaceCompact` the field joins its neighbors. Token `--ads-time-picker-column-height`.
- `TimeRangePicker`: a start and an end, compared by the time of day, with `order`, `allowEmpty`, disabled ends and `presets`.
- The locales of `svelte-ant-design/locales/*` serve the time pickers; a locale gains optional texts `texts.time`.

### Changed

- `DatePicker` and `DateRangePicker` with a time and `disabledTime`: with nothing chosen a column starts at its first number that can
  be chosen, not at 00; the numbers before it are a scroll up away. The keyboard enters the column there too.
- Internal, no change for users: what a picker does with its value, the logic of two ends and the two inputs of a range moved
  out of `DatePicker` and `DateRangePicker` into the shared part `internal/picker-core`, which the time pickers use.

### Fixed

- `DatePicker` and `DateRangePicker` with a time: the column of AM and PM was named, in Russian and Chinese, with the words for
  night and day whatever the hour; it now names the hour shown.
- `DatePicker` and `DateRangePicker`: a typed AM or PM in another letter case than the pattern (`PM` with `a`) was thrown away.
- `DatePicker` and `DateRangePicker` with OK (a time, or `needConfirm`): the OK button was off for a date typed into the field,
  and only Enter took it; OK now takes a typed date that reads and is allowed.
- `DatePicker` and `DateRangePicker` with 12 hours: choosing PM scrolled AM out of view; the column of AM and PM now shows both.
- `DatePicker` and `DateRangePicker` with a time: a panel opened again could keep the keyboard focus of a column on a number the
  arrows had left, not on the chosen one.

## [0.18.1] - 2026-12-02

### Fixed

- `InputTextArea`: with `prefers-reduced-motion: reduce` its border, background and shadow still faded; they now change at once, as
  in `Input`.

## [0.18.0] - 2026-12-01

### Added

- `DatePicker`: a date, a week, a month, a quarter or a year, chosen in a calendar or typed. With `showTime` also the time, with `multiple`
  several dates as tags. Values are native `Date` objects; `format`, `disabledDate`, `minDate`, `maxDate`, `disabledTime`, `needConfirm`,
  `presets`, `cellRender`, `extraFooter`, controlled `open`, `pickerValue` and `mode`, sizes, variants and status like `Input`. The keyboard
  follows the ARIA date picker pattern; in a `SpaceCompact` the field joins its neighbors. Tokens `--ads-picker-*`.
- `DateRangePicker`: a start and an end on two calendars (one on a narrow window), with `allowEmpty`, disabled ends, `order`, presets and
  times.
- Languages of the pickers: `en` (built in), and `ru` and `zh-cn` from the new package entry `svelte-ant-design/locales/*`.
- The package now depends on `dayjs`, used for dates inside the pickers only.
- `Space` (with `SpaceItem`): equal gaps between elements, in a row or a column, with `size`, `align`, `wrap` and a `separator`.
- `SpaceCompact` and `SpaceAddon`: `Button`, `Input`, `InputPassword`, `InputSearch`, `InputTextArea`, `Select`, `DatePicker` and `DateRangePicker`
  joined into one block, with a cell of text in it. The block gives its controls their corners, their overlap and, if set, their size. Tokens `--ads-space-*`.
- `Select`: `maxTagCount="responsive"` keeps the tags of `multiple` and `tags` in one row with as many as fit; the rest collapse into one tag,
  and typed text takes room from the tags.

### Changed

- Internal, no change for users: the measuring that moves the entries of a horizontal `Menu` into the "…" item when they do not fit is now a
  shared part, `internal/overflow`, which the next components that collapse a row will use.

### Fixed

- `Menu`: a horizontal bar cut entries off, instead of moving them into the "…" item, when its list had padding at the sides or a
  `column-gap`, or when it stood inside an element scaled with `transform` (a zoomed preview, for example).
- Panels (`Select`, `Tooltip`, `Dropdown`, the popups of `Menu`): one that was opened again could be drawn for a moment past the edge
  of the window, before it moved to its place.
- `Button`: in old Safari (15.4) a button kept a margin of 2px that the browser gives it. A margin set by a class or a selector of the
  application works as before.

## [0.17.0] - 2026-11-30

### Added

- `Dropdown`: a menu in a panel next to a button or any element, opened by hover, click or right click (`trigger`), with the 12 placements, an arrow,
  `open` with `onopenchange`, `disabled`, `popupRender`, `classNames` and `styles`. The menu is the `Menu` of the library, given as an object (`menu={{ items }}`)
  or written as markup in a snippet. The keyboard opens it whatever the trigger, the focus moves into the menu and returns to the trigger, and the trigger
  says that it opens a menu and whether it is open. Tokens `--ads-dropdown-*`.
- `Menu`: items and `MenuItem` take `href`, `target` and `rel` and are then links (`Enter`, `Space` and a click follow them; a selected one is the current page);
  `focus()` moves the focus into the menu.

### Fixed

- `Menu`: the specification promised that a link written inside a label stretches over the whole row; it never did. Use `href` for a link item.

### Tests

- The smoke test on the lowest supported browser versions (Chromium 90, Firefox 85, WebKit 15.4) runs in CI on every pushed branch, and a release waits for it; before, it ran only on the machine that released.

## [0.16.2] - 2026-11-29

### Fixed

- `Button`: a loading button no longer turns grey like a disabled one: it keeps the colors of its type and does not react to the pointer, and its cursor is the
  default one. In the default light theme it is dimmed to 0.65 (the new token `--ads-button-loading-opacity`); the dark theme, `tokens-accessible.css` and forced
  colors do not dim it. A button with `disabled` and `loading` looks disabled, as before. A loading button no longer has the class `ads-btn-disabled`: a style
  that relied on it for the loading state has to use `ads-btn-loading`. The same applies to the loading buttons of `InputSearch` and `Modal`.
- Documentation site: "Browse components" on the home page opens the overview of the components; it opened the page of `Button`.

### Added

- Documentation site: the "On this page" list has an entry for every example under "Examples". The current entry follows the scrolling, and a list longer than
  the window scrolls to keep it in sight.

## [0.16.1] - 2026-11-29

### Fixed

- `Select`: the screen reader Orca now says the value of a single field that does not search, and its placeholder
  while it is empty; it said only the name and "combo box". The markup did not change, only the layout: the selected item and the placeholder are now inline
  text of the field, so a style of `classNames.item` or `styles.item` that relied on a block (a width, `text-align`, a background across the field) applies
  to the text only. A field with several values that does not search is still silent in Orca.

### Tests

- `Select`: the screen reader test asserts the value and the placeholder, and a browser test keeps the text of the field out of boxes of its own.
- `Icon`: the screen reader test no longer fails when Orca reads the whole page as one line, which it did now and then.

## [0.16.0] - 2026-11-25

### Added

- `Typography`: text for articles and interfaces. `Typography` (an `<article>` that also styles headings, paragraphs, links, lists, quotes, `pre`, `code`, `kbd` and `mark`),
  `TypographyTitle` (`level` 1 to 5), `TypographyParagraph`, `TypographyText` and `TypographyLink`. Text styles (`type`, `disabled`, `strong`, `italic`,
  `underline`, `delete`, `mark`, `code`, `keyboard`; a plain `<a href>` inside a part looks like a `TypographyLink`), `copyable` (a spinner while a promised text is awaited, which may take long, a fallback for plain HTTP, and no "Copied" after a failed copy), `editable` in place
  (`bind:content`, `bind:editing`), `ellipsis` (rows, expand and collapse with `bind:expanded`, suffix, tooltip, `onellipsis`), `actions.placement`, `shimmer`,
  `classNames` / `styles` and `--ads-typography-*` tokens, with darker colors in `tokens-accessible.css` and in the dark theme (where links are also underlined). The text is cut by CSS where CSS can,
  and by a script only for a suffix, an expand button or several rows with buttons; the whole text stays readable by assistive technology. API inspired by Ant
  Design (MIT); the implementation is original for Svelte.

### Fixed

- `Tooltip` (and the other components built on the popup): taking a focused trigger out of the page (for example replacing a button with an edit field) no
  longer raises a Svelte `state_unsafe_mutation` error.
- Documentation site: in the code of the examples an attribute without a value (`strong`, `disabled`, `bind:value`) and an attribute named `type` now have
  the color of the other attributes, the words of the text between tags are no longer colored, the styles are colored as CSS (selectors, properties,
  values) and the scripts as TypeScript (comments, strings, keywords), both instead of as expressions.

### Tests

- `Typography`: unit and accessibility tests, browser tests in three engines (including the Chromium IME composition and forced colors), the browser floor smoke,
  and a test with a real screen reader (`screen-reader/typography.spec.ts`, Orca with Firefox).
- Tests with a real screen reader (`screen-reader/`, Orca with Firefox through Guidepup) for `Button`, `Input`, `Select`, `Tooltip`, `Menu` and `Spin`, so every component that a screen reader reads now has one (`Icon` has its own from its release, `Grid` adds nothing to read). They assert what Orca says: the name and the role, the state (unavailable, invalid entry, selected, collapsed, expanded, pressed), the text of a tooltip as the description of its trigger, the list and the groups of a `Select`, the submenus and popups of a `Menu`, the status and the progress value of a `Spin`. The quality matrices of `Menu`, `Spin`, `Tooltip` and the overlay primitives say `test` for the screen reader, and the pages and the READMEs of `Menu`, `Spin` and `Tooltip` say what was checked and what was not. Found by the `Select` test: Orca does not say the shown value of a `Select` that is not searchable (see specs/select.md, A11y).

### Documentation

- `Typography`: the page on the documentation site (en, ru, zh).

## [0.15.1] - 2026-11-20

### Tests

- `Icon`: a test with a real screen reader (`screen-reader/icon.spec.ts`, Orca with Firefox through Guidepup): it reads a drawing as its name and "image", a `label` in place of that name, nothing for `label=""`, a button by its own text or name when the icon inside is hidden, and an icon with `role="button"` as a button with its label. The Icon lab of the e2e fixtures got the three controls it needs.

### Documentation

- `Icon`: the README and the page say that a real screen reader was checked (Orca with Firefox) and what is not: NVDA, JAWS, VoiceOver and a phone screen reader.

## [0.15.0] - 2026-11-20

### Added

- `Icon`: the icons of the Ant Design set, 848 drawings, most of them in three themes (`Outlined`, `Filled`, `TwoTone`). Each is a component with the name it has in
  `@ant-design/icons` (`StarOutlined`, `StarFilled`, `StarTwoTone`), imported from the new entry `svelte-ant-design/icons` (or one by one from
  `svelte-ant-design/icons/<Name>`), so a build keeps the drawings it uses and drops the others; a React project moves by changing the import path. `spin`, `rotate`,
  `twoToneColor` (one color, whose second shade is derived as Ant Design does, or a pair), `label` (the accessible name, `label=""` to hide the icon), `class`, `style` and the
  attributes of the wrapper. The generic `Icon` draws a definition of your own (`icon`), a Svelte component (`component`) or your own `<svg>` (`children`);
  `setTwoToneColor` and `getTwoToneColor` set the default two-tone colors for a page; `createFromIconfontCN` loads the sprite script of an iconfont.cn project and returns an
  icon component. The drawings are not copied into the repository: they come from the data package `@ant-design/icons-svg` (MIT), the one the Ant Design icon packages for
  React and Vue use, which is now a dependency, together with `@ant-design/colors` for the second shade of two-tone icons. New tokens `--ads-icon-twotone-primary` and
  `--ads-icon-twotone-secondary`, and a page on the documentation site with a gallery of all the icons, in the six groups of the Ant Design list and in its order, all themes together or one at a time.

## [0.14.1] - 2026-11-20

### Tests

- `Notification`: a test with a real screen reader (`screen-reader/notification.spec.ts`, Orca with Firefox through Guidepup): it reads the role (an error is an alert, a success a status), the type word, the title, the description, the new text after an update by key, and the name of the close button.
- The release is published only after the tests passed for the commit of its tag: `publish.yml` waits for the runs of `CI` and `Screen reader` that GitHub made for that commit and runs the one that has no run itself (a red one stops the release). The documentation site is built after a green CI on `main`, not on every push. The e2e tests of the site for Firefox and WebKit are cut in two parts, so a CI run takes about 12 minutes instead of 15.
- The workflow `Screen reader` (Orca, a real screen reader) starts on a push to `main` or a pull request only when the library, the e2e fixtures, the tests of the screen reader, the build of the fixtures or the packages change. A push that only touches documentation, specifications or rules does not start it, and it does not run by schedule. `tests/screenReaderWorkflow.test.ts` keeps the paths, the absence of a schedule and the fact that a release does not wait for it.

### Documentation

- `Notification`: the README and the page say that a real screen reader was checked (Orca with Firefox) and what is not: whether a notification is announced when it opens, NVDA, JAWS, VoiceOver, a phone screen reader, a real touch device and a real Safari.

## [0.14.0] - 2026-11-19

### Added

- `Notification`: a box with a title, a text and, if you want, buttons, at a corner or at the top or bottom edge of the window. It is opened by a call from code
  (`notification.success({ title, description })`, also `open`, `info`, `warning`, `error`, `destroy` and `config`) and drawn by a layer that the library makes, or by a
  `<NotificationHost>` that you place in the tree. Six places, the newest nearest the window edge; a title, a description and `actions`; `placement`, `duration`, `key`
  (update in place), `icon`, `closable` and `closeIcon`, `showProgress` (a strip that runs down with the time left), `pauseOnHover` and `role`; `class`, `style`,
  `classNames`, `styles` and `props`; `onclick` and `onclose` with the reason (`timeout`, `user`, `replaced`, `destroy`); `maxCount` over all places. The notifications of
  a place lie behind the newest one as a pile past three (on by default, as in Ant Design React; the pointer or focus opens it and holds every timer). The timer also waits for
  focus and a hidden page, the close button is 24px, the type is read out before the title, and `error` and `warning` are alerts. New tokens `--ads-notification-*` and a page on
  the documentation site.

### Fixed

- `Message` with a `MessageHost` and `stack`: when every message went while the pointer (or focus) was over the list, the next pile opened already held open
  by a pointer that was no longer there, and its timers stood still. The list is removed without a `pointerleave`, so the layer now forgets the pointer and the focus
  with it.
- `Message`: a message that is closing (it stays on the page for the 0.2 s of its exit) caught the pointer, so a click on it did not reach what was under it
  and called its `onclick`. A closing message takes no pointer now.

### Documentation

- `Message`: the example of `container` on the documentation page is now a native modal `<dialog>`, the case the setting is for. It was a region of the page with a
  `transform` and a mounted `MessageHost`; because the setting is global, the messages of the other examples ended up in that region. Now a layer in the `body` is
  covered by the dialog and a layer in the dialog stands above it, and the setting is given back when the dialog closes. The README says what `container` is for.

## [0.13.0] - 2026-11-19

### Added

- `Form`: `Form`, `FormItem`, `createForm()` and `getFormInstance()`. A form lays out labels, controls, messages and hints
  (`layout` horizontal, vertical or inline; `labelCol` and `wrapperCol` are the props of `Col`; below 576 px the label stacks
  above the control), validates fields with rules and submits them. The API is inspired by Ant Design; the implementation is
  original for Svelte.
  - A control is connected through an explicit `field` object that `FormItem` hands to its snippet (`bind:value={field.value}`,
    `field.status`, spread `field.attrs`), not by cloning the child. Any control works, and the status of an item cannot
    leak into a popup (a class of bugs the Ant Design changelog still fixes). A field that a control binds needs an initial value,
    because Svelte throws when `undefined` is bound to a prop with a default; development builds warn about it.
  - Rules (`required`, `type`, `min`, `max`, `len`, `pattern`, `enum`, `whitespace`, `transform`, `message`, `validator`,
    `defaultField`, `fields`) are checked by `@rc-component/async-validator`, the first runtime dependency of the package; `warningOnly`,
    `validateFirst`, `validateDebounce`, message templates (`${name}`, `${min}`), `dependencies` and rules written as a function of the form
    are the form's own. `validateTrigger` is `change`, `blur` or both; a change validation waits for the end of an IME composition.
  - Typed values: `createForm<Values>()` gives the instance the shape of the values, and `Form` takes `Values` from the
    instance or from `model`. `getFieldValue` and `setFieldValue` are typed by top-level key (a path takes an array and is
    not typed), `validateFields()`, `onfinish`, `onfinishfailed` and `onvalueschange` use `Values`, `getFieldsValue(true)` is the whole `Values`
    while `getFieldsValue()`, a list of names and `{ filter }` give a deep partial (a field without an item is not there), and
    `setFieldsValue` and `initialValues` take a deep partial of it. `createForm()` without a type is as loose as before.
  - `model`: your own `$state` object can hold the values (`<Form model={values}>`, `bind:value={values.username}`), as in Vue.
    A change of it from outside (a bound control, an assignment) counts as a change by the user: the field is touched,
    `onvalueschange` runs and the field is validated; the methods of the instance (`setFieldValue`, `resetFields`) do not
    count. `initialValues` fill only the keys the model lacks, `resetFields` writes the model back as it was when the form
    mounted, and the callbacks get copies. `form` and `model` can be given together. Form-level `rules` by field name
    (a list per name, or nested objects) are added before the rules of the item with that name.
  - The instance has `getFieldValue(s)`, `setFieldValue(s)`, `getFieldError(s)`, `getFieldWarning`, `isField*Touched`,
    `isFieldValidating`, `setFields`, `validateFields` (`validateOnly`, `recursive`, `dirty`), `resetFields`, `submit` and
    `scrollToField`. Values are reactive: reading them in markup or `$derived` is enough, there is no `useWatch`.
  - `hasFeedback` gives the control a status icon (`field.feedback`), `help`, `extra` and `tooltip` take text or a snippet,
    `requiredMark` takes `true`, `false`, `'optional'` or a snippet, `classNames` and `styles` address six parts of every item.
    `disabled`, `size` and `variant` of the form are passed through `field`.
  - A failed submit scrolls to the first invalid control **and focuses it** by default (`scrollToFirstError`, default
    `{ focus: true }`); in Ant Design the default is off, so a failed submit moves nothing. The messages are linked with
    `aria-describedby` and are not `role="alert"`; the star and the colon are `aria-hidden`
    elements, not generated content, so the name of the control is the label text alone.
  - The message area lives in the margin of the item, so one line of message changes neither the height of the item nor the
    position of the next one, also frame by frame while it appears (the React changelog records a bug of this kind).
  - Not in this version: `Form.List`, `Form.ErrorList`, `Form.Provider`, `noStyle` and passing the status through a context
    (names and contract are reserved). `labelAlign` takes `start` and `end`; `left` and `right` are deprecated in Ant Design.
  - Page of `Form` on the documentation site with 20 examples and a section at the top, "Typed values and your own model", that shows how a type is passed to `createForm` and how to keep the values in your own `$state` object (as in Vue), and the API tables in English, Russian and Chinese. Design tokens
    `--ads-form-*`, with darker values for the help, extra, warning and icon colours in `tokens-accessible.css`.

## [0.12.1] - 2026-11-19

### Fixed

- `Modal`: the dialog no longer jumps sideways when it closes. The page was unlocked at the first frame of the closing animation, the scrollbar came back
  and the page was laid out again, so a dialog in the middle of the window moved half the width of the scrollbar to the side while it was still leaving. The page
  stays locked until the animation ends.
- `Modal`, `Tooltip`, `Select` and `Menu`: a panel that was closed while it was still opening (in its first 0.2 to 0.3 s) disappeared at once, with no closing animation, because the
  cancelled opening animation was taken for the end of the closing one. The closing animation plays now.

### Changed

- `Modal` and the static dialogs zoom in and out around their own center by default. They used to fly from the place of the last click and back to it, which on a
  page with a button at the side looked like a dialog that goes into the corner and shrinks. The new option `zoomFromClick` brings the old behavior back (as in Ant Design).

## [0.12.0] - 2026-11-18

### Added

- `Modal`: a dialog over the page that the user has to deal with before going on. Write it in the markup (`<Modal bind:open title>`; the
  body is the content, the footer has Cancel and OK) or call a ready-made one from code. While it is open the page does not scroll and
  does not jump sideways, the page behind it is out of reach of the keyboard, the pointer and assistive technology, focus goes in and
  comes back to what had it, Tab stays inside and Escape closes it. The close button, Cancel, Escape and a press on the mask call
  `oncancel(event)` and then close, unless the handler calls `event.preventDefault()`. OK never closes by itself, because the app checks or
  saves first (`confirmLoading` shows it); the new `closeOnOk` makes it close after `onok`, waiting for a Promise that `onok` returns (a
  rejection keeps it open). Props: `title`, `footer` (a text, `null`, or a snippet that gets the buttons), `okText`, `cancelText`, `okType`,
  `okButtonProps`, `cancelButtonProps`, `confirmLoading`, `closable`, `closeIcon`, `mask` (`{ enabled, closable }`), `keyboard`, `centered`, `width`,
  `zIndex`, `container`, `destroyOnHidden`, `forceRender`, `focusable` (`trap`, `focusTriggerAfterClose`, `autoFocusButton`), `scrollLock`, `modalRender`,
  `class`, `style`, `wrapClassName`, `classNames` and `styles` (ten parts), `onafteropenchange` and `onafterclose`. The dialog zooms in from the
  place of the last click; the motion is off under `prefers-reduced-motion`. A Modal opened over another one adds no second dimming layer: the page is
  as dark as with one Modal, and the upper dialog stands on the mask of the lower one. Design tokens `--ads-modal-*` (light, dark and accessible).
- Static dialogs: `modal.confirm`, `modal.info`, `modal.success`, `modal.warning` and `modal.error` open a dialog with an icon, a title, a text and
  buttons, with no markup and no state, and `modal.destroyAll()` closes them all. A call returns a handle: `destroy()`, `update(patch)` and a
  promise, so `await modal.confirm(...)` is `true` for OK and `false` for Cancel, Escape and `destroy`. `onok` and `oncancel` may return a Promise
  (the button loads; a resolve closes, a rejection keeps it open). A static dialog is an alert dialog (`role="alertdialog"`, described by its text), has no
  close button, is not closed by a press on the mask, and focus starts on OK. `<ModalHost />` draws the static dialogs where it stands, so they see
  the context of that place; with none the library makes a layer in the body.
- The page of the `Modal` on the documentation site, with twenty examples and the tables of props, options, methods and tokens in English,
  Russian and Chinese. Checked with a real screen reader (Orca with Firefox): the document starts inside an open dialog, the page behind is not
  read, Tab stays inside. Not checked: NVDA, JAWS, VoiceOver, a phone screen reader, a real touch device. A Modal opened from inside a popup
  (the not-found area of a `Select`, say) is not supported: the press in the Modal is outside the popup and closes it; use `container`.

### Changed

- The layer of `Message` is kept reachable while a `Modal` is open (it carries `data-ads-overlay-keep`), so a message that is already on the page,
  or one that an OK button opens, is still read by a screen reader. Nothing else changes for `Message`.
- Internal, no change for users: the parts that every layer needs are now shared. Moving a panel out of its place in the page
  (`portal`) and waiting for a leave animation (`anim`) were taken out of `Popup`; `Popup`, `Tooltip` and `Select` behave as
  before. New shared part for the Modal and the Drawer (`overlay`): the page does not scroll while a layer is open and does
  not jump sideways, the page behind the layer is out of reach of the keyboard, the pointer and assistive technology, focus
  stays inside the layer and comes back, and Escape closes the topmost layer. None of this is exported from the package yet.
- Internal, no change for users: the icons of `Message`, `Select`, `Input` and `Menu` (the chevron, the tick, the cross, the clear disc, the eye, the
  search almond, the "…", the four status discs and the spinner) are drawn by one shared part, `internal/icons`, instead of four copies of the same file.
  Every icon is drawn exactly as before (the same markup, the same pixels in Chromium, Firefox and WebKit, the same class names), and the three spinners
  share one animation. The Modal uses the same part.

### Documentation

- `Menu`: a popup that opens beside a vertical menu is flipped to the side with more room but not moved inside the window, so on a
  screen narrower than the menu and its popup it can be cut off (the public demos of Ant Design differ here: React leaves it off
  the screen or opens it above, Vue pushes it over its menu, Angular does not flip). The page, the README and the specification now say
  so and advise `mode="inline"` there, and the examples with vertical menus are narrower on a phone, so their popups stay inside the
  screen; a test of the site checks it at 390 and 360 px.

### Tests

- The screen reader test of the `Radio` no longer depends on the name of the landmark ("main content") that Orca says first when the focus
  comes into the main region: on GitHub it said it in a first attempt and not in the retry of the same commit. A small module removes a
  leading landmark (and the "tab." of each key press) from what Orca said, and a unit test checks it with the phrase that had failed.

## [0.11.0] - 2026-11-18

### Added

- `Menu`, with `MenuItem`, `MenuSubMenu`, `MenuItemGroup` and `MenuDivider`: a list of choices for navigation. Three types:
  `horizontal` (a bar; items that do not fit move into a "…" item), `vertical` (submenus open in popups) and `inline`
  (submenus expand in place, with `inlineIndent`; `inlineCollapsed` narrows it to icons with a tip on every item and popup
  submenus). `theme` `light` or `dark`, and a submenu may have a theme of its own for its popup. The content is `items`
  (items, submenus, groups, dividers; `label` and `icon` as text or a snippet, `extra`, `title`, `disabled`, `danger`,
  `popupClassName`, `popupOffset`, `ontitleclick`, `popupRender`) or the markup components, in the order of the markup also
  after `{#if}` and `{#each}`. `bind:selectedKeys` and `bind:openKeys` (no `defaultSelectedKeys` or `defaultOpenKeys`),
  `multiple`, `selectable`, `triggerSubMenuAction`, `subMenuOpenDelay` and `subMenuCloseDelay` (seconds), `forceSubMenuRender`,
  `expandIcon`, `overflowedIndicator`, `overflowLabel`, `tooltip`, `classNames`, `styles`, `popupRender`, and the callbacks
  `onclick`, `onselect`, `ondeselect` and `onopenchange` (the user's changes only). Keys are strings. Accessibility follows the
  menu and menubar patterns of the WAI-ARIA Authoring Practices: one Tab stop on an item, the arrow keys, `Home`, `End`,
  `Enter`, `Space`, `Escape` and typing a letter; a selected item is `menuitemradio` (`menuitemcheckbox` with `multiple`) with
  `aria-checked`, so it is spoken; icons are hidden from assistive technology; ids are unique per menu; the keyboard and touch
  open a popup whatever `triggerSubMenuAction` says. Three colors of the Ant Design token table are below 4.5:1 (the selected
  item, the group title, the danger item) and so are two fills of the dark menu; `tokens-accessible.css` darkens them and the
  dark theme of the page needs no file. Forced-colors modes, `prefers-reduced-motion` and right-to-left are covered; selecting,
  hovering and focusing never move an item. Not checked with a real screen reader or on a real touch device. The page with
  examples, the API and the design tokens is on the documentation site, in English, Russian and Chinese.

### Changed

- Publishing to npm now waits for every check of the CI. A version tag starts three stages in `publish.yml`, and nothing is
  published unless all of them are green: a quick guard (the tag matches the version in `package.json`, the tagged commit is on
  `main`, the version is not in npm yet), then every job of `ci.yml` (lint, types, unit tests with coverage, the package, the
  browser tests of the library and of the site in three browsers), then `npm publish`. Before, the tag ran only lint, types, unit
  tests and the build, so a red browser test did not stop a release (the browser tests of 0.10.0 had not run when it was
  published). A red stage leaves npm untouched; a job that failed only because the runner could not install the browsers is run
  again with "Re-run failed jobs". Trusted Publishing is unchanged (the file is still `publish.yml`, the environment `npm`).
  The two browser jobs of the CI now run in the official Playwright image (`mcr.microsoft.com/playwright:v1.65.0-noble`), which already
  holds the three browsers and their system packages, so a job downloads and installs nothing at the start. Before, each run
  installed them with `apt`, and on 2026-11-18 the Ubuntu mirror of the runners was so slow (76 packages in 8 minutes) that every
  browser job of the day, the one of `main` included, timed out there before a test ran. `tests/ciPlaywright.test.ts` keeps the
  tag of the image equal to the version of Playwright in `package-lock.json`. In a container job Firefox does not start unless
  `HOME=/root` is set (the `$HOME` of the container belongs to another user), so the two steps that run Playwright set it, and
  the same test keeps it. `ci.yml` can now also be called from another workflow (`workflow_call`). The rules for AI assistants say how a release goes
  now: the tag is set right after the merge into `main`, and GitHub decides whether to publish.

### Documentation

- The rules for AI assistants say what a component checks on this machine before it is released: only its own browser tests, the
  tests of the components that import it or whose shared code it changed (extending the popup primitive checks `Select` and
  `Tooltip`), and the pages of these components on the site. The files that every new component adds its own lines to (tokens,
  the exports, the test stand, the registries of the site) no longer make the machine run everything; the planner of the checks is
  asked with the files of the component (`--files`). The full run of every component is done by the CI on GitHub. A port of a
  test server is checked for its owner, not only for being free: a run once went to the build of another worktree.
- The rules also describe a joint release of several finished components: one branch that gathers them, one CI run on GitHub, one
  version (+0.1.0 once, whatever the number of the new components) and one tag.

## [0.10.0] - 2026-11-18

### Added

- `Spin`: a loading indicator of four turning dots, with `spinning`, `delay`, `size` (`small`, `medium`, `large`; `default` is an
  alias of `medium`), `description` (a string or a snippet), `indicator` (a snippet), `percent`, `fullscreen`, `classNames` and
  `styles` for the parts `root`, `section`, `indicator`, `description` and `container`. Standalone it is only the indicator and renders
  nothing while it is not spinning; with children the content is dimmed (half opacity) and ignores the mouse and the text selection,
  and the indicator is centered over it. The API is inspired by Ant Design; the implementation is original for Svelte.
  - `delay` starts again every time `spinning` becomes true (also at mount), turning it off hides at once and a repeated true starts no
    second timer, so a quick load never flashes. Embedded, the content is not dimmed until the indicator appears, and a Spin that is
    spinning at mount is dimmed from the first paint, with no fade from full opacity.
  - `percent` draws a progress ring (`role="progressbar"`, named by the description or `aria-label`); `percent="auto"` is an
    indeterminate ring that turns, with no timer and no changing value for a screen reader (the Ant Design one is simulated in script).
  - `fullscreen` is a dimmed backdrop over the viewport, drawn in place (`position: fixed`), that blocks the pointer; it has no focus
    trap and does not lock the scroll, and the page says so. It leaves at once, so it never blocks the page after the loading ends.
  - A screen reader hears the `description` in a `role="status"` element; the covered content gets `aria-busy` (not `inert`: the
    keyboard still reaches it). A Spin with no description or name logs one warning in development.
  - Dots and ring are visible in forced-colors modes such as Windows High Contrast (the default indicator of Ant Design disappears there),
    and `prefers-reduced-motion` slows the turn instead of ignoring the setting. With `tokens-accessible.css` the description keeps 4.5:1
    and white text on the fullscreen backdrop keeps 4.5:1 over a white page.
  - Page of `Spin` on the documentation site, with 9 examples and the API, semantic parts and token tables in English, Russian and Chinese.
    Not checked with a real screen reader (Orca, NVDA, JAWS, VoiceOver); the page and the README say so.
  - Not taken: `tip` and `wrapperClassName` (deprecated in Ant Design), the function form of `classNames` and `styles`,
    `Spin.setDefaultIndicator` and `nzSimple`. A default `indicator` and `size` are reserved for ConfigProvider in v1.1.

### Documentation

- `npm run test:affected` no longer runs every browser test when a file in `screen-reader/` changes. Those tests use a real
  screen reader (Orca) and run only in the workflow `Screen reader` on GitHub (on `main`, on pull requests and by hand), never on
  this machine, so a change there has nothing to run here. Before, such a file was "unknown" to the plan and started the whole
  run, which took about half an hour. The rules for AI assistants say it too.

## [0.9.1] - 2026-11-17

### Fixed

- `Message`: the close button (`closable`) is easier to see. The cross was 12px with a thin line and no background, and next to the
  disc of an `error` message, which has a cross in it too, it did not read as a button. The cross is now 16px with a thicker
  line, the button has a faint background at rest (`--ads-message-close-bg`) and a stronger one on hover, in the light and
  the dark theme. The box keeps its 40px height. One token is new: `--ads-message-close-bg`.

## [0.9.0] - 2026-11-17

### Added

- **`Message`** (with `MessageHost`): a short notice at the top of the page that goes away by itself, opened by a call from
  code, from anywhere: `message.info`, `success`, `error`, `warning`, `loading`, `open`, `destroy` and `config`. The library
  makes the layer itself when the first message opens and removes it when the last has gone; a `<MessageHost>` in the app
  takes the messages over and holds the settings (`top`, `duration`, `maxCount`, `container`, `closable`, `labels`,
  `classNames`, `styles`, `stack`). A call returns a function that closes the message and is also thenable (`.then` runs
  when the message starts to close, so `await message.info(...)` waits for the close, as in React and Vue); a call with the
  `key` of an open message updates it in place. `content` is a string, a number or a snippet, `icon` a string, a snippet or
  `false`, and `class`, `style`, `classNames` and `styles` address the box and its parts. The timer waits while the pointer
  (not a touch), the focus or a hidden page holds it. New: `closable` (a close button of 24px; `Escape` closes the message
  that has focus in it) and `stack` (React 6.4.0: the newest message first, and past a threshold the others lie behind it as
  a pile that the pointer or focus opens). A role per type (`alert` for `error` and `warning`, `status` for the rest) and a
  hidden type word read before the text, translated through `labels`, where Ant Design React gives `role="alert"` to all and
  Vue and Angular give none. 23 `--ads-message-*` tokens, light, dark and accessible (`tokens-accessible.css` darkens the
  green and the amber icon to 3:1). Not checked: whether a screen reader announces a message when it opens, NVDA, JAWS,
  VoiceOver, a real touch device and a real Safari.

### Documentation

- The rules for AI assistants say how a component takes another component. Before the specification, the assistant checks
  `origin/main` for what the new component can reuse (whole public components, shared parts in `src/lib/internal/`) and, if a
  needed part is missing, stops and asks the owner to make it first instead of writing a copy. The specification gets a
  "Dependencies" section. There are three ways to depend: render the whole public component (when the user sees the same
  element and can set it with the same props, as `InputSearch` draws a `Button`), take a part or a primitive from `internal/` (when only
  a mechanism is needed, as the popup), or share state through a context, a rune class or an attachment (as `Breakpoints` of
  the `Grid`). `internal/` imports no component, components make no cycles, a component is imported only through a file that
  `src/lib/index.ts` exports, and a part is moved to `internal/` before its second consumer.
- The rules for AI assistants describe working on several components at once: a new component is made in its own
  `git worktree` on a branch `feat/<name>` from `origin/main` (the main folder is shared by the chats and is not touched),
  with its own ports for the tests, no heavy runs in two chats at the same time, additive edits in the files that every
  component changes, and, before the merge, the current `main` merged into the branch (not rebased, force-push is
  forbidden), a new green CI, the version counted from `main` at the moment of the merge, and the worktree removed after
  the release. A short request such as "let's make the `Menu` component" is now enough to start.
- `npm run check:docs` now also checks the dependencies between the components of the library. It fails on a cycle between
  components, on a component that `internal/` imports, on a component that reaches into another one's private files instead of a
  file the package exports, on a dependency that is not written down with its reason, and on a specification that has no
  "Dependencies" section or does not name the components and the primitives of `internal/` that the component uses. The
  specifications of `Button`, `Checkbox`, `Grid`, `Input`, `Radio`, `Select`, `Switch` and `Tooltip` got that section.

## [0.8.0] - 2026-11-17

### Added

- `Grid`: `Row` and `Col`, the 24-column layout, with `Breakpoints` to read the screen from code. A `Row` has `align`, `justify`,
  `gutter` (pixels, a CSS length, a value per breakpoint, or `[horizontal, vertical]`) and `wrap`. A `Col` has `span` (`0` hides it),
  `offset`, `push`, `pull`, `order`, `flex` and the responsive `xs`, `sm`, `md`, `lg`, `xl`, `xxl` and `xxxl`, each a span or an
  object of the same props. The API is inspired by Ant Design; the implementation is original for Svelte.
  - The gutter is a flex `gap`, not a negative margin with padding on the columns, so a `Row` is exactly as wide as its parent and
    never makes a page scroll sideways (the Ant Design `Row` does, an open issue since 2018). The boxes of the content are in the
    same places as in the Ant Design demos; a column's own background does not paint the gutter.
  - The responsive values are resolved in CSS (the component writes its values as custom properties and static media queries pick
    them), so the server and the browser render the same markup and nothing flashes on hydration. The breakpoints (576, 768, 992,
    1200, 1600 and 1920 px) are fixed and exported as `BREAKPOINTS`.
  - `Breakpoints` is a class with `xs` ... `xxxl` and `current`; its values are right on the first render in a browser (the
    Ant Design hook returns an empty object there) and it includes `xxxl`.
  - A single length in `flex` (`'100px'`) is a fixed width, as in the Ant Design demos, although their table says "applied as written".
  - `Row` and `Col` have no role and no state; `order`, `push` and `pull` change only how the columns are drawn, and the page says so.
  - Page of `Grid` on the documentation site, with 16 examples and the API tables in English, Russian and Chinese.

### Documentation

- The rules for AI assistants say how the examples of a component page are laid out and what state they keep: every group and
  every separate control on its own line (as in the demos of Ant Design), texts and controls not mixed (a caption above the
  control it names, its output under it, no loose text beside the controls), every component with a state of its own (two
  groups do not share a bound variable unless the example is about a shared value), and the page is checked on the built site
  by clicking in each group in both themes, with a site test that the groups are independent.
- On every page of a component the examples stand in two columns in the order of reading (1 | 2, 3 | 4) and one column on a
  phone. They used to flow in CSS columns, so a block that did not fit jumped to the top of the other column and the order
  depended on the heights, the language and the width. The rules for AI assistants forbid CSS columns for the list of examples,
  and a site test checks the order on every component page. A demo that needs room takes both columns (the placement demo of
  the `Tooltip`: in the right column a tip on the right turned to the left, and the demo no longer showed the right placements).
- On the page of `Input`, the examples "One-time code" and "One-time code options" show each `InputOTP` on a line of its own,
  with a short caption of the option it shows, instead of mixing the fields, their texts and each other in one flow.
- On the examples of every component page, the button that shows the code now looks different when the code is shown: the
  brackets `< >` turn into brackets with a slash `</>` (as in the demos of Ant Design) and the button keeps a tinted background,
  so the state can be read without pointing at it. Before, only the colour of the same glyph changed.
- The left menu and the menu on a phone show the names of the components in English only (`Button`, `Radio`, `Select`),
  without the Russian or Chinese translation beside them. The translated note stays in the heading of each component page.
  The rules for AI assistants say both, and the site tests check them in all three languages.

## [0.7.0] - 2026-11-16

### Added

- `Radio`, `RadioButton` and `RadioGroup`: one choice out of several that are all visible. A radio is a native
  `<input type="radio">` in a `<label>`; the group renders `options` (strings, numbers, booleans or objects with a text or
  snippet `label`, `disabled`, `title`, `id`, `required`, `class`, `style` and `onchange`) or holds your own `Radio` and
  `RadioButton` elements. `bind:value` and `bind:checked`, `onchange`, a function binding that lets the parent refuse a
  choice (the previous radio is put back), `optionType="button"`, `buttonStyle` (`outline` or `solid`), `size` (`middle` and
  `default` are aliases of `medium`), `orientation` and `vertical`, `block`, `disabled`, `name`, `classNames` and `styles` for
  the parts of each component, and `focus()` and `blur()`. `value` is a string, a number or a boolean; `null` and
  `undefined` mean nothing is selected. The group is `role="radiogroup"`, and its inputs share one native name, so the
  browser gives it the keyboard behavior of a radio group: one Tab stop on the selected radio, arrow keys that move and
  select (at the ends Chromium and Firefox wrap around and WebKit stops), and Space. A group without a `name` makes a
  unique one and is never submitted with a form (React submits its random name). The accessible colors, the dark theme
  and forced-colors modes are covered; selecting never changes the size of a control. Not checked with NVDA, JAWS or
  VoiceOver (a public report says VoiceOver may stop twice on a label that wraps the input and its text, the shape used
  here) or on a real touch device; Orca is checked by an automated test. The page with examples, the API and the design
  tokens is on the documentation site, in English, Russian and Chinese.

### Documentation

- The pages of `Switch`, `Checkbox`, `Input` and `Select` no longer have the "Focus and blur" example. `focus()` and `blur()` (and
  the `cursor` and `preventScroll` options of `Input`) stay in the methods table of each page, and their tests stay. The page of
  `Radio` has none either.
  The rules for AI assistants say the same for the pages of new components: a method with no visible result is a row of the
  API table and a test, not an example.

## [0.6.0] - 2026-11-15

### Added

- `Tooltip`: a short text tip for an element, built on the popup of the library. 12 placements that flip at the edge of
  the screen, an arrow (`pointAtCenter`), `hover`, `focus`, `click` and `contextMenu` triggers with delays in seconds,
  `bind:open` and `onopenchange`, `title` as text, a number or a snippet, `zIndex`, `container`, `destroyOnHidden`,
  `classNames` and `styles` for the `root`, `container` and `arrow` parts, and `anchor` to place the tip at an element
  you hold. The 13 preset colors and any CSS color work as `color`; the text is black or white, whichever contrasts
  more, so it reaches 4.5:1 (Ant Design draws white on every preset, which is below 4.5:1 on most of them). The tip has
  `role="tooltip"`, the trigger gets `aria-describedby` only while it is shown, it opens on keyboard focus as well as on
  hover (the default `trigger` is `['hover', 'focus']`; Ant Design for React: hover only), `Escape` closes it, and the
  pointer may rest in it. Not checked with a real screen reader or on a real touch device. The page with examples, the
  API and the design tokens is on the documentation site, in English, Russian and Chinese.

### Documentation

- The rules for AI assistants now ask to run, on the developer's machine, only the checks that a change affects
  (`npm run test:affected`, with `--dry-run` to see the plan and `--quick` for Chromium only) and to leave the full run to
  CI. The browser tests are chosen from the import graph of the library: a change in a component also checks the components
  that use it, and what imports cannot show (design tokens, configuration) runs everything. CI now starts on every pushed
  branch, and it has to be green before a branch is merged or released.
- The header of the documentation site is an ordinary block now: it scrolls away with the page instead of staying at the
  top of the screen. The sidebar and the table of contents stay in view under the top edge once the header has gone, and
  a link to a heading lands near the top.
- The rules for AI assistants add a quality matrix to the specification of every new component (rule 7a): for the
  accessibility pattern, forced colors, IME, touch, the three browsers, the lowest browser versions and a manual screen
  reader check it says whether a test covers it, a manual check with a date, or why it does not apply. A manual check that
  has not been done is marked as such on the README and the page of the component, and `npm run test:floor` joins the
  checks of a release.
- The README states the supported browsers and what has and has not been tested.

### Tests

- `npm run check:docs` also checks that the specification of a new component has a quality matrix that is filled in:
  every row is present, a test cell names files and scripts that exist, a manual check has a date, a row that does not
  apply has a reason.
- `screen-reader/`: tests with a real screen reader (Orca with Firefox, driven through Guidepup) for the Switch and the
  Checkbox: they assert what the screen reader says for the name and the state of a control and after Space. The workflow
  `Screen reader` runs them on a GitHub runner, apart from the CI of the library.

## [0.5.2] - 2026-11-13

### Fixed

- `Select` on a touch screen: an open list is no longer closed by the first touch of a scroll. A touch outside the
  list now closes it only as a tap: the finger comes up where it went down, the browser did not take the touch for
  scrolling, and no second finger went down. The list stays open while the page is scrolled with a finger, until an
  option is chosen or the user taps somewhere else. The mouse and the pen are unchanged.
- `Select` in Safari (WebKit): an option could not be chosen by a tap, because the browser sent no `click` to an
  element that has no click listener of its own (Svelte puts the handler on the document). Every option now has one.

### Documentation

- The documentation site on a phone: the menu behind the burger button was only 49 px high, so the link to the page
  with the list of components (and the one to the changelog) was cut off; it now fills the screen under the header.
- The components overview page: each card is now the name of the component and a drawn silhouette of it (before, every
  ready card showed the same two buttons). A ready component has blue lines, a solid border and an arrow, the whole card is
  the link; a planned one has grey dashed lines and no arrow. The state is told to screen readers only.

- The rules for AI assistants now allow studying the source code of single mechanisms of Ant Design, to understand a
  technique and judge it, and say on what conditions: the decision is written down before reading, only the mechanism in
  question is read, nothing is copied, ported or retold line by line, and what was read is recorded in the specification
  (date, question, what was read, by whom). Studying the public demos as a black box (geometry, recorded frames, screen
  readers) is listed as a way to compare behavior. The library stays an independent implementation.
- The rules for AI assistants now say that a branch merged into `main` is deleted, locally and on GitHub, and that a release
  is marked by its tag, not by a `release/*` branch.

### Tests

- `npm run test:floor` runs a smoke of the library in the engines of the lowest supported versions (Chromium 90 for Chrome 89,
  Firefox 85, WebKit 15.4) from the Docker images of old Playwright releases, with an audit that asks each engine whether it
  understands every selector, declaration and media query of the shipped CSS.

## [0.5.1] - 2026-11-13

### Fixed

- `Select`: an open drop-down list no longer lags behind its field while the page scrolls. The list used to be placed
  against the window and moved again after each scroll event, one frame late; it is now placed in the page, next to its
  field, so the browser moves both together. A field inside a fixed element (and a point anchor) keeps a list that stays
  on the screen with it. A field inside a scrolling element is still followed one frame late, as in Ant Design.
- `Select`: with the cursor over an open list that has nothing to scroll (a few options), the mouse wheel moved nothing
  in Chromium and WebKit, because the list held the wheel for itself. A list holds the wheel only while it scrolls.
- `Select`: a `container` that has a CSS `transform`, `filter` or `contain` no longer shifts the list away from its
  field.

### Changed

- The internal popup panel is moved with `transform` from the corner of its containing block, is as wide as the viewport
  at most, and is rounded to a device pixel; it writes nothing while the placement does not change. No public prop changed.

## [0.5.0] - 2026-11-12

### Added

- `Select`, `SelectOption` and `SelectOptGroup` components: a drop-down list in the modes single, `multiple` and `tags`,
  with `options` (strings, numbers, objects, groups, `fieldNames`) or the options written as markup, search
  (`showSearch`, `filterOption`, `filterSort`, `optionFilterProp`, `searchValue`, `onsearch`, `autoClearSearchValue`),
  tags with `maxTagCount`, `maxTagPlaceholder`, `maxTagTextLength`, `maxCount` and `tokenSeparators`, `allowClear`,
  `loading`, `size`, `variant`, `status`, `prefix`, `suffix`, custom icons, `optionRender`, `labelRender`, `tagRender`,
  `popupRender`, `notFoundContent`, `placement`, `popupMatchSelectWidth`, `listHeight`, `container`, `bind:open` with
  `onopenchange`, the callbacks `onselect`, `ondeselect`, `onclear`, `onfocus`, `onblur`, `onpopupscroll` and
  `oninputkeydown`, `classNames` and `styles` (eleven parts), and the methods `focus()` and `blur()`. The focused element
  is a `combobox` and DOM focus never leaves it; the list is a `listbox` in a panel that is put at the end of the page,
  flips at the edge of the screen and follows the field. Full keyboard support (arrows, Home, End, PageUp, PageDown,
  Enter, Space, Escape, Tab, Backspace, type-ahead), a polite live line that says the number of matches, or the
  empty-result text, while searching (`resultsText`), forced-colors support, light and dark themes. The type of an option object is `SelectOptionItem`.
  Planned later and reserved: `virtual`, `listItemHeight`, `maxTagCount="responsive"`, `labelInValue`, `showSearch` as an
  object, a locale mechanism for the built-in texts, `selectOnTab`, `selectionText` (an announcement of an option that was
  toggled in a field that searches). Known limitation until then: Orca says nothing when an option is toggled with Enter in
  such a field.
- The `--ads-select-*` design tokens, and group label and empty-result colors in `tokens-accessible.css`.
- A page for `Select` on the documentation site, in English, Russian and Chinese, with thirteen live examples, the API
  tables of the three components, the methods and the tokens.

### Tests

- `Select` was run with a real screen reader (Orca 50.3 with Chromium, real key events, in an isolated session) and its
  speech was checked: the name, the role, the value, the open list and its items, groups, `selected` and `unselected`, the
  clear button, an invalid state, and the number of matches and the empty-result text while searching. That found two
  defects, now fixed: Orca does not read a change of the text of a `role="status"` element, and an empty-result text that
  appears together with the list is not announced by a live region; the search status line is now a plain polite live
  region that says both. Mutation testing of `Select` (294 mutants) has a score of 100%.
- The tests of the library and of the site check `Select` in Chromium, Firefox and WebKit: the sizes, the layout while
  opening, closing, selecting, loading and clearing (with labels of different width, frame by frame during the
  animations), the panel, the keyboard, tags, forced colors and the page of the site.

## [0.4.1] - 2026-11-12

### Fixed

- `Switch` and `Checkbox` in forced-colors modes such as Windows High Contrast. The track and the handle of a switch and
  the bar of an indeterminate checkbox are backgrounds, which these modes replace, so a switch disappeared (only its text
  and the loading spinner were left) and an indeterminate checkbox looked unchecked. They are now drawn with system colors:
  an outlined off track, a `Highlight` on track, a handle in the text color, the bar in the text color, and the disabled
  system color for disabled controls. Sizes and layout are unchanged. Browser tests switch the mode on in Chromium,
  Firefox and WebKit.
- Documentation site: the four copy buttons (home page, examples, code blocks, install commands) announced "Copied" even when
  the browser refused to write to the clipboard. They now report the real outcome and say "Copy failed" when it failed, in
  English, Russian and Chinese.

### Tests

- The browser tests of the library and of the documentation site now run in Chromium, Firefox and WebKit, locally and in CI,
  which installs the three browsers. Tests that were slow in WebKit got longer timeouts or fewer browser round trips, and the
  test that needs the Chrome DevTools Protocol stays in Chromium only. None of the changes was a defect of a component.

- Real IME composition in Chromium (through the Chrome DevTools Protocol) is now also checked for a text area cut at the
  end of a composition, for `InputSearch` (the Enter that confirms a composition does not search, the next one does),
  and for `InputOTP` (a cell takes its character, or several, when the composition ends, and Backspace and the arrows
  during a composition are left to the IME). No component changed.

### Documentation

- `Input`: the documentation of `onchange` now says which event it receives. It is the native `input` event, or `compositionend`
  when a browser (Firefox, for one) ends an IME composition before its last `input` event. The text and the number of calls
  are the same; only `event.type` differs. The behavior of the component did not change.
- The rules for AI assistants now ask to check every property for deprecation before it is taken into an API: the
  current replacement name is used, a rename chain is recorded in the specification, and the decisions of Ant Design
  are judged only from public traces (deprecated properties, change lists, the issue tracker, package manifests).

## [0.4.0] - 2026-11-11

### Added

- `Input`, `InputTextArea`, `InputPassword`, `InputSearch` and `InputOTP` components: a text field family on native
  `<input>` and `<textarea>`. `Input` has `bind:value` (a function binding can refuse an edit), `type`, `disabled`, `readonly`,
  `size` (`large`, `medium`, `small`; `middle` and `default` are aliases of `medium`), `variant` (`outlined`, `filled`,
  `borderless`, `underlined`), `status` (`error` also sets `aria-invalid`), `prefix` and `suffix`, `addonBefore` and `addonAfter`
  (text or a snippet), `allowClear` (a native button that keeps focus in the field; the object form sets the icon, the name and the tab
  index), `showCount` and `count` (`max` as a soft limit, `strategy`, `show`, `exceedFormatter`), `maxlength`, `onchange(value, event)`
  on every edit, `onpressenter`, `onclear`, `classNames` and `styles` for the parts `root`, `prefix`, `input`, `suffix`, `clear` and
  `count`, and `focus({ preventScroll, cursor })` / `blur()`. `InputTextArea` adds `autoSize` (`true` or `{ minRows, maxRows }`).
  `InputPassword` adds `bind:visible`, `onvisiblechange`, `visibilityToggle` and `iconRender`. `InputSearch` adds `enterButton`,
  `loading`, `onsearch(value, event, { source })` and `searchIcon`. `InputOTP` has `length`, `mask`, `formatter`, `separator`,
  `onchange` (all cells filled), `oninput`, keyboard navigation, paste and `autocomplete`. A field is one element around the
  native control (a group element appears only with `addonBefore` / `addonAfter`), and the prefix, the suffix, the clear button
  and the count are its siblings, so the input keeps its focus and caret when they come and go. The IME composition is respected:
  Enter that confirms a candidate is not `onpressenter` or a search, and the text is cut by `exceedFormatter` when the composition ends.
  A native form reset is followed by a restore of the view to the state. `--ads-input-*` design tokens were added to `tokens.css`, and
  `tokens-accessible.css` darkens the border (3:1), the placeholder, the count and the clear icon (4.5:1 and 3:1) and the warning
  colors; the dark theme keeps these ratios without it. The comparison with Ant Design (React, Vue, Angular) and the decisions are in
  `specs/input.md`.
- Input page on the documentation site (English, Russian and Chinese): 21 live examples with their code, the API tables of all
  five components, the methods and the design tokens.
- Tests of the input family: unit and accessibility tests, mutation tests, Playwright tests of the visual states, IME, `autoSize`,
  layout (nothing moves when the text, the status, the visibility or the loading changes), right-to-left layout, a contrast matrix in
  both themes and the default colors, and tests that keep the Input page honest.

## [0.3.0] - 2026-11-10

### Added

- `Checkbox` and `CheckboxGroup` components. `Checkbox` is a native `<input type="checkbox">` inside a `<label>`
  with `bind:checked`, `indeterminate` (a "check all" look that is announced as mixed and changes only the
  appearance), `disabled`, `value`, `name`, `children`, `onchange(checked, event)`, `classNames` and `styles` for the
  parts `root`, `icon` and `label`, and the `focus()` / `blur()` methods. `CheckboxGroup` has `bind:value`, `options`
  (strings, numbers, or objects with a text or snippet `label`, `disabled`, `title`, `class`, `style` and `onchange`),
  custom markup with checkboxes inside, `disabled`, `name`, `onchange(value, event)` and `classNames` / `styles` for the
  parts `root`, `item`, `itemIcon` and `itemLabel`. A parent can accept or refuse a change with a function binding, or
  cancel it with `preventDefault()` in `onclick`. The selected values follow the order of the options. A native form
  reset is followed by a restore of the view to the state. The unchecked border and the hover fill are darker in
  `tokens-accessible.css`, so the border, the check mark and the focus ring keep 3:1 contrast in both themes.
  `--ads-checkbox-*` design tokens, `--ads-motion-duration-fast`, `--ads-motion-duration-slow` and
  `--ads-motion-ease-out-back` were added to `tokens.css`. The comparison with Ant Design (React, Vue, Angular) and the
  decisions are in `specs/checkbox.md`.
- Checkbox page on the documentation site (English, Russian and Chinese): ten live examples with their code, the API
  tables of both components, the methods and the design tokens.
- Tests of the Checkbox: unit and accessibility tests, Playwright tests of the visual states, a contrast matrix in both
  themes, a layout test (nothing moves when a checkbox toggles) and right-to-left layout, and tests that keep the
  Checkbox page honest.

### Changed

- `npm run test:mutation` accepts `--file=<component>` for a second component of a folder and runs every test file
  of the component (`--target=Checkbox` also runs the `CheckboxGroup` tests).

## [0.2.1] - 2026-11-10

### Added

- `svelte-ant-design/tokens-accessible.css`: an optional file, imported after `tokens.css`, with darker light-theme
  colors for the `-solid`, `-text` and link tokens and for the Switch tracks. With it every text pair is at least
  4.5:1 and every track and handle at least 3:1. The dark theme needs no extra file.
- Tokens `--ads-color-link`, `--ads-color-link-hover`, `--ads-color-link-active`, `--ads-button-text-hover-bg`,
  `--ads-button-text-active-bg` and `--ads-switch-loading-opacity`.

### Changed

- The default light colors of `Button` and `Switch` are now the values of the Ant Design token documentation:
  primary `#1677ff` (hover `#4096ff`, pressed `#0958d9`), danger `#ff4d4f`, links `#1677ff` (hover `#69b1ff`), a
  switch on `#1677ff`, off `rgba(0, 0, 0, 0.25)`. A text button now keeps its text color on hover and is tinted with
  `rgba(0, 0, 0, 0.04)`; a link button has its own hover and pressed colors; a loading switch is dimmed to `0.65`.
  These values are not WCAG AA for text (white on the primary fill is 4.10:1); the previous, darker values are in
  `tokens-accessible.css`. The dark theme is unchanged.
- The documentation site shows the default colors and checks the contrast of its own texts; the contrast of the
  library's components is checked by the library tests with the accessible file.

### Documentation

- The release rules for AI assistants now require `npm publish --dry-run` in a clean clone of the release
  commit before the version tag is pushed. The first release by tag stopped because the checks that run
  before publishing need a file that only `svelte-kit sync` creates; `npm test` now creates it itself.

## [0.2.0] - 2026-11-10

From this version on, releases are numbered without pre-release suffixes: a new component raises the
minor number and a fix raises the patch number. The versions before this one were published as alpha.

### Added

- `Switch` component: a native `<button role="switch">` with `bind:checked`, `onchange`, `onclick`,
  `disabled`, `loading`, `size` (`medium`, `small`, and `default` as an alias of `medium`),
  `checkedChildren` / `unCheckedChildren` (plain text or a snippet), `classNames` and `styles` for the parts `root`,
  `content` and `indicator`, and the `focus()` / `blur()` methods. A parent can accept or refuse a change
  with a function binding, or cancel it with `preventDefault()` in `onclick`. The track and the handle keep
  3:1 contrast and the text 4.5:1 in both themes, so the off track is darker than in the Ant Design design.
  Both on/off contents stay mounted and the switch keeps the width of the longer one, so it does not
  change size and nothing around it moves when it toggles.
  `--ads-switch-*` design tokens were added to `tokens.css`. The comparison with Ant Design (React, Vue,
  Angular) and the decisions are in `specs/switch.md`.
- Switch page on the documentation site (English, Russian and Chinese): nine live examples with their code,
  the API, methods and design tokens tables.
- Tests of the Switch: unit and accessibility tests, Playwright tests of the visual states, a contrast matrix
  in both themes and right-to-left layout, and tests that keep the Switch page honest.

### Changed

- The check of enum-like props (`RangeError` in development, a fallback in production) moved from `Button`
  to a helper shared with `Switch`. The behavior of `Button` is unchanged.
- The documentation site no longer shows alpha labels (header, menu, component pages, home page). The home
  page roadmap lists every ready component, and the texts that said only the Button was ready were updated.

### Documentation

- The rules for AI assistants now require comparing, for every prop, the value forms that React, Vue and
  Angular accept with the Svelte type, and treat any narrowing (for example `Snippet` only, where all three
  accept text too) as a decision for the maintainer.
- The rules for AI assistants now require checking in a browser, with contents of different widths, that
  toggling a component does not change its size or move its neighbours.
- The rules for AI assistants now describe what the maintainer's "запуш" means for a ready or fixed
  component: merge into `main`, bump the version (a minor for a new component, a patch for a fix, no
  pre-releases), push the version tag (npm publication through the existing workflow) and confirm that
  the site was updated.

## [0.1.0-alpha.2] - 2026-11-10

The library code is unchanged since 0.1.0-alpha.1; this release brings the documentation site and the
updated package metadata to the npm page.

### Added

- Documentation site, published on GitHub Pages: <https://prostreyd.github.io/ant-design-svelte/>. It has
  a home page, a **Docs** section (getting started, theming, dark mode, accessibility, FAQ,
  contributing) and a separate **Components** section with an overview and the Button page: eleven live
  examples that use the real component, the code of each example, an API table, and the design
  tokens the component reads. Three languages (English, Russian, Chinese), a light and a dark theme,
  search, and a layout for phones. The site is a SvelteKit app in `docs/`, prerendered to static
  files; `.github/workflows/pages.yml` builds and deploys it from `main`.
- Tests for the site: Vitest checks that the API and token tables match `Button.svelte`,
  `types.ts` and `tokens.css`, that every example runs, that translations are complete, and that every
  code snippet is valid; Playwright checks all pages in three languages, two themes and three screen
  widths (accessibility with axe-core, console errors, overflow) and the main interactions; a
  script checks links, anchors, titles, canonical URLs, hreflang links and the sitemap in the build.

### Changed

- `npm run dev`, `npm run build` and `npm run preview` now run the documentation site. It replaces the
  old demo playground (`demo/`, Russian only). The library build (`npm run package`) is unchanged.
- `package.json` `homepage` points to the documentation site, so the npm page links to it, and `keywords` gained
  `antd`, `design-system` and `ui-library`.
- The Button README links to the live examples instead of the removed playground.

## [0.1.0-alpha.1] - 2026-11-09

### Added

- Packaging test (`tests/packaging/tree-shaking.test.ts`): it packages a copy of the library with
  `svelte-package`, installs it into a throw-away app, builds the app with Vite, and checks that
  components the app does not import are not bundled, that an app importing only `VERSION` gets no
  Svelte runtime, and that `tokens.css` and the styles of the imported components are kept.

### Changed

- `package.json` declares `"sideEffects": ["**/*.css"]`, the field bundlers read to decide which
  modules they may drop. With it, an app that imports only `VERSION` gets no component code and no
  Svelte runtime (without it, 37 Svelte runtime modules stayed in the bundle). Unused components were
  already left out by Vite; the packaging test covers Vite only.

## [0.1.0-alpha.0] - 2026-11-08

### Added

- GitHub Actions workflow (`.github/workflows/ci.yml`): lint, type check, unit tests with the
  coverage thresholds, package and site builds, and the Playwright e2e tests on every push to
  `main` and every pull request.
- `package.json`: `repository`, `homepage`, `bugs`, and `keywords`, so the npm page links back to
  the project.
- MIT `LICENSE` and a project `README.md` with installation, usage, and development
  instructions, plus the Ant Design attribution and AI-use notice.
- `prepublishOnly` script: runs lint, type checks, tests, and `svelte-package` before
  publishing, so the published `dist/` is always fresh.

- **Button** — Ant Design-style button: `type` (primary/default/dashed/text/link),
  `size`, `shape`, `disabled`, `loading`, `danger`, `block`, `ghost`, `href`/`target`
  (renders a link), `htmlType`, `icon` and `children` snippets, `iconPlacement`,
  native attribute forwarding, delayed loading, `onclick` callback, and accessible
  disabled/loading behavior for buttons and links.
- Design tokens starter set (`--ads-*`) including Button tokens, exposed via
  `svelte-ant-design/tokens.css`.

### Changed

- Button: invalid `type`, `size`, `shape`, `htmlType`, `iconPlacement`, and `loading.delay`
  values still throw a `RangeError` while developing and in tests, but a production build now falls
  back to the documented default instead of breaking the page.
- `tokens.css` no longer sets `color-scheme: light` on `:root` (it affected the whole consumer
  application); the dark theme still sets `color-scheme: dark` under `[data-theme='dark']`. Tokens
  that only the documentation site used (`code-*`, `violet*`, `success*`, `bg-code`, `bg-subtle`,
  `primary-soft`, `font-family-code`) were removed from the published stylesheet.
- Coverage thresholds now apply to the whole `src/lib` instead of only `Button.svelte`.
- Package name: the library is published as `svelte-ant-design` (the former name was already
  taken on npm by an unrelated, unmaintained package). The CSS class prefix `ads-` and the
  `--ads-*` tokens are unchanged.
- Button: a loading button is no longer natively disabled. It keeps keyboard focus when loading
  starts, stays in the Tab order, and exposes `aria-disabled="true"`; clicks, Enter, Space, and
  form submission are still blocked. A button with both `disabled` and `loading` stays natively
  disabled.
- Button: a disabled or loading link is rendered without `href` and with `role="link"`, so it can no
  longer be opened with a middle click or from the context menu.
- Button: new accessible color tokens (`--ads-color-primary-solid*`, `--ads-color-primary-text*`,
  `--ads-color-danger-solid*`, `--ads-color-danger-text*`) replace the base palette for fills and
  text, and the focus ring is a solid color. Primary buttons are slightly darker than before so
  white text reaches 4.5:1; hover and pressed states are darker still. The base
  `--ads-color-primary*` and `--ads-color-danger*` tokens are unchanged.
- Button: `ghost` now also makes `default` and `dashed` buttons transparent; text and border colors
  come from the type and `danger`.

- Button now follows the documented React `medium` size default while retaining
  `middle` as a compatibility alias.
- Button design values, including focus and loading indicators, use CSS tokens.

### Fixed

- Button: the label of a `primary` button no longer takes the background color (invisible text) on
  keyboard focus, and `primary` + `danger` no longer shows blue text on red.
- Button: `danger` on `default`, `dashed`, `text`, and `link` keeps its danger palette on hover,
  focus, and press instead of turning blue.
- Button: `ghost` no longer fills with color on hover, and `ghost` + `danger` is red instead of blue.
- Button: a focused button no longer loses focus when `loading` starts.
- Button: `tabindex` passed to a link or button, and `aria-busy`/`aria-disabled` passed by the
  consumer, are forwarded instead of being silently dropped.
- Button: the focus ring and button text meet WCAG contrast (3:1 and 4.5:1) in the light and dark
  themes. Transitions are disabled and the spinner is slower under `prefers-reduced-motion`.

- Button: a pending `loading.delay` timer no longer restarts when the parent passes a
  new `{ delay }` object with the same delay value.
- Button: `download={false}` no longer renders a `download` attribute, which made the
  link download anyway; `download={true}` renders a bare attribute instead of `"true"`.
- Button: invalid `type`, `size`, `shape`, `htmlType`, or `iconPlacement` values throw a
  `RangeError` instead of rendering silently (an invalid `iconPlacement` used to hide the icon).
- Button: the demo API table documents every public prop, including `danger`, `ghost`,
  `block`, `target`, `rel`, `download`, `htmlType`, `form`, `name`, `value`, and `class`.
