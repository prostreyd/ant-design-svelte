# Select specification

Status: **agreed, workflow stage 2 is done** (2026-11-11); **implementation started 2026-11-12**. Decisions
1, 2, 3 and 5 were answered one by one; 4 and 6 to 10 were accepted with "давай" to the proposals shown;
decision 11 (result count announcement, added 2026-11-12 after the WAI-ARIA audit) was taken on 2026-11-12:
option (b). Prerequisite: the popup primitive of [popup.md](popup.md) (approach B, built and tested on
2026-11-11). Select is its first consumer, so this document also checked the contract of that primitive.
"Implementation notes" at the end lists the details that were settled while writing the code.

The comparison below uses public documentation, not implementation source code.

| Library | Page | Version / date checked |
|---|---|---|
| Ant Design (React) | <https://ant.design/components/select> | 6.7.0 (site navigation), 2026-11-11 |
| Ant Design Vue | <https://antdv.com/components/select>; the site renders client-side, so the API tables were read from the documentation markdown of the repository (`components/select/index.en-US.md`, docs text only, no component code; standing permission) | `main` branch docs, 2026-11-11; npm release 4.2.6 |
| NG-ZORRO (Angular) | <https://ng.ant.design/components/select/en> | 22.2.0 (site header), 2026-11-11. The demo code did not load in the fetched page, so demos are known by title and description only. |
| WAI-ARIA Authoring Practices | the combobox pattern, the "select-only" and "list autocomplete" combobox examples (both updated 12 August 2025) and the listbox pattern, <https://www.w3.org/WAI/ARIA/apg/patterns/combobox/> | 2026-11-11 |
| Deprecation and change records (rule 5.3) | React: <https://ant.design/changelog> and <https://ant.design/docs/react/migration-v6> (the v5 migration page returned 404); Vue: `CHANGELOG.en-US.md` of the repository (docs text); Angular: <https://ng.ant.design/docs/changelog/en>. Coverage limits are in "Deprecation check". | 2026-11-11 |

None of the three Ant Design pages has an accessibility or keyboard section. React has one FAQ item
(the a11y helper node exists only while the list is open; add `aria-label` yourself), Vue and Angular
have none. The a11y contract below is therefore our own, based on the WAI-ARIA combobox and listbox
patterns, not copied from Ant Design. Not documented anywhere, and decided by us below: what happens to
the search text on blur, which keys do what, how a value that matches no option is shown.

## Parts and elements

Three components: `Select`, for the three modes (single by default, `multiple` and `tags`), and
`SelectOption` and `SelectOptGroup`, which are written as children of `Select` and give the same options
as the `options` prop (decision 1: both ways are in v1.0).

DOM (our own; the React part list has `root`, `prefix`, `content`, `placeholder`, `clear`, `input`,
`suffix`, `popup.root`, `popup.list`, `popup.listItem`):

- `root`: `<div class="ads-select">`, the bordered box. Children in this order: `prefix`, `content`,
  `clear`, `suffix`. It is **one element for the whole life of the field**, so showing or hiding the
  prefix, the clear button or the loading icon never re-creates the focused element (the Input rule).
- `content`: holds the selection (one `item` in single mode, one per tag in `multiple`/`tags`), the
  `placeholder` while nothing is selected, and the `input` while searching.
- The focused element, **always inside `content`**, has `role="combobox"`:
  - not searchable: a `<div tabindex="0">` (the select-only pattern);
  - searchable (`showSearch`, and by default in `multiple`/`tags`): a native `<input type="text">`
    (the editable pattern). Switching between the two at run time re-creates the element; this is
    accepted because `showSearch` is a static choice in practice.
- The panel (`popup`) is the `Popup` of popup.md in a portal: `popup` (frame) > `list` (`role="listbox"`)
  > `listItem` (`role="option"`), with `role="group"` wrappers for option groups.

Icons (arrow, clear, check, remove, spinner, search) are drawn from scratch as small inline SVGs, as in
Input.

## API

Exported types: `SelectValue = string | number`, `SelectOption`, `SelectOptionGroup`,
`SelectMode = 'multiple' | 'tags' | 'default'`, `SelectSize = 'large' | 'medium' | 'middle' | 'small' |
'default'`, `SelectStatus = 'error' | 'warning'`, `SelectVariant = 'outlined' | 'filled' | 'borderless' |
'underlined'`.

`SelectOption = { value: SelectValue; label?: string | Snippet; disabled?: boolean; title?: string;
class?: string }`. `SelectOptionGroup = { label: string | Snippet; options: SelectOption[]; title?: string;
class?: string }`. A bare `string` or `number` in `options` is both the value and the label (the Checkbox
rule; React, Vue and Angular take only objects, so this is additive).

**Option text.** Search, type-ahead and the accessible-name fallback need plain text. The text of an
option is its `label` when that is a string, otherwise its `title`, otherwise `String(value)`. A snippet
`label` is only drawn.

**`SelectOption`** (child of `Select` or `SelectOptGroup`) has the props of the `SelectOption` object:
`value` (required), `label?: string | Snippet`, `disabled?: boolean`, `title?: string`, `class?: string`,
plus `children?: Snippet` (the content of the item in the list; when both `label` and `children` are given,
`children` is drawn and `label` is still the text). **`SelectOptGroup`**: `label: string | Snippet`,
`title?: string`, `class?: string`, `children: Snippet` (the `SelectOption`s of the group). Both render
nothing where they are written; they register with the closest `Select`. Outside a `Select` they throw in
development. With a non-empty `options` the children of `Select` are ignored (the Checkbox rule).

