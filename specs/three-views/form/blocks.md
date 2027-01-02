# Three views: Form

Every block of the page, looked at and used in a browser at every width: a phone (320 and 390 px), a tablet (768
and 1024 px) and a desktop (1100 and 1440 px); at 320, 390, 1100 and 1440 px in the light and the dark theme. In
each block every control is pressed and every list, menu, tip and window opened (touch on the phone and the tablet,
mouse and keyboard on the desktop), and nothing is cut, overlapping, past the screen or unreadable. A cell is `ok`
or the number of a fault found there, described under "## Found" with the test that holds the fix. Real phones and
tablets are not checked this way. The rows and the stamp at the end are kept by `scripts/three-views.mjs`.

| Block | Title | Pressed | 320 | 390 | 768 | 1024 | 1100 | 1440 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `basic` | Basic form | the labels and the fields pressed, the form filled, sent and tabbed through both ways | B5 | B5 | ok | ok | ok | ok |
| `binding` | Binding other controls | the labels and the fields pressed, the form filled, sent and tabbed through both ways | ok | ok | ok | ok | ok | ok |
| `layout` | Layout | the labels and the fields pressed, the form filled, sent and tabbed through both ways; each layout chosen | ok | ok | ok | ok | ok | ok |
| `label-col` | Label and control columns | the labels and the fields pressed, the form filled, sent and tabbed through both ways; each switch and alignment | ok | ok | ok | ok | ok | ok |
| `required-mark` | Required mark | the labels and the fields pressed, the form filled, sent and tabbed through both ways; the four marks | B14 | B14 | B2, B14 | B2, B14 | B2, B14 | B2, B14 |
| `rules` | Validation rules | the labels and the fields pressed, the form filled, sent and tabbed through both ways; wrong and right values | B5 | B5 | ok | ok | ok | ok |
| `validate-trigger` | Validate trigger and debounce | the labels and the fields pressed, the form filled, sent and tabbed through both ways; the field left, a pause in typing | B5 | B5 | ok | ok | ok | ok |
| `validate-first` | Rule order and warnings | the labels and the fields pressed, the form filled, sent and tabbed through both ways | B5 | B5 | ok | ok | ok | ok |
| `feedback` | Status icon | the labels and the fields pressed, the form filled, sent and tabbed through both ways; every status | ok | ok | ok | ok | ok | ok |
| `help-extra` | Help, extra hint and tooltip | the labels and the fields pressed, the form filled, sent and tabbed through both ways; the tips opened by a press and by the keyboard | B13 | B13 | B13 | B13 | B13 | B13 |
| `initial-hidden` | Initial value, hidden and preserve | the labels and the fields pressed, the form filled, sent and tabbed through both ways; the switches, the reset button | ok | ok | ok | ok | ok | ok |
| `dependencies` | Dependencies | the labels and the fields pressed, the form filled, sent and tabbed through both ways; the first password changed after the second | B5 | B5 | ok | ok | ok | ok |
| `instance` | The form instance | the labels and the fields pressed, the form filled, sent and tabbed through both ways; every button of the page | B5 | B5 | ok | ok | ok | ok |
| `submit` | Submit and the first error | the labels and the fields pressed, the form filled, sent and tabbed through both ways; the three values of `scrollToFirstError` | B5, B12 | B5, B12 | B12 | B12 | B12 | B12 |
| `size-variant` | Disabled, size and variant | the labels and the fields pressed, the form filled, sent and tabbed through both ways; each size, variant and `disabled` | ok | ok | ok | ok | ok | ok |
| `semantic` | Styling the parts | the labels and the fields pressed, the form filled, sent and tabbed through both ways | ok | ok | ok | ok | ok | ok |
| `messages` | Messages and templates | the labels and the fields pressed, the form filled, sent and tabbed through both ways | B5 | B5 | ok | ok | ok | ok |
| `dynamic` | Dynamic fields | the labels and the fields pressed, the form filled, sent and tabbed through both ways; fields added and removed | B5 | B5 | ok | ok | ok | ok |
| `typed` | A typed form | the labels and the fields pressed, the form filled, sent and tabbed through both ways | B5, B15 | B5 | ok | ok | ok | ok |
| `model` | Your own model | the labels and the fields pressed, the form filled, sent and tabbed through both ways; the model changed from outside, text entered before hydration | B5 | B5 | ok | ok | ok | ok |
| `status` | Status of the fields | the labels and the fields pressed, the form filled, sent and tabbed through both ways; a warning, an error in one field of two, a native input | ok | ok | ok | ok | ok | ok |
| `#values` | Typed values and your own model |  | ok | ok | ok | ok | ok | ok |
| `#api` | Form API |  | ok | ok | ok | ok | ok | ok |
| `#api-item` | FormItem API |  | ok | ok | ok | ok | ok | ok |
| `#api-field` | field: what an item hands to its control |  | ok | ok | ok | ok | ok | ok |
| `#api-methods` | FormInstance methods |  | ok | ok | ok | ok | ok | ok |
| `#api-rules` | Rule keys |  | ok | ok | ok | ok | ok | ok |
| `#api-helpers` | createForm and getFormInstance |  | ok | ok | ok | ok | ok | ok |
| `#tokens` | Design tokens |  | ok | ok | ok | ok | ok | ok |