| Prop / callback | Svelte type | Default | Contract |
|---|---|---|---|
| `value` | `SelectValue \| SelectValue[] \| undefined` (`$bindable`) | `undefined` | Single mode: one value; `multiple`/`tags`: an array, and `undefined` means `[]`. `undefined` and `null` mean "nothing selected": the placeholder shows. `bind:value` for two-way use; plain `value={x}` is an initial value (no `defaultValue`, the Switch rule). A function binding can refuse or delay a change. A value that matches no option is shown as its own text (ours). |
| `mode` | `SelectMode` | single | `multiple` and `tags` take an array value; in `tags` a text that matches no option can be added as a value. `'default'` is the Angular name for single, accepted as an alias. |
| `options` | `ReadonlyArray<SelectValue \| SelectOption \| SelectOptionGroup \| Record<string, unknown>>` | `[]` | Values must be unique. Groups are entries with an `options` array. The last form of the union is for `fieldNames`: objects whose keys are not `label` and `value` cannot be typed as `SelectOption`. |
| `fieldNames` | `{ label?: string; value?: string; options?: string; groupLabel?: string }` | `label`, `value`, `options`, the key of `label` | Maps the keys of the objects in `options` (React 4.17.0, `groupLabel` 5.6.0; Vue the first three). `groupLabel` follows the mapped `label` key unless it is set (so a consumer who maps `label` once gets groups right). |
| `placeholder` | `string \| Snippet` | — | Shown while nothing is selected. Not a label: the field still needs an accessible name. |
| `disabled` | `boolean` | `false` | Not focusable, does not open; the clear button and the icons use the disabled colors. |
| `loading` | `boolean` | `false` | A spinner replaces the arrow (the width does not change). `aria-busy="true"` (ours). The list stays usable. |
| `size` | `SelectSize` | `'medium'` | As Input: `medium` is the React name, `middle` (Vue) and `default` (Vue, Angular) are aliases. Heights: large 40px, medium 32px, small 24px. |
| `variant` | `SelectVariant` | `'outlined'` | As Input. Vue's `bordered` is not taken (React deprecated it for `variant`). |
| `status` | `SelectStatus \| ''` | — | `error` red, `warning` yellow. `error` also sets `aria-invalid="true"` (as Input). Not given inside a `FormItem`: the status of the item; `''` refuses it ([form.md](form.md), Revision S). |
| `prefix` | `string \| Snippet` | — | Before the content, inside the field (React 5.22.0, Angular). |
| `suffix` | `string \| Snippet \| null` | the arrow | Replaces the arrow; `null` hides it (React 6.7.0; replaces the old `showArrow` and `suffixIcon`). A click on it opens the list like the rest of the field (React documents the opposite for a custom suffix and a workaround; ours is simpler, decision 9). |
| `allowClear` | `boolean \| { clearIcon?: string \| Snippet; label?: string; tabIndex?: number }` | `false` | As Input: a button shown when there is a selection and the field is neither disabled nor read-only. A click empties the value (`null`, or `[]` in `multiple`/`tags`), keeps focus in the field, and calls `onchange` then `onclear`. `label` is its accessible name (`Clear`, English). |
| `removeIcon`, `menuItemSelectedIcon`, `loadingIcon` | `string \| Snippet` | built-in | Custom icons: the remove button of a tag, the mark on a selected option in the list, the spinner (React 6.4.0 for the last; the first two are in all three libraries). |
| `showSearch` | `boolean` | single `false`; `multiple`/`tags` `true` | Makes the focused element a text input. Flat search props, decision 3. |
| `searchValue` | `string` (`$bindable`) | `''` | The current search text. |
| `onsearch` | `(value: string) => void` | — | Called on every edit of the search text, also for a change made by a token separator, and when the component clears the text (on close, on blur, after a selection with `autoClearSearchValue`): the server-side search of a consumer needs to see the reset. |
| `filterOption` | `boolean \| ((input: string, option: SelectOption) => boolean)` | `true` | `true` filters by `optionFilterProp`; `false` leaves the list as given (server-side search; Angular `nzServerSearch`). |
| `filterSort` | `(a: SelectOption, b: SelectOption, info: { searchValue: string }) => number` | — | Orders the filtered options (React and Vue; the third argument is React 5.19.0). |
| `optionFilterProp` | `string \| string[]` | `'label'` | Which fields of an option the text is matched against (React `string[]` since 6.1.0). Default is decision 8. |
| `autoClearSearchValue` | `boolean` | `true` | `multiple`/`tags` only: clear the search text after a selection. |
| `maxTagCount` | `number \| 'responsive'` | — | `multiple`/`tags`: show this many tags, the rest collapse into a `+ N ...` tag. `'responsive'`: as many as fit in one row ("Responsive tags" below; reserved by decision 2, taken 2026-12-01). |
| `maxTagPlaceholder` | `string \| Snippet<[omitted: SelectOption[]]>` | `+ N ...` | Content of the collapsed tag. |
| `maxTagTextLength` | `number` | — | Longer tag text is cut with an ellipsis. A negative number or `NaN` throws while developing and does not cut in production (2026-12-23). |
| `maxCount` | `number` | — | `multiple`/`tags`: at most this many values; the rest of the options become disabled while it is reached (React 5.13.0, Angular `nzMaxMultipleCount`). |
| `tokenSeparators` | `string[]` | `[]` | `multiple`/`tags`: typed or pasted text is split at these characters into values. Values beyond `maxCount` are dropped (Angular 19.2.2). The function form of React 6.5.0 is not taken (its meaning is not on the page). |
| `tagRender` | `Snippet<[tag: { value: SelectValue; label: string \| Snippet; closable: boolean; onclose: () => void }]>` | — | Custom tag (React, Vue). Decision 6. |
| `optionRender` | `Snippet<[option: SelectOption, index: number]>` | — | Custom content of an option in the list (React 5.11.0, Vue `option` slot, Angular `nzCustomContent`). The selection keeps the plain label. |
| `labelRender` | `Snippet<[option: SelectOption]>` | — | Custom content of the selected value in the field (React 5.15.0, Angular `nzCustomTemplate`). |
| `notFoundContent` | `string \| Snippet` | an `Empty` | Shown in the panel when no option remains. Without it: `Empty` with `image="simple"` and the text `No data` (since 2026-12-03, `specs/empty.md` S1 to S4; the React text, Vue and Angular say `Not Found`). A given text or snippet replaces the whole `Empty`. |
| `resultsText` | `(count: number) => string` | `1 result`, `N results` | Text of the polite status line that announces the number of matches while searching (decision 11, ours; none of the three libraries has it). English like the other built-in texts. |
| `open` | `boolean` (`$bindable`) | `false` | The list is shown. `bind:open` for controlled use. |
| `onopenchange` | `(open: boolean) => void` | — | Called once per change of the open state caused by the user, not for a change made by the parent. |
| `placement` | `'bottomLeft' \| 'bottomRight' \| 'topLeft' \| 'topRight'` | `'bottomLeft'` | Preferred side of the panel; it flips at the edge (popup R2). |
| `popupMatchSelectWidth` | `boolean \| number` | `true` | `true`: the panel is at least as wide as the field (popup R5, a minimum); a number: that width in px, but never narrower than the field; `false`: the width of its content. |
| `listHeight` | `number` | `256` | Maximum height of the list in px; it scrolls beyond that. On a low screen the list is only as high as the room on its side of the field, down to 120px (2026-12-25). Anything but a number above 0 throws while developing and means 256 in production (2026-12-23). |
| `container` | `HTMLElement \| ((anchor: HTMLElement \| null) => HTMLElement)` | `document.body` | Passed to the popup (popup R10). A Select inside another popup passes the parent of its field. React and Vue name it `getPopupContainer`. |
| `popupRender` | `Snippet<[list: Snippet]>` | — | Wraps the list with custom content (React 5.25.0, Vue `dropdownRender`). Clicks in the added content must not blur the field (popup R12): the panel stops that by default. |
| `defaultActiveFirstOption` | `boolean` | `true` | Highlight the first option when the list opens or the filter changes. |
| `onchange` | `(value: SelectValue \| SelectValue[] \| null, option: SelectOption \| SelectOption[] \| undefined) => void` | — | Called once per user change with the new value and the option object(s); not for a change made by the parent. After a clear the value is `null` and the option `undefined` (single), or both are `[]`. A new tag has `{ value: text, label: text }`. |
| `onselect` | `(value: SelectValue, option: SelectOption) => void` | — | A value was selected (React, Vue). |
| `ondeselect` | `(value: SelectValue, option: SelectOption) => void` | — | `multiple`/`tags` only: a value was removed. |
| `onclear` | `() => void` | — | After the clear button emptied the value (React 4.6.0, Angular `nzOnClear`). |
| `onfocus`, `onblur` | `(event: FocusEvent) => void` | — | Focus entered or left the field. Moving focus between the field and its own panel does not count (the panel never takes focus). |
| `onpopupscroll` | `(event: Event) => void` | — | The list scrolled (React, Vue; Angular `nzScrollToBottom` is this event plus a check). |
| `oninputkeydown` | `(event: KeyboardEvent) => void` | — | A key went down in the focused element (React `onInputKeyDown`). |
| `classNames` | `Partial<Record<'root' \| 'prefix' \| 'content' \| 'placeholder' \| 'item' \| 'clear' \| 'input' \| 'suffix' \| 'popup' \| 'list' \| 'listItem', string>>` | — | Decision 7. `item` is a selected value or tag (ours); `popup`, `list`, `listItem` are React's `popup.root`, `popup.list`, `popup.listItem`, written flat. |
| `styles` | the same keys, `Record<string, string \| number>` | — | The Switch contract (kebab-case, numbers as-is, written after our own). |
| `class`, `style` | `string` | — | Root element. |
| Native attributes | `HTMLAttributes<HTMLElement>` | — | Forwarded to the focused `role="combobox"` element: `id` (so `<label for>` works), `aria-label`, `aria-labelledby`, `aria-describedby`, `tabindex`, `data-*`, `autocomplete` (default `new-password`, the React default, so browsers do not offer saved values in the search box), handlers. The component owns `role`, `aria-expanded`, `aria-controls`, `aria-activedescendant`, `aria-autocomplete`, `aria-multiselectable` and `aria-invalid`. |

**Methods** (through `bind:this`): `focus(options?: FocusOptions)` and `blur()` (all three libraries; none
has `scrollTo`).

Enum props (`mode`, `size`, `variant`, `status`, `placement`) follow the Button rule: outside the contract
they throw a `RangeError` in development and tests and fall back to the default in production.

## Поведение / Behavior

- **A list wider than the room beside its field** (2026-12-03): the panel flips above or below as before, and along the
  field it takes the other alignment when that sticks out less, and is moved into the window when both do (`adjustAlign` of
  the popup primitive, as the menu of a `Dropdown`). In black box, `ant-design-vue` 4 moves such a list into the window;
  `antd` 6 turns it to the other side, where it can leave the window by the left edge.
- **Opening.** A click (press) on the field, except on the clear button and the remove button of a tag,
  opens the list, and a second click closes it; in a searchable field a click on the text only opens it, so
  that the caret can be placed. Focus alone does not open it. The keys that open it are in the A11y table.
- **Selecting.** A click or Enter on an option selects it. Single mode: the value changes, the list
  closes, the field keeps focus. `multiple`/`tags`: the value is added (or removed if already selected),
  the list stays open, and the search text is cleared when `autoClearSearchValue` is on. The callbacks
  run in this order: `onselect` (or `ondeselect`), then `onchange`. Selecting the already selected value
  in single mode closes the list and changes nothing (no callbacks).
- **Search.** With `showSearch`, typing filters the list live; the first match is active (when
  `defaultActiveFirstOption`). The default filter is a case-insensitive "contains" on the fields named by
  `optionFilterProp`. When nothing matches, the panel shows `notFoundContent` (a screen reader hears the
  same text from the status line, see A11y). **On close or blur the search text is cleared and the selected label
  shows again** (single mode) (ours; no library documents it). In `tags` mode, Enter adds the typed text
  as a value (an existing option when it matches, see "Typed text" below), **unless the user moved the highlight
  to an option with the arrow keys or the pointer: then Enter selects that option** (ours; React lists the
  typed text as the first item of the list, which would add a row the list does not otherwise have).
- **Typed text** (2026-12-25). Enter in `tags` and a separator choose the same option: the one whose text or value is exactly
  the typed text, or else the one whose text differs only in the case of the letters. So `beta` chooses `Beta` and makes no second
  tag beside it; with both `IT` and `it` in the list each is reached by its exact text. Among options that differ only in the case
  one that is not disabled goes first; when all are disabled, nothing is added. The case of a `value` always counts. A tag
  that differs from the text of an option only in the case of its letters cannot be typed (ours; in black box `antd` 6 and
  `ant-design-vue` 4 make a second tag: they show the typed text as the first row of the list, and we have no such row). Until
  then Enter wanted the exact case and a separator did not.
- **`tokenSeparators`.** `multiple`/`tags` only: typing or pasting `Lucy,Jack` with `,` as a separator
  turns each part into a value (an existing option's value, or a new tag in `tags`; in `multiple` a part
  that matches no option is dropped). A separator typed inside an IME composition is a part of it (the space between two
  syllables); the text is split when the composition ends (2026-12-25).
- **Tags.** Each selected value is a tag with a remove button. The remove button is not in the Tab order
  and has an accessible name (`Remove <label>`, English); with the field focused, Backspace on an empty
  search text removes the last tag (ours; common, not documented by Ant Design). A press on a remove
  button does not open the list (React documents that a custom close icon opens it unless the press is
  stopped: ours stops it).
- **Responsive tags** (`maxTagCount="responsive"`, 2026-12-01; the row is the shared part `internal/tags`,
  `specs/selection-tags.md`).
  - **T1.** The tags, the `+ N ...` tag and the search field stand in one row; the field never grows in height.
  - **T2.** The leading tags that fit next to the `+ N ...` tag (and the search field of a searchable field) are
    shown. The others stay in the page, so that their width is known, invisible and out of the Tab order and the
    accessibility tree. The `+ N ...` tag counts them and takes the content of `maxTagPlaceholder`, whose snippet
    gets the hidden options.
  - **T3.** When everything fits there is no `+ N ...` tag.
  - **T4.** When not even one tag fits, only the `+ N ...` tag is shown; a field too narrow for it cuts it.
  - **T5.** Typed search text takes room, so fewer tags are shown, and the field stays one row. A text that fills
    the whole field squeezes the `+ N ...` tag out (React wraps such a text to a second row: ours does not, a
    field that changes its height while it is typed in moves what is under it).
  - **T6.** A change of the width of the field, of the selection or of the content of a tag gives the new row
    without a frame in between.
  - **T7.** Before the page is alive (the server render) all the tags stand in the one row, cut at its end.
  - **T8.** `tagRender`, `maxTagTextLength` and `disabled` work with it; `Backspace` removes the last value also
    when its tag is hidden (as with a number).
  - **T9.** A single field ignores it. A searchable field still describes itself with the text of every selected
    value; a field that does not search holds the shown tags as its own text (as with a number).