## Found

- **B1** (outside the examples, every width): a word of 80 letters in a message, `help`, `extra` or a label above its field widened the page, to 1010 px on a
  screen of 320 px. It breaks now. Test: `e2e/form.spec.ts` ("FORM-5, VAL-9: words without spaces stay inside the form", four widths; red before the fix).
  Also tried: a long sentence, a text of spaces, emoji, a right-to-left text, the word as a variable of a message.
- **B2** (`required-mark` from 768, and outside the examples): a long label was cut without an ellipsis and lost its colon and `(optional)`; in an
  inline form it left 24 px to the field. The text ends with an ellipsis, its marks stay and the field keeps room. Test: `e2e/form.spec.ts` ("FORM-5: a
  long label is cut and its marks and its field stay", four widths; red before the fix).
  Also tried: a snippet that draws the label, only one of the two columns given, a long label beside a help icon.
- **B3** (outside the examples, every width): a failed submit went to the first wrong field also when it was hidden, so nothing moved. The first one that can be
  seen gets the focus. Test: `e2e/form.spec.ts` ("FORM-2: a failed submit goes to the first field that can be seen", red before the fix).
  Also tried: a field inside a hidden box, a form with every item hidden.
- **B4** (outside the examples, every width): the field a failed submit scrolled to had its label above the screen, by 40 px on a phone. The whole item is shown.
  Test: `e2e/form.spec.ts` ("FORM-2: the field a failed submit goes to is shown with its label", red before the fix).
  Also tried: an item higher than the screen (`tests/formStore.test.ts`), which scrolls to its control.
- **B5** (320, 390): a message of one line moved the rest of the form by 8 px. The margin and the line are both 20 px there. Test: `e2e/form.spec.ts` ("VAL-9: a
  message of one line moves nothing", at 320 and 390 px red before the fix).
  Also tried: two lines, a message that comes and goes quickly, a message and a hint that come and go.
- **B6** (outside the examples, from 400 px): the lines of an inline form touched each other. They are 16 px apart. Test: `e2e/form.spec.ts` ("FORM-3: the lines of an
  inline form have room between them", red before the fix).
  Also tried: a phone, where every item has a line and a margin of its own.
- **B7** (outside the examples, from 400 px): the label of a `vertical` item in an inline form touched its field. Test: `e2e/form.spec.ts` ("FORM-3: the label of a
  vertical item in an inline form does not touch its control", red before the fix).
  Also tried: a vertical item in a horizontal form.
- **B8** (outside the examples, from 768): with `size="large"` the label stood 4 px above the line of its field. Test: `e2e/form.spec.ts` ("FORM-11: the label stands
  on the line of its control in every size", red before the fix).
  Also tried: a select, a date, a checkbox and a switch in the three sizes.
- **B9** (outside the examples, every width): `labelWrap` with a long label broke `(optional)` into letters. Test: `e2e/form.spec.ts` ("FORM-5: with labelWrap "(optional)" stays one word",
  four widths; red before the fix; it also holds the room between the lines and the field).
  Also tried: a word of 80 letters with a star, a help icon and `(optional)`.
- **B10** (outside the examples, every width): an empty `message` gave a red field without a reason, an empty `help` took a line, an empty `tooltip` drew an icon that opened
  nothing. Test: `tests/FormItem.test.ts` ("VAL-4: an empty `message` gives the generated one", "ITEM-8: an empty `help` is none",
  "ITEM-5: an empty `tooltip` draws no icon"), `tests/formValidate.test.ts` ("mergeMessages ignores an empty text"); red before the fix.
  An unknown `validateStatus` drew the icon of a warning and an unknown `labelAlign` aligned to the start; they throw while developing and mean
  none and `end` in production. Test: `tests/FormItem.test.ts` ("ITEM-7: an unknown `validateStatus`", "FORM-5: an unknown `labelAlign`"; red before the fix).
  Also tried: an unknown `layout` and `requiredMark`.
- **B11** (outside the examples, every width): a long text as the `icon` of a tooltip pushed the label away and went out of the form. It ends with an ellipsis. Test: `e2e/form.spec.ts` ("ITEM-5: a
  long text as the icon of a tooltip is cut beside the label", four widths; red before the fix).
  Also tried: a short text (the example `help-extra`), a tooltip whose placement changes while it is open.
- **B12** (every width): the example `submit` said "Field {row} is required". No test: a word of an example.
  Also tried: the three values of `scrollToFirstError`.
- **B13** (every width): the example `help-extra` said "htmlFor=:", its `{null}` was lost. No test: a word of an example.
  Also tried: a press on that label.
- **B14** (every width): the example `required-mark` said "(required=false)" without its braces. No test: a word of an example.
  Also tried: the four marks.
- **B15** (320): in the example `typed` a text typed before the page hydrated gave "username changed; newsletter is undefined": `all` lacked the fields
  below. With controls that bind the `model` the change was not reported at all. Test: `tests/earlyEdit.test.ts` ("Form: a text typed into a field"),
  `tests/formModelStore.test.ts` ("MODEL-14"); red before the fix.
  Also tried: two fields typed into, two items on one name, a reset and an item gone before the report.
- **B16** (outside the examples, from 768): a long `extra` of an `inline` item took the room of the label: "N…" for "Name", or half of an "N". Test: `e2e/form.spec.ts`
  ("ITEM-8: a long `extra` of an inline item breaks and leaves its label whole"); red before the fix.
  Also tried: a word of 80 letters, a short hint and a long one under a Switch, a long label with a long hint at 768.
- **Left as it is** (outside the examples, every width): a long text as a status icon (`feedbackIcons`, `hasFeedback.icons`) goes past the field; an icon is meant there
  (specs/form.md).

<!-- three-views stamp: date=2027-01-02 component=b6374a7d4805 sections=b8c44eab7c98 basic=5c1f11707d13 binding=f4f4a1872bbc layout=16d47c5c1078 label-col=f554a022baf2 required-mark=a187f792e9ff rules=46083da8a4ed validate-trigger=d2c3920f1309 validate-first=8d9385078e61 feedback=927b6c10cef8 help-extra=27b2273d6c3c initial-hidden=dc395bc47ee9 dependencies=b5ae3bcd586d instance=0fdc1a50301d submit=b967bfd69952 size-variant=352071957d50 semantic=309225c8188c messages=6c709673b80d dynamic=0e135c0daf76 typed=242a494913b4 model=9dd80a9fa903 status=75aa8052e904 #values=b8c44eab7c98 #api=b8c44eab7c98 #api-item=b8c44eab7c98 #api-field=b8c44eab7c98 #api-methods=b8c44eab7c98 #api-rules=b8c44eab7c98 #api-helpers=b8c44eab7c98 #tokens=b8c44eab7c98 -->