- **Groups.** A group label is not an option: it is not focusable, not selectable, and is skipped by the
  arrow keys. While searching, a group with no matching option is hidden.
- **Children markup.** `SelectOption` and `SelectOptGroup` register with the `Select` through a context
  (the Checkbox group mechanism) and give the same options as `options`. Their order is their position in
  the markup, also after `{#each}` or `{#if}` inserts or moves one: mount order alone is not enough (an
  option inserted in the middle mounts last), so each option leaves an invisible placeholder and the
  `Select` sorts by document position. The `Select` renders its `children` once in a hidden area written
  **before** the field, so the options exist while the list is closed and the field can show the label of
  the selected value, also in a server render; a test covers that.
- **Disabled options** are skipped by the arrow keys and cannot be selected; they are visible and
  `aria-disabled="true"`. With `maxCount` reached, the unselected options are in this state too.
- **Value that matches no option** is shown as its own text. In `multiple` it is a tag that can be
  removed.
- **Focus** stays in the field the whole time: the panel never takes it, and a press inside the panel is
  stopped from blurring the field (popup R12). The active option is shown by `aria-activedescendant`. It
  is scrolled into view when the arrow keys move it, and each time the list opens (browsers do not do this for
  `aria-activedescendant`). An input of the consumer in `popupRender` can take the focus; when the list then closes by a
  choice or by Escape, the focus goes back to the field, without `onfocus` or `onblur` (2026-12-25). After a press outside or
  Tab it goes where the user sent it.
- **Closing.** Outside press, Escape, Tab, selecting in single mode, and blur close the list. `onopenchange`
  is called once per change.
- **Loading** shows the spinner in the place of the suffix (the arrow, a custom `suffix`, or the
  hidden slot of `suffix={null}`): the state has to be visible (ours).
- **Selected mark.** The check mark of a selected option is shown in `multiple`/`tags` (as in the three
  libraries); in single mode only when `menuItemSelectedIcon` is given. Its slot is always reserved, and so is the room for
  the bold text of a selected option, so a selection never changes the width of the list. An option drawn by a snippet
  (`optionRender`, `label`, `children`) has no such copy of its text: there a bold text can make the list wider.
- **Highlight on a selected option** (2026-12-25). A selected option under the highlight has a layer of the color of its own
  text (8%) over its background, for the keys and for the pointer: the option Enter acts on is seen also among selected ones, and
  it still looks selected. The layer comes from the text color and not from `--ads-select-option-active-bg`, so it is seen on any
  `--ads-select-option-selected-bg`, and an opaque active color of an app cannot hide the selected one.
- **Clear.** The button keeps its place in the layout and is hidden with `visibility` while there is
  nothing to clear, so the field does not change size when it appears (the Input rule).
- **Width.** The field fills its container like `Input` (`width: 100%`); a consumer sets the width with
  `class` or `style` (ours; Ant Design sizes the field by its content, which makes it grow and shrink with
  the selected label, against the rule below). Where the place takes its width from what is in it (`flex: 1`, a `1fr` column, a
  table cell), the plain text of a single field, a value or a placeholder, asks for at most 10em (2026-12-25): a text of a usual
  length stays whole beside an `Input`, and a longer one is cut with an ellipsis and does not widen the page. With `width: auto`
  the field is as wide as its text, up to the room. Three things still hold their whole width: tags (`maxTagTextLength` cuts
  them), a label drawn by a snippet, and a text with a look of its own (`classNames` or `styles` for `item` or `placeholder`);
  there `min-width: 0` on the element around the field helps. In a compact block the value stays whole (specs/space.md, C15).
- **Layout.** The field never changes size when it opens, closes or selects. Single mode: a long label is
  cut with an ellipsis, it never widens the field. `multiple`/`tags`: the field grows in height as tags
  wrap, never below the height of its size, and neighbours move only for that reason. With
  `maxTagCount="responsive"` it keeps one row (T1).
- **Reactivity.** Changing `options`, `value`, `mode`, `size`, `disabled`, `loading` or a snippet
  re-renders correctly; changing `options` while the list is open keeps the active option when it still
  exists. When there was none (the options came later), the option an opening would highlight is highlighted.
- **RTL.** The layout mirrors (logical properties); `placement` mirrors with it (popup R15).

## A11y

Our own contract from the WAI-ARIA combobox and listbox patterns. Notes where the pages disagree with
each other are marked.

- **Roles.** The focused element is `role="combobox"` with `aria-expanded` (`true`/`false`),
  `aria-controls` (the id of the listbox, popup R14, set while open) and `aria-activedescendant` (the id
  of the active option, while open and one is active). `aria-haspopup` is implicit (`listbox`). A
  searchable field adds `aria-autocomplete="list"`. The panel's list is `role="listbox"`, with
  `aria-multiselectable="true"` in `multiple`/`tags`; options are `role="option"`, groups are
  `role="group"` named by their label (`aria-labelledby`).
- **Selected state.** Selected options have `aria-selected="true"`, the others `aria-selected="false"`
  (the listbox pattern). The combobox examples put `aria-selected` on the *active* option only; that
  works for a single list where selection follows focus, but not for a list with several selections, so
  we follow the listbox page and mark the **selected** ones. This divergence is tested with axe.
- **Name.** An accessible name is **required** and comes from the consumer: `<label for={id}>`,
  `aria-labelledby` or `aria-label` (the `id` is forwarded to the combobox element). The placeholder is not
  a name. A group's name is its label. A `<div>` is not labelable, so a `<label for>` does not name it
  natively: when the field is not searchable, the labels that point at its `id` are found when the field mounts and when
  it takes focus, and a click on such a label (but not on a link or a button in it) focuses the field, also in a `FormItem` (`specs/form.md`). Without
  `aria-label` and `aria-labelledby` the field also refers to them by `aria-labelledby` (a label without an `id` gets one).
  The listbox of the panel takes the name of the field (`aria-label`, `aria-labelledby`, the found labels,
  or the field itself for a native `<label for>` of the `<input>`), because an unnamed listbox is a
  violation.
- **Value for assistive technology.** A searchable field's `<input>` holds the search text, not the
  selection, so the selected text is exposed through `aria-describedby` (the consumer's ids, then a hidden
  element with the selected texts). A non-searchable field holds the selection as its own text, as in the
  select-only example of the APG, and nothing is added to it (`aria-describedby` there would say the value twice).
- **No box of its own around that text.** In a non-searchable single field the value and the placeholder are plain inline content
  of the focused element, which is itself the block that cuts a long text with an ellipsis. Inside the field, an element with a
  block box (a flex item is one) or with `overflow: hidden`, even an inline one, makes Orca say neither (measured 2026-11-26).
  So `classNames.item` and `styles.item` style inline text there: a width, `text-align` or a background across the field does not
  apply to it. Content of `labelRender` that makes boxes of its own is not said by Orca either. Tested in `e2e/select.spec.ts` and
  `screen-reader/select.spec.ts`. A **non-searchable field with several values stays silent** in Orca: its tags are boxes and hold the
  remove buttons.
- **`status="error"`** sets `aria-invalid="true"`; `loading` sets `aria-busy="true"`; `disabled` is native
  on the `<input>` and `aria-disabled="true"` plus no `tabindex` on the `<div>`.
- The arrow, search and loading icons are decorative (`aria-hidden`; React 6.7.0). The clear and remove
  buttons are native buttons: Enter and Space activate them (React 6.6.1), they show a focus ring, and
  they are named (`allowClear.label`, `Remove <label>`).
- **Keyboard**, DOM focus stays on the field; "active" is the highlighted option:

| Key | List closed | List open |
|---|---|---|
| Down | opens, active = the selected option or the first | active = next option (stops at the end) |
| Up | opens, active = the last option | active = previous option (stops at the start) |
| Alt+Down / Alt+Up | opens, active unchanged (Alt+Up: nothing) | Alt+Up: selects the active option and closes (APG) |
| Enter, Space (not searchable) | opens | selects the active option; Space and Enter in `multiple` toggle it and keep the list open |
| Enter (searchable) | `tags`: adds the text; otherwise nothing | selects the active option (`tags`: or adds the text) |
| Space (searchable) | types a space | types a space |
| Escape | nothing | closes, keeps the value, focus stays |
| Home / End | opens, active = first / last | active = first / last (searchable: moves the text caret instead) |
| PageUp / PageDown | nothing | active moves 10 options, or to the first / last |
| Tab / Shift+Tab | moves focus on | closes the list, keeps the value, moves focus on (decision 5) |
| Printable character (not searchable) | opens, active = first option starting with the typed text; repeating one character cycles | same type-ahead |
| Printable character (searchable) | opens and types | types and filters |
| Backspace (empty search, `multiple`/`tags`) | removes the last tag | removes the last tag |

- **Live region.** Selecting a value does not need an extra announcement (the combobox value changes). While
  searching, one visually hidden live line in the panel (`aria-live="polite"` and `aria-atomic="true"`, with no
  `role="status"`, see the implementation notes) says how many options match (`3 results`, or
  what `resultsText` returns; decision 11), or, when nothing matches, the empty-result text (`No data`, the
  `notFoundContent` text, read from the element, so a snippet works; a `popupRender` that does not draw the list has no such
  element, and the line says the number, 0). The visible empty-result text is not a live
  region of its own: a text that appears together with the panel (the list opens empty on the first key that matches
  nothing) is not announced by a live region, so the status line carries it. The line is empty while the list is
  closed or the search text is empty, it is written 300 ms after the list stopped changing (so a fast typist hears the
  last message only, and the region exists before it first speaks), and during an IME composition nothing is written
  until the composition ends.
- **Forced colors** (Windows High Contrast, `forced-colors: active`; found on the Switch and the Checkbox on
  2026-11-12, where a state drawn only with a background disappeared): the system replaces backgrounds. The panel
  has a 1px border in this mode, the active option takes `Highlight` and `HighlightText` (and opts out of the color adjustment:
  Chromium draws a plate of the page color behind a forced text, and the text was not seen on it), the selected option
  keeps a mark drawn with a border, which no other option shows, a disabled option and a disabled field (text, border, arrow) use `GrayText`,
  and the arrow, search, clear and remove icons are drawn with `ButtonText` (an icon drawn as a background or a
  mask would vanish). Tested like the Switch and the Checkbox.
- **Required and assistive technology notes.** `aria-required="true"` passes through the native attributes to the
  combobox element. Support for `aria-activedescendant` in iOS VoiceOver has been weak, so the component is checked
  by hand there before its release.
- `:focus-visible` ring from the tokens, at least 3:1 against the page background (on the root while the
  focused element is inside it).
- **Contrast.** As in Input: the default light set is Ant Design's and may not reach WCAG AA; the border,
  placeholder, arrow, clear and remove icons, the selected-option mark and the selected-option background
  are checked on `tokens-accessible.css` and the dark theme; the `color-contrast` rule is not applied to
  the library's own components in the site's e2e, but is applied to everything else.
- `prefers-reduced-motion: reduce` removes the panel animation and the spinner speed-up (popup R11).
- Axe checks every state: closed, open, searching, multiple with tags, groups, disabled, loading, error;
  an unnamed Select is reported (negative check).
- **Screen reader (Orca, 2026-11-20).** `screen-reader/select.spec.ts` drives Orca with Firefox through Guidepup (run in Docker; the whole suite of 13 files passed twice in a row). Orca says the name of the field from its `<label for>`, "combo box" and "opens popup" ("editable combo box" for a searchable field), the list with its number of items, each option as "not selected" (a selected one by its name alone), a disabled option skipped by the arrows, the label of a group with its first option and again when the arrows enter the next group, the selected values of a searchable field ("Ada, Grace"), and "1 result" after a search. **The value (2026-11-26).** The first run of this test found that Orca did not say the value of a field that is not searchable. The cause was the layout of the field, not the markup: the same markup on a bare page, and the select-only example of the APG written the same way, are read. With the fix Orca says the value and the placeholder of a single field (see "No box of its own" above); a non-searchable field with several values is still silent. NVDA, JAWS and VoiceOver are not checked.

## Colors, tokens and sizes

The height of the field comes from the tokens of `Button`, as for Input (`specs/input.md`, "Height").

Our own token names `--ads-select-*` (the field reuses the Input tokens where the look is the same), with
values from the public Ant Design token table checked **at implementation time**: field background,
hover and active border, outline, tag background/border/height (three sizes), disabled colors, option
height, font size, padding, hover (active) background, selected background, color and weight, the clear
background, the arrow reserve and the layer `--ads-dropdown-z-index` (1050, popup.md). Not fixed here:
the option height (Angular documents 32px; a React FAQ item mentions 24px for the virtual list item,
and the token's value was not read). Colors for the accessible set are our own, chosen for contrast.

## Scope v1.0 (CLAUDE.md section 5.4)

- **Ядро (React ∩ Vue ∩ Angular, or React ∩ Vue with the same semantics):** the value and its change
  callback with the option(s); `mode` (single, `multiple`, `tags`); `options` with groups, and the `SelectOption` / `SelectOptGroup` children (decision 1); `disabled`;
  `loading`; `allowClear`; `placeholder`; search (`showSearch`, filtering, `onsearch`, `searchValue`,
  `autoClearSearchValue`); `maxTagCount` (a number), `maxTagPlaceholder`, `tokenSeparators`;
  `notFoundContent`; `size`; `status`; `placement`; `popupMatchSelectWidth`; `listHeight`; `open` and its
  callback; `container`; custom icons (`suffix`, `removeIcon`, `menuItemSelectedIcon`, `clearIcon`);
  `optionRender`; `popupRender`; `fieldNames`; `optionFilterProp`; `defaultActiveFirstOption`; the
  callbacks `onselect`, `ondeselect`, `onclear`, `onfocus`, `onblur`, `onpopupscroll`; `focus()`, `blur()`;
  `variant` (React and Angular; Vue has the older `bordered`).
- **Дешёвые React-дополнения (≤ 1 день):** `prefix` (React 5.22.0, Angular); `maxCount` (React 5.13.0,
  Angular); `labelRender` (React 5.15.0, Angular); `maxTagTextLength` (React, Vue); `oninputkeydown`;
  `filterSort` (React, Vue); `loadingIcon` (React 6.4.0); `autoComplete` default. Each is a few lines
  over the core. `classNames`/`styles` are **not assumed cheap**: about a day, decision 7. `tagRender` is
  medium (the tag, its remove button and the press handling): decision 6.
- **Отложено на v1.1 (name and contract reserved now, additive later):** see decisions 2 to 5:
  `virtual` (`boolean`, default `true`) with
  `listItemHeight`; `labelInValue` (the value becomes
  `{ value, label }`); `showSearch` as an object (the keys of React 6: `filterOption`, `filterSort`,
  `onSearch`, `searchValue`, `optionFilterProp`, `autoClearSearchValue`, `searchIcon`), which would
  accept the flat props as aliases; a locale mechanism for the built-in texts (`No data`, `Clear`,
  `Remove`), as in Input; `selectOnTab` (Tab selects the active option, Angular
  `nzSelectOnTab`); the announcement of an option that was toggled in a field that searches
  (`selectionText`, decision 12).
- **Не берём (Vue-only):** `autofocus` (call `focus()` after mount, the Switch rule); `bordered`
  (`variant`); `firstActiveValue` (set `value` or use `defaultActiveFirstOption`); `dropdownMenuStyle`
  (`styles.list`); the `mouseenter` and `mouseleave` events (native handlers are forwarded);
  `showArrow` and `suffixIcon` (React replaced them with `suffix`).
- **Не берём (Angular-only):** `nzServerSearch` (`filterOption={false}`); `compareWith` and object
  values (values are `string | number`, a consumer maps ids; decision of the Checkbox rule); `nzHide`
  (filter the `options` array); `nzBackdrop` (a backdrop is not part of a popup); `nzOptionHeightPx` and
  `nzOptionOverflowSize` (belong to the virtual list); `nzScrollToBottom` (`onpopupscroll`);
  `nzAutoFocus` (`focus()`); `nzSelectOnTab` (decision 5; reserved as `selectOnTab`); `nzKey` (not needed).
- **Не берём (React-only, не подходит для Svelte):** `defaultValue`, `defaultOpen` (`$bindable` covers the
  initial and the controlled cases); the function forms of `classNames`/`styles`; `onActive` (marginal:
  it can be added later); the deprecated names `bordered`, `showArrow`, `suffixIcon`, `dropdownClassName`,
  `popupClassName`, `dropdownStyle`, `dropdownRender`, `dropdownMatchSelectWidth`,
  `onDropdownVisibleChange`, and the flat `filterOption` family that React moved into `showSearch`
  (decision 3 says which form we start with); the `listItemHeight` internals (a FAQ item, not a prop);
  `AllowClearConfig.disabled` (the same as `allowClear={false}`).

## Расхождения React / Vue / Angular

| Level | Item | React 6.7.0 | Vue (docs markdown) | Angular 22.2.0 | Decision |
|---|---|---|---|---|---|
| **Presence** | component | `Select`, `Select.Option`, `Select.OptGroup` | `a-select`, `a-select-option`, `a-select-opt-group` | `nz-select`, `nz-option`, `nz-option-group` | `Select`, `SelectOption`, `SelectOptGroup` (decision 1) |
| **Presence** | modes | `multiple`, `tags` (single when unset) | same | `default`, `multiple`, `tags` | React values, `'default'` accepted |
| **API** | options data | `options` (`{label, value}`), children | `options`, children | `nzOptions`, children | `options` and the children (decision 1) |
| **API** | value | `string \| number \| LabeledValue` or arrays; `labelInValue` | `string \| number` or arrays; `labelInValue` | `any` (`ngModel`), `compareWith` | `SelectValue \| SelectValue[]`; `labelInValue` decision 4 |
| **API** | change | `onChange(value, option \| options)`; `onSelect`, `onDeselect` | `change`, `select`, `deselect` | `ngModelChange(value)` only | the React shape |
| **API** | open state | `open`, `onOpenChange` | `open`, event `dropdownVisibleChange` | `nzOpen`, `nzOpenChange` | `open`, `onopenchange` |
| **API** | search | `showSearch` (`boolean \| object`, object 6.0.0; single `false`, multiple `true`); flat names deprecated | flat: `showSearch`, `filterOption`, `filterSort`, `searchValue`, `optionFilterProp` (default `value`), `search` event | `nzShowSearch` ("for single mode"), `nzFilterOption`, `nzServerSearch`, `nzOnSearch` | flat props (decision 3, an exception to rule 5.3) |
| **API** | size | `large`, `medium`, `small`; `medium` | `middle`, `large`, `small`; `middle` | `large`, `small`, `default`; `default` | React names, aliases (as Input) |
| **API** | `notFoundContent` default | `No data` | `Not Found` | `Not Found` | React: `No data` |
| **API** | popup width | `popupMatchSelectWidth` `boolean \| number`, `false` disables virtual scroll | `dropdownMatchSelectWidth`, same | `nzDropdownMatchSelectWidth` boolean | React name; the virtual-scroll note waits for decision 2 |
| **API** | list size | `listHeight` 256 (px) | `listHeight` 256 | `nzOptionHeightPx` 32, `nzOptionOverflowSize` 8 | `listHeight` |
| **API** | `placement` | 4 values | 4 values (3.3.0) | in a demo, not in the API table | 4 values |
| **API** | arrow / suffix | `suffix` (6.7.0), old `showArrow`, `suffixIcon` | `showArrow`, `suffixIcon` | `nzShowArrow`, `nzSuffixIcon` | `suffix` (`null` hides) |
| **API** | `variant` | 4 values (5.13.0, `underlined` 5.24.0) | `bordered` boolean | 4 values (20.0.0) | React |
| **API** | tags overflow | `maxTagCount` number or `responsive`, `maxTagPlaceholder`, `maxTagTextLength` | the same | `nzMaxTagCount`, `nzMaxTagPlaceholder` | both forms (`responsive` since 2026-12-01; decision 2) |
| **API** | `maxCount` | 5.13.0 | — | `nzMaxMultipleCount` | taken (cheap) |
| **API** | `prefix` | 5.22.0 | — | `nzPrefix` | taken (cheap) |
| **API** | virtual scroll | `virtual` (4.1.0), `listHeight` | `virtual` (3.0) | built in (`nzOptionHeightPx`) | v1.1 (decision 2) |
| **Behavior** | `onChange` after clear | `undefined` | not documented | not documented | `null` or `[]`: the value the pickers give, and one that JSON keeps (until 0.27.2 `undefined`; maintainer's decision, 2026-12-16) |
| **Behavior** | closing | "closes when it loses focus"; a press in custom popup content blurs it | the same FAQ (click in `dropdownRender` closes) | not documented | ours: the panel never takes focus (popup R12) |
| **Behavior** | Tab with the list open | not documented | not documented | `nzSelectOnTab` (default `false`) | Tab only closes (decision 5) |
| **Behavior** | `defaultActiveFirstOption` | `true` | `true` | — | `true` |
| **a11y** | keyboard, ARIA | none documented | none | none | ours, from the WAI-ARIA patterns |
| **Customization** | semantic styling | `classNames`/`styles` (5.25.0) with 10 parts | — (`dropdownStyle`, `dropdownMenuStyle`, `popupClassName`) | `nzDropdownClassName`, `nzDropdownStyle` | decision 7 |
| **Customization** | render | `optionRender`, `labelRender`, `tagRender`, `popupRender`, icons | `option` slot, `tagRender`, `dropdownRender`, icons | `nzCustomContent`, `nzCustomTemplate`, `nzMaxTagPlaceholder`, icons | snippets for the same places |

## Value forms per prop (CLAUDE.md section 5.2, item 4)

| Prop | React | Vue | Angular | Our type | Narrowing |
|---|---|---|---|---|---|
| `value` | `string \| number \| LabeledValue`, arrays | `string \| number`, arrays | `any`, `any[]` | `SelectValue \| SelectValue[]` | Objects and `LabeledValue` not taken (Checkbox rule; `labelInValue` decision 4). `null` is read as "nothing". |
| option `label` | `ReactNode` | vNodes | `string \| number \| TemplateRef` | `string \| Snippet` | `number` not taken: write `String(n)` (as in Switch and Input). Widening it costs nothing; say so if you want it. |
| `placeholder` | `ReactNode` | `string \| slot` | `string` | `string \| Snippet` | none |
| `notFoundContent` | `ReactNode` | `string \| slot` | `string \| TemplateRef` | `string \| Snippet` | none |
| `prefix` | `ReactNode` | — | `TemplateRef \| string` | `string \| Snippet` | none |
| `suffix` | `ReactNode \| function(props)` | `suffixIcon`: `VNode \| slot` | `nzSuffixIcon`: `TemplateRef \| string` | `string \| Snippet \| null` | React's function form receives props; ours is a plain snippet, a parameter can be added later (additive) |
| icons | `ReactNode` | `VNode \| slot` | `TemplateRef` | `string \| Snippet` | none |
| `allowClear` | `boolean \| object` | `boolean` | `boolean` | `boolean \| object` | `AllowClearConfig.disabled` not taken (same as `false`) |
| `showSearch` | `boolean \| object` | `boolean` | `boolean` | `boolean` | the object form is reserved (decision 3) |
| `filterOption` | `boolean \| function` | `boolean \| function` | function (+ `nzServerSearch`) | `boolean \| function` | none |
| `optionFilterProp` | `string \| string[]` | `string` | — | `string \| string[]` | none |
| `maxTagCount` | `number \| 'responsive'` | `number \| 'responsive'` (types of 4.2.6; the row said `number` until 2026-12-01) | `number` | `number \| 'responsive'` | none (`'responsive'` since 2026-12-01) |
| `maxTagPlaceholder` | `ReactNode \| function(omitted)` | `slot \| function` | `TemplateRef` | `string \| Snippet<[omitted]>` | none |
| `tokenSeparators` | `string[] \| function(input)` | `string[]` | `string[]` | `string[]` | the function form is not taken (meaning not on the page) |
| `popupMatchSelectWidth` | `boolean \| number` | `boolean \| number` | `boolean` | `boolean \| number` | none |
| `container` | function | function | not documented | `HTMLElement \| function` | wider |
| `size`, `status`, `variant`, `placement` | string unions | string unions / boolean | string unions | string unions | `size` aliases as Input |
| `fieldNames` | object | object | — | object | none |
| `classNames` / `styles` | object or function | — | — | object | the function form not taken (the Switch rule) |

**`null`** (2026-12-25) is outside these types, but an app often holds it until a server answers. It is as not given for `options`,
`placeholder`, `searchValue`, `optionFilterProp`, `maxTagPlaceholder`, `maxTagTextLength`, `maxCount`, `tokenSeparators`,
`notFoundContent`, `loadingIcon`, `menuItemSelectedIcon`, `removeIcon`, `allowClear.clearIcon`, `autoClearSearchValue` and
`defaultActiveFirstOption` (before, most of them threw, and
`maxCount={null}` let nothing be chosen). `suffix={null}` still hides the arrow and `value={null}` is "nothing". `mode`,
`placement` and `listHeight` are checked, and `null` there is a wrong value (`RangeError` while developing).

## Deprecation check (rule 5.3)

Method: the struck-through rows of the React Select page, the React v6 migration page, the React changelog,
the Vue docs page and the changelog file of its repository, the NG-ZORRO page and changelog. The source
code and the issue tracker were not read. **Coverage limits:** the React changelog was read verbatim for
6.7.0 to 6.6.4 and 6.1.4 to 6.0.0, and from a summary for 6.6.3 to 6.2.x (unverified); 5.x and older are not on
that page. The NG-ZORRO changelog was read verbatim for 22.2.0 to 20.4.4 and from a summary for 20.4.3 to
16.2 (unverified). The Vue changelog file is short and covers few versions; it has two Select entries (4.0.4,
bug fixes), no deprecation.

| Deprecated in | Old name | Final name (React) | Ours |
|---|---|---|---|
| React 6 | `dropdownMatchSelectWidth` (Vue's current name) | `popupMatchSelectWidth` (5.5.0) | `popupMatchSelectWidth` |
| React 6 | `dropdownClassName` (Vue and Angular: `popupClassName`, `nzDropdownClassName`) and `popupClassName` (4.23.0) | `classNames.popup.root` | `classNames.popup` |
| React 6 | `dropdownStyle` | `styles.popup.root` | `styles.popup` |
| React 6 | `dropdownRender` (4.24.0; Vue's current name) | `popupRender` (5.25.0) | `popupRender` |
| React 6 | `onDropdownVisibleChange` (Vue: event `dropdownVisibleChange`) | `onOpenChange` | `onopenchange` |
| React 6 | `bordered` (Vue's current name) | `variant` | `variant` |
| React 6, 6.7.0 | `showArrow`, then `suffixIcon` (Vue and Angular's current names) | `suffix`; `null` hides the arrow | `suffix` |
| React 6.0.0 | flat `filterOption`, `filterSort`, `searchValue`, `onSearch`, `optionFilterProp`, `autoClearSearchValue` | keys of the `showSearch` object | flat names, **an exception**, decision 3 |
| React 6.6.4 | the `Select` `OptionProps` type | derived types | not applicable |

Rename chains: the migration page maps both `dropdownClassName` and `popupClassName` directly to
`classNames.popup.root`; it shows no chain through `popupClassName`. `dropdownRender` to `popupRender` is a
single step. `showArrow` and `suffixIcon` are two steps toward `suffix`; the final name is taken at once.

Angular: `nzBorderless` was removed in 21.0.0 (the changelog summary names `nzVariant` as the
replacement; that line was not read verbatim). No deprecation was found for `nzDropdownRender`,
`nzDropdownClassName` or `nzDropdownStyle`; `nzDropdownRender` is named in a demo but not in the API table.
Vue: no deprecation marks on the page; the names above that React deprecated are still Vue's current ones,
and we do not take them (React's final names are the reference).

Behavior changes found in the records and taken into the contract: `maxCount` has no effect in single mode
and a paste is cut at the limit (Angular 19.2.0 and 19.2.2); `autoClearSearchValue` has no effect in
single mode (Angular 21.0.0); a long label is cut with an ellipsis (Angular 20.1.2); disabled options carry
`aria-disabled` (React 6.3.1); decorative icons are hidden from screen readers (React 6.7.0); the clear
button works with Enter and Space (React 6.6.1); `optionFilterProp` takes several fields (React 6.1.0); a tag
created from typed text is never disabled (React 6.5.0).

## Decisions (all taken on 2026-11-11)

Decisions 1, 2, 3 and 5 were taken by the maintainer on 2026-11-11, as answers to four questions. The
others (4 and 6 to 10) were proposals, accepted with "давай" the same day, as in the Input specification.

1. **Options as children: TAKEN, both ways in v1.0.** The maintainer chose `options` **and**
   `SelectOption` / `SelectOptGroup`, not the proposal to defer the components. The estimate stays
   **expensive**. What makes it workable: the text of an option comes from its `label` (a string), then
   its `title`, then `String(value)`, so search, type-ahead and the accessible name never need the text of
   a snippet; options register through a context (the Checkbox group mechanism) and are ordered by their
   position in the markup (Behavior, "Children markup"); with `options` given, the children are ignored.
2. **Expensive helpers: TAKEN, both to v1.1.** v1.0 has `listHeight` with a scrolling list and a numeric
   `maxTagCount`. Reserved names: `virtual`, `listItemHeight`, `maxTagCount="responsive"` (**built 2026-12-01**, before
   DatePicker, "Responsive tags"). A long list in
   v1.0 renders all its options; the site page says so. When `virtual` arrives, the options that are not in the
   DOM need `aria-setsize` and `aria-posinset` (the WAI-ARIA listbox pattern).
3. **Search props: TAKEN, flat props.** `showSearch: boolean` plus `filterOption`, `filterSort`,
   `optionFilterProp`, `searchValue` (`bind:`), `onsearch`, `autoClearSearchValue`; the React 6 object form
   is reserved and will accept these as aliases. **This is an exception to rule 5.3**, which says to take
   the current name and not the deprecated one: React deprecated the flat names for the `showSearch`
   object. The maintainer chose flat after being told they are deprecated in React; they are current in
   Vue and Angular, and `bind:searchValue` cannot live inside an object. If 5.3 should win, switching to the
   object form is a contained change before implementation.
4. **`labelInValue`** (React and Vue; the value becomes `{ value, label }`, so the type of `value` would
   depend on a flag). `onchange` already passes the option, with its label. Options: (a) reserved for
   v1.1 (**proposed**); (b) taken in v1.0; (c) not taken. **TAKEN, as proposed.**
5. **Tab with the list open: TAKEN, it only closes** the list and leaves the value (no accidental
   selection when tabbing through a form). A `selectOnTab` prop is reserved for v1.1 (Angular
   `nzSelectOnTab`; the WAI-ARIA select-only example selects on Tab).
6. **`tagRender`** (React, Vue): taken in v1.0 (**proposed**) or reserved for v1.1. It needs the tag's
   `closable`/`onclose` contract; the remove press must not open the list. **TAKEN, as proposed.**
7. **`classNames` / `styles`** with 11 parts, three of them inside the portal: taken in v1.0
   (**proposed**, as for Switch and Input; about a day) or reserved. **TAKEN, as proposed.**
8. **Defaults that differ or are not documented:** `optionFilterProp` is `label` here (Vue documents
   `value`; the React page does not state its default and says it "should be `label`" when `options` is
   used, which suggests `value`): matching the visible text is what users expect, so **proposed `label`**.
   `notFoundContent` is `No data` (React). `autocomplete` defaults to `new-password` (React). The
   search text is cleared on close (ours). A value that matches no option is shown as its own text
   (ours). **TAKEN, as proposed.**
9. **A click on a custom `suffix` opens the list** (React documents the opposite and a
   `pointer-events: none` workaround): proposed to open it, one rule for the whole field. **TAKEN, as proposed.**
10. **Built-in texts** (`No data`, `Clear`, `Remove <label>`) are English. `notFoundContent` and
    `allowClear.label` override two of them; the remove button's name has no override in v1.0. A locale
    mechanism for all of them is reserved for v1.1, as in Input (proposed). **TAKEN, as proposed.**
    Since 2026-12-23 the `locale` of a ConfigProvider gives all of them: `empty.description`, `select.clear`, `select.remove`
    (put before the label) and `select.resultsText`; a prop still wins.

11. **Result count announcement: TAKEN, option (b), on 2026-11-12** (added the same day after the WAI-ARIA
    audit of the finished components and of this specification). When a searchable Select filters its list
    and the active option does not move, a screen reader user is not told that the list changed. Options were
    (a) a built-in polite `role="status"` line in the panel with the number of matches, no new prop;
    **(b) the same plus an override prop now, `resultsText: (count: number) => string`**; (c) nothing, with
    `notFoundContent` as the only announcement. The maintainer chose (b). The line is English like the other
    built-in texts (decision 10) and will be localized by the v1.1 mechanism; until then `resultsText` is the
    way to translate it.

12. **Announcing the toggling of an option in a field that searches: DEFERRED to v1.1, taken on 2026-11-12** (the
    maintainer said "да" to the proposal). Orca announces a change of `aria-selected` only after the Space key, and in a
    field that searches (the default of `multiple` and `tags`) Space types a space and Enter toggles, so Orca says nothing
    when an option is toggled; the field reads the selected values when it gets focus. The React, Vue and Angular demos
    are silent too (A11y, implementation notes). It is not done in v1.0 because it needs a built-in English text and a
    way to translate it, which is the locale mechanism reserved for v1.1, and because NVDA, JAWS and VoiceOver have not
    been tried: they may read the change of `aria-selected` themselves, and a built-in line would then say it twice.
    **Name and contract reserved:** `selectionText?: (text: string, selected: boolean) => string` (default `<text>
    selected` and `<text> removed`), written to the status line of the panel after the toggle, only in `multiple` and `tags`
    while the field searches, never for a change made by the parent; additive, so no major version. Condition for
    building it: a check of NVDA and VoiceOver by hand shows that it is needed. The
    limitation is written in the README and on the page of the site until then.

Decisions 4 and 5 of popup.md (point anchor and RTL mirroring; internal, not exported) were taken on
2026-11-11. Select does not need the point anchor.

## Requirements this puts on the popup primitive

Checked against popup.md: R1 and R2 (4 placements, flip), R5 (`popupMatchSelectWidth`, minimum width),
R7 (`open`, `onopenchange`), R9 (outside press, Escape, field blur; a press in the panel is not outside),
R10 (`container`, layer 1050), R12 (focus stays in the field; presses in the panel do not blur it), R13
(a Select inside a Popover or a Select inside a Select's `popupRender`), R14 (the listbox id), R15 (RTL).
The primitive's `matchWidth` is used with the Select's `popupMatchSelectWidth`. Nothing new is needed,
with one addition: the primitive must tell the Select which side it ended up on (for the panel's
border-radius and a flipped arrow), or expose the final placement as a data attribute. Added to the
popup open questions.

## Страница на сайте

`docs/` page at `/components/select/` (en, ru, zh). The API, methods and tokens tables are compared with
the source by a test, as for the other components; every prop appears in an example.

| Example | Spec items |
|---|---|
| `01-basic` | `value` (`bind:`), `options` (strings and objects), `placeholder`, `onchange` |
| `02-search` | `showSearch`, `filterOption`, `filterSort`, `optionFilterProp`, `searchValue`, `onsearch`, server-side search with `filterOption={false}` and `loading`, `notFoundContent` |
| `03-multiple` | `mode="multiple"`, `maxTagCount`, `maxTagPlaceholder`, `maxTagTextLength`, `maxCount`, `autoClearSearchValue`, `ondeselect` |
| `04-tags` | `mode="tags"`, `tokenSeparators`, adding a value |
| `05-appearance` | `size` (and the aliases), `variant`, `status`, `disabled`, `prefix`, `suffix`, `loading`, `allowClear`, custom icons |
| `06-groups` | `SelectOptionGroup`, group search behavior, disabled options, `fieldNames` |
| `07-custom` | `optionRender`, `labelRender`, `tagRender`, `popupRender` |
| `08-popup` | `placement`, `popupMatchSelectWidth`, `listHeight`, `container` (a Select in a popover), `open` and `onopenchange`, `onpopupscroll` |
| `09-control` | a function binding that refuses a change, `onselect`, `onclear`, `onfocus`, `onblur`, `oninputkeydown` |
| `10-labels` | accessible name: `<label for>`, `aria-label`, `aria-labelledby`, `aria-describedby` |
| `11-semantic` | `classNames`, `styles`, `class`, `style` |
| `12-children` | `SelectOption` and `SelectOptGroup` as children, options inserted by `{#each}` and `{#if}`, `options` taking precedence |

The methods `focus()` and `blur()` are in the API table of the page and have no example of their own (the rule of 2026-11-16: a method with no visible result is not a demo); the unit tests and the browser tests of the methods stay.

## Quality matrix

| Row | Status | Where |
|---|---|---|
| WAI-ARIA | test | `tests/Select.test.ts`, `tests/SelectSearch.test.ts`, `tests/SelectMultiple.test.ts` (against the combobox and listbox patterns of the APG: roles, states, keys, axe; see A11y) |
| Forced colors | test | `e2e/forced-colors.spec.ts` (the Select cases, three engines): the focused field, the panel, the active, selected and disabled options, a disabled field, a tag |
| IME | test | `tests/SelectSearch.test.ts` (composition events in jsdom: Enter selects nothing, nothing is announced until the end, the Enter that Safari sends after the end, the separators); `e2e/select-ime.chromium.spec.ts` (a real composition in Chromium). A real input method is **not checked** |
| Touch | test | `e2e/select.spec.ts` (emulated touch, three engines): a tap opens, picks and closes, a scroll does not close. A real touch device is **not checked** |
| Browsers | test | `e2e/select.spec.ts` (Chromium, Firefox and WebKit) |
| Browser floor | test | `npm run test:floor`: the Select checks (`selectPage` in `scripts/floor/smoke.cjs`): the sizes, the panel under and above the field, a pick, the keys, the search; and the CSS audit |
| Screen reader | test | `screen-reader/select.spec.ts` (Orca with Firefox): the field, the list, the options, the groups, the values and the number of results. Known: a field with several values and no search does not say them. NVDA, JAWS, VoiceOver and a phone are **not checked** |

## Список тестов (planned, final after the decisions)

Each item is at least one test; the test name is the item. Vitest + Testing Library in jsdom; geometry
and the visual states in Playwright (`e2e/select.spec.ts`).

- Render: `role="combobox"`, `aria-expanded="false"`, the placeholder, no listbox before opening;
  `value` initial, `bind:value`, a later change by the parent, a function binding that refuses; `null`
  and `undefined` mean nothing selected; a value without an option is shown as text.
- `options`: strings, numbers, objects, groups, `fieldNames`, `label` as string and as snippet, `title`,
  `class`, `disabled`; duplicates are not required to work; changed `options` re-render.
- Single: click selects and closes; callbacks run in order (`onselect`, `onchange`); selecting the
  selected value changes nothing; `onchange` receives the option; not called for a parent change.
- `multiple`: toggling, the list stays open, `ondeselect`, tags with remove buttons (named, not in the
  Tab order), Backspace removes the last tag, `maxCount` disables the rest, `maxTagCount` and
  `maxTagPlaceholder`, `maxTagTextLength`, `aria-multiselectable`.
- `tags`: Enter adds a value, `tokenSeparators` on type and on paste, `autoClearSearchValue` on and off,
  duplicates are not added.
- Search: the input appears with `showSearch` and by default in `multiple`/`tags`; filtering by
  `optionFilterProp`, a custom `filterOption`, `filterOption={false}`, `filterSort`; the first match is
  active; `notFoundContent` is shown when nothing matches; the text is cleared on close and blur; `searchValue`
  binding; `onsearch` per edit.
- Open state: `open` and `bind:open`, `onopenchange` once per user change, not for a parent change;
  click, outside press, Escape, Tab, blur close it; a press on the clear or remove button does not open
  it; a press inside the panel keeps focus in the field.
- Keyboard: every row of the table above for closed and open, searchable and not; the type-ahead and its
  cycling; disabled options and group labels are skipped; the active option is scrolled into view;
  `aria-activedescendant` follows; Home/End in the input move the caret.
- ARIA: `aria-controls` points to the listbox, `aria-selected` marks the selected options, groups are
  named, `aria-invalid`, `aria-busy`, `aria-disabled`; the name from `<label for>`, `aria-label` and
  `aria-labelledby`.
- `allowClear`: shown only with a selection; clears to `null` or `[]`; `onchange` then `onclear`;
  `label` and `tabIndex`; keeps focus; not shown when disabled.
- `loading`, `disabled`, `status`, `variant`, `size` and its aliases (invalid value: `RangeError` outside
  production, default in production), `prefix`, `suffix` and `null`, custom icons.
- Children markup: `SelectOption` and `SelectOptGroup` register and give options and groups; the order is
  the markup order, also for options inserted, removed and moved by `{#each}` and `{#if}`; non-empty
  `options` makes the children ignored; `label` string, snippet `children`, and the option text (label,
  then title, then value) used by search and type-ahead; an option outside a `Select` throws in
  development; the label of an initial `value` shows from children, also in a server render.
- Tab with the list open closes it and leaves the value (single and `multiple`); `maxCount` has no effect in
  single mode, and a paste beyond it is cut; the decorative icons are `aria-hidden`; the clear and remove
  buttons activate with Enter and Space.
- Popup: `placement` and the flip at the edge, `popupMatchSelectWidth` (true, number, false, narrower
  number), `listHeight` scrolling, `container`, `popupRender` (a click in it does not blur), a Select
  inside a popover stays open while used, RTL.
- Custom renders: `optionRender`, `labelRender`, `tagRender`, `maxTagPlaceholder`, `notFoundContent` as a
  string and as a snippet.
- `classNames` and `styles`: each part, appended and not replacing, kebab-case and custom properties,
  the parts inside the portal.
- Native attributes: `id`, `aria-*`, `data-*`, `tabindex`, `autocomplete` default `new-password`;
  `role`, `aria-expanded`, `aria-controls` are not overridable.
- `focus()` and `blur()`.
- Reactivity: changing `mode`, `options`, `size`, `disabled`, `loading` and the snippets re-renders
  correctly; `options` changed while open keeps the active option.
- Layout (e2e, labels of different width such as "Happy" and "Sad", in all three sizes): the field does
  not change size on open, close, select, loading and clear; a long label is cut; `multiple` grows only
  by wrapped tags; the panel is at least as wide as the field.
- Visual states (e2e): hover, active, `:focus-visible`, open, disabled, error, warning, in light and dark
  themes; the contrast matrix on `tokens-accessible.css` and the dark theme.
- Forced colors (`e2e/forced-colors.spec.ts`, three engines): with `forcedColors: 'active'` the panel border, the
  active option, the selected option and a disabled option stay visible and distinct, as for the Switch and the
  Checkbox.
- Result count (decision 11): the status text with the number of matches follows the filter, uses
  `resultsText` when given, is empty with no search text, with no match, and with the list closed;
  during an IME composition nothing is announced per key.
- Axe: closed, open, searching, multiple, groups, disabled, loading, error; an unnamed Select is reported.
- Mutation testing: `npm run test:mutation -- --target=Select` once the component exists.

## Решения и обоснование

- Select depends on no other component, but on the popup primitive; its other helpers (virtual list,
  overflow measuring) are decision 2.
- One focused element with `role="combobox"` (a `<div>` or an `<input>`) inside a root that never
  changes, instead of a native `<select>`: a native select cannot show a custom panel, tags or search.
- The panel never takes focus, so the field keeps the caret and `aria-activedescendant` drives the
  highlight: the APG approach for a combobox with a list popup.
- **Both ways of giving options** (decision 1): React, Vue and Angular all have both, so a consumer
  coming from any of them finds the form they know. The price (a registration mechanism, ordering by
  document position) is accepted and has a precedent in the Checkbox group.
- All code is independently authored for Svelte. Ant Design implementation source was not used, and no
  documentation text is copied. API inspired by Ant Design (MIT); the implementation is original for
  Svelte.

## Implementation notes (2026-11-12)

Details that were settled while writing the code. None of them changes a decision above; the ones that go beyond the
text of the specification are marked **(addition)** and are in the tables above where they belong.

- **Type names.** The type of an option object is **`SelectOptionItem`**, not `SelectOption`: a Svelte component also
  declares a type of its own name, so the component `SelectOption` and the interface `SelectOption` cannot be exported
  from one entry point. `SelectOptionGroup` (the group object) is unchanged. `options` also accepts
  `Record<string, unknown>`, because objects mapped by `fieldNames` cannot be typed as `SelectOptionItem`.
- **Options as markup.** `SelectOption` and `SelectOptGroup` register while they are created (so a server render has them)
  into a plain array kept by the `Select`, with a counter as the only state: a registration and a removal in the same update
  (a keyed block that replaces its items) lose the new item when the list is kept in state, because the teardown of a removed
  item reads the state as it was before the creation of the new one wrote it. The order is read from an invisible marker each
  option leaves, and again when a `MutationObserver` on the hidden area sees the markup change. The content of an option
  (`children`) is drawn but never read as text: search uses `label`, then `title`, then the value (as in React and Vue,
  where a `children` text needs `optionFilterProp="children"`).
- **Keys that open the list.** ArrowDown highlights the selected option or the first; Enter and Space open with the highlight
  that a click gives, so they respect `defaultActiveFirstOption`.
- **Tags** (addition, written in Behavior): Enter adds the typed text unless the highlight was moved by the user.
- **Search.** `onsearch` is also called when the component clears the text; `filterSort` gets `{ searchValue }` as a third
  argument (React 5.19.0); `groupLabel` follows the mapped `label` key; the placeholder and the selected label stay in the
  field, hidden with `visibility`, while text is typed over them, so the field keeps its height. In `multiple` the input is
  sized by an invisible copy of its text, so the field grows by wrapped rows only.
- **Name and value for assistive technology** (additions, written in A11y): the labels of `<label for>` are found for a field
  that does not search; the listbox takes the name of the field; the selected text of a searchable field goes to
  `aria-describedby`; the value and the placeholder of a single field that does not search stand in no box of their own.
- **Focus.** `onfocus` and `onblur` follow the field, its clear button and its panel as one: moving between them does not
  call either. An input in `popupRender` takes focus without closing the list.
- **Loading** shows the spinner in place of any suffix (addition, written in Behavior). The check mark of a selected option is
  shown in `multiple` and `tags`, and in a single field only with `menuItemSelectedIcon` (addition).
- **Layout.** The field fills its container (`width: 100%`), as `Input` does. Tags are 24, 32 and 16px high with 3px padding
  around the row, so one row keeps the 32, 40 and 24px of the size. The clear button keeps its own slot (hidden with
  `visibility`), so `clearBg` of the token table is not needed, and the 18px arrow reserve of the table is the
  `--ads-select-gap` between the text and the icons.
- **Not a native form control.** A Select does not submit with a `<form>`; read `value`. The specification did not ask for it.
- **Not done in this version, as agreed** (`maxTagCount="responsive"` followed on 2026-12-01): `virtual`, `listItemHeight`, `labelInValue`, the object
  form of `showSearch`, a locale mechanism, `selectOnTab`. The content of the list is not virtual, so a very long list renders
  all its options.
- **Not verified:** the component has not been tried with a real screen reader (NVDA, VoiceOver, JAWS) or on a touch device;
  iOS VoiceOver is known to support `aria-activedescendant` weakly. The browser floor of the popup primitive (Chrome 89,
  Firefox 85, Safari 15.4) was run on 2026-11-13 with the smoke of `npm run test:floor` (the engines and what they do not show
  are in specs/popup.md, "Floor run"); a real Safari 15.4 and a touch device were not.
- **Checked with a real screen reader (Orca 50.3 with Chromium, 2026-11-12).** Orca was run in an isolated session (its own
  X server and D-Bus, no sound), a script drove real X key events, and what Orca says was read from its debug log. It
  matches the A11y section: the name from `<label for>` (also for the `<div>` field), `combo box` / `editable combo box`,
  the value (the selected text; for a searchable field it comes through `aria-describedby`), `opens listbox`, `collapsed`,
  `invalid entry`, the list with its name and the number of items (`multi-select List with 3 items`), each option with
  `not selected`, group names (`Engineers`, `Scientists`), `selected` and `unselected` when Space toggles an option, the
  disabled option skipped, the clear button, and `1 result` / `No data` while searching. Findings: (1) a change of the text of a
  `role="status"` element is not read by Orca (it takes the element for the status bar of a browser and drops the event
  before it looks at the live region, and when Chromium sends two events it merges them), so the status line is a plain
  `aria-live="polite"` block, which every screen reader treats as the same thing; (2) an empty-result text that appears together
  with the panel is not announced by any live region, so the status line (one line for both messages) says it; (3) Orca
  announces a change of `aria-selected` only after the Space key, so in a field that searches (the default of `multiple` and
  `tags`, where Space types a space and Enter toggles) nothing is said when an option is toggled; a built-in announcement
  such as `Linus selected` would need a text of its own and a way to translate it (deferred to v1.1, decision 12). The tags are read with
  the field (`Red Remove Red`), because the remove buttons are inside it. NVDA, JAWS and VoiceOver were not tried. The
  harness is not in the repository.
- **Compared with the public demos of Ant Design (black box, 2026-11-12).** The same Orca and the same real keys were run on the
  demos of the documentation sites of the React (ant.design), Vue (antdv.com) and Angular (ng.ant.design) libraries, and only
  what Orca says was recorded (no source was read; their demos have no accessible name, so names are not compared). React and
  Vue: `combo box` or `editable combo box`, `opens listbox`, the selected values read with the field (`a10, c12`), the list
  announced with its number of items and each option with `not selected`; toggling an option with Enter, removing a tag with
  Backspace, and the number of matches and the empty result while searching are **silent**; the remove buttons are not in the
  Tab order (Tab goes to the clear button). Angular: the field is a `read only entry` (single) or an `entry` (multiple), with no
  role of a combobox, no list, no selected values and no state, and every step is silent (the state did change: the visible
  text went from `a10` to `a10 b11`). So Select is at parity where they speak and ahead of all three on the number of matches and
  the empty result; none of the four announces the toggling of an option in a field that searches. A built-in announcement for
  it needs a text of its own and a way to translate it, so it belongs with the locale mechanism reserved for v1.1.

## Implementation notes (2026-11-13): the list and the page scroll

Found while looking at the lag of an open list under a scrolling page (decision 13 of `specs/popup.md`): the list had
`overscroll-behavior: contain` all the time, and a list with nothing to scroll then held the wheel for nothing, so
the page did not move under the cursor in Chromium and WebKit. The property is now set only while the list scrolls
(`data-scrollable` on the listbox, measured after each change of the options, of the open state and of `listHeight`,
and once more in the next frame). Tests: `tests/SelectPopup.test.ts` (the attribute, jsdom) and `e2e/select.spec.ts`
(the wheel, in the three engines; at the end of a list that scrolls the wheel is asserted in Chromium and WebKit only:
Firefox 159 under automation lets the wheel through there on a plain page as well, so that engine is checked through
the computed `overscroll-behavior-y`).

## Implementation notes (2026-11-13): a touch screen

- **The list stays open while a finger scrolls the page.** The popup primitive decided an outside press on
  `pointerdown`, which a finger that starts a scroll also sends; on a phone the list closed at the first touch of a
  scroll. A touch is now decided as a tap, on `pointerup` (decision 14 of `specs/popup.md`).
- **An option can be tapped in WebKit.** A tap on an element sends no `click` unless the element has a click listener
  of its own (or is a link, a button, a field, or has a `tabindex`). Svelte puts the listener of `onclick` on the
  document, so an option, a plain `div`, could not be chosen by a tap. Found by the browser test in WebKit (the
  events of the tap were `pointerdown`, `touchstart`, `pointerup`, `touchend` and nothing else); the same in 0.5.0.
  Every option now gets an empty click listener of its own (`src/lib/internal/clickable.ts`, `use:clickable`); the
  handler that chooses stays where it was. The arrow, the field and the clear button were checked and are fine.
- Tests: `e2e/select.spec.ts` ("Select on a touch screen", three engines), `e2e/popup-touch.chromium.spec.ts` (a real
  swipe, Chromium), `tests/SelectPopup.test.ts`, `tests/clickable.test.ts`. Not checked on a real iPhone or Android
  phone: only emulated touch in three engines.

## Implementation notes (2026-12-23): the three views check

The faults and their tests are in `specs/three-views/select/blocks.md`; every change below is the maintainer's decision.

- **Focus of a field with a `status`.** Its border keeps the color of the status, so the focus draws the outline of the other
  controls (2px, `--ads-color-focus-outline`) on every variant, as in Input.
- **Long texts beside the value.** The value gives up its room first, down to 3em, with tags
  6em (at most half of the field); then a text in
  `prefix`, `suffix`, `loadingIcon` or `allowClear.clearIcon` ends with an ellipsis. A snippet keeps its width: it may hold
  controls. A text as `removeIcon` or `menuItemSelectedIcon` is at most 6em wide. The options that are not selected keep the
  place of a text mark with an invisible copy (`::before`), so a selection never changes the width of the list.
- **Search text in a field with tags.** A text longer than the field scrolls in the input. With no text the search field takes no
  room, so a row of tags that is full is not followed by an empty one; it gets its row when something is typed.
- **Tags of a small field** draw the tails of the letters (g, p, y) past the line of the text, which is as high as the tag;
  the height of the tag does not change (`internal/tags`, so in DatePicker too).

## Implementation notes (2026-12-25): faults found by a check of the released component

What each one was, its test, and which way of designing tests would have found it (rule 9.1).

| Fault | Test | Would have been found by |
|---|---|---|
| Text typed into the search before hydration was lost. It is now taken as one edit, as in Input (`specs/input.md`, "Typed before hydration"): the text stays and the list opens while the user is in the field; when the user has left it, the text is dropped, as on every leaving. | `tests/earlyEdit.test.ts`, `docs/e2e/site.spec.ts` ("a page whose scripts are still on the way") | states: before and after hydration |
| Opened again, the list stood at its beginning and not at the selected option: the panel is moved in the page on each opening, which takes the scroll position. | `e2e/select.spec.ts` ("each time the list opens") | states: open, close, open |
| On a low screen, in a Modal or a Drawer, the end of the list was past the screen and could not be reached. | `e2e/select.spec.ts` ("a low screen") | boundaries: a room lower than `listHeight` |
| Options that came to an open list were not highlighted, and Enter chose nothing. | `tests/SelectSearch.test.ts` ("options that come later") | states: open and empty, then open with options |
| A choice or Escape from an input in the panel dropped the focus to the page. | `tests/SelectPopup.test.ts`, `e2e/select.spec.ts` ("the focus comes back") | decision table: where the focus is, by what the list closes |
| A click on the label of a `FormItem` did not focus a field that does not search. | `tests/Select.test.ts`, `e2e/select.spec.ts` ("the label of a FormItem") | combinations: the ways to name a field, with and without search |
| WebKit sends a mouse move after a scroll, which gave the highlight back to the option under a resting pointer. A move with the place of the last one after the list has scrolled the highlight into view changes nothing; so does the first move over a list that scrolled as it opened. | `tests/SelectSearch.test.ts`, `e2e/select.spec.ts` ("resting pointer", "pointer rests") | combinations: keyboard and pointer at once |
| In Safari the Enter that ends a composition comes after its end and chose an option (`keyCode` 229). | `tests/SelectSearch.test.ts` ("IME composition") | states: right after the end of a composition |
| A separator inside a composition was taken at once and made tags of half-typed syllables. | `tests/SelectSearch.test.ts`, `e2e/select-ime.chromium.spec.ts` | combinations: `tokenSeparators` with a composition |
| The composition handlers of the consumer were not called. | `tests/SelectSearch.test.ts` | value groups: every handler of the input |
| `popupRender` without the list and a search with no match threw. | `tests/SelectSearch.test.ts` | combinations: `popupRender` with a search |
| Forced colors: the text of the active option was a blank box, every option had the bar of a selected one, a disabled field looked like a working one. | `e2e/forced-colors.spec.ts` | value groups: every state, looked at and not only computed |
| A small field with tags and a `prefix` was 30px high, not 24. | `e2e/select.spec.ts` ("the height of its size") | combinations: size, mode, prefix |
| `null` in a prop that an app fills later (`options={null}`) threw, and `maxCount={null}` let nothing be chosen. | `tests/Select.test.ts`, `tests/SelectSearch.test.ts` ("null is as not given"), `tests/SelectMultiple.test.ts`, `tests/SelectMarkup.test.ts` | value groups: no value, and `null`, for each prop |
| The highlight could not be told from a selected option it stood on. | `e2e/select.spec.ts` ("the highlight is seen on a selected option", "keeps the colors an app gives") | combinations: highlighted and selected |
| Enter made a tag `beta` beside the option `Beta`, a separator chose `Beta`. | `tests/SelectMultiple.test.ts` ("typed text in another letter case") | decision table: how the text is entered, by how it matches |
| A long value or placeholder widened the field in a place sized by its content, and the page scrolled sideways. | `e2e/select.spec.ts` ("a long value or placeholder", "a value of a usual length", "the width of its content") | combinations: the text and the place around the field |
| Choosing the longest option widened the list by its bold text. | `e2e/select.spec.ts` ("the longest option") | boundaries: the option that sets the width |
| A list that got lower while it was open (the first opening on a low screen with content of `popupRender` under the list, a phone that is turned) left the highlighted option under its edge. It is brought back into view, unless the user scrolled away from it. | `e2e/select.spec.ts` ("a list that gets lower"), `tests/SelectSearch.test.ts` | states: the height of the list changes while it is open |
| Forced colors: a text that an app colors in an option (`optionRender`) kept its color on the system highlight and could not be read. Inside the active option every text takes `HighlightText`, with no fill of its own. | `e2e/forced-colors.spec.ts` ("text that an app colors") | combinations: the active option with a markup of its own |
| A click on a link or a button inside the label of the field took the focus from it to the field. | `tests/Select.test.ts` ("inside the label") | combinations: a label with controls in it |

## Dependencies

Rule 5.5 of the rules for AI assistants: what this component uses besides its own files.

| Needs | Kind | Why |
|---|---|---|
| `Empty` | component, whole | The list with no option shows the public `Empty` (`image="simple"`), the same element the user sees elsewhere; its small look is set with its tokens (maintainer's decision 2026-12-03, `specs/empty.md` Q4; a deviation from the plan of dependencies, whose row said "none"). |
| `internal/popup` | primitive | Places and shows the list panel: only the mechanism is needed, not a public component (criterion 2). |
| helpers | helper | `clickable`, `env`, `options`, `semantic` from `src/lib/internal/`. |
| `internal/compact` | primitive | In a `SpaceCompact` the component is joined with its neighbors: it takes the corners and, without a `size` of its own, the size of the block (`specs/space.md`, C7, C10, C14; since 2026-12-01). Its prefix, suffix and list are cut off from it (C9). |
| `internal/icons` | primitive | The chevron, the search almond, the clear disc, the tick, the cross and the spinner are drawn by the shared `Icon` through the adapter `SelectIcon` (since 2026-11-18, `specs/icons.md`); the class names (`ads-select-icon`) are unchanged. |
| `internal/tags` | part | The row of tags of `multiple`/`tags` (`SelectionTags`: the tags, the remove buttons, the `+ N ...` tag, `maxTagCount` as a number or `responsive`), moved out of `Select.svelte` on 2026-12-01 because DatePicker `multiple` shows the same row (`specs/selection-tags.md`). It measures with `internal/overflow`. The class names (`ads-select-tag*`) and the tokens (`--ads-select-tag-*`) are unchanged. |
- **`internal/status`** (2027-01-02): the status of a `FormItem` around it, for a field with none of its own ([form.md](form.md), Revision S).
- **`internal/config`** (2026-12-18, with ConfigProvider): `size`, `disabled` and `variant` default to the `componentSize`, `componentDisabled` and `variant` of the providers above (a ConfigProvider, a Form), after a compact block (`specs/config-provider.md`, C1, C7, C8).
