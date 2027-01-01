# Three views: Form, scenarios

The scenarios of the check by eye: `typical` (the usual use), `middle` (a use in between) and `edge` (an attempt to
break it), first the usual, then the middle, then the edge. An edge scenario names its attacks, as
`edge [long-text, paste]`; the attacks are those of `scripts/three-views.mjs` (ATTACKS). At least: an example has
2 typical, 1 middle and 3 edge scenarios with 3 different attacks; a property or a method that shows something has
1 typical and 2 edge scenarios with 2 different attacks, one of them its own: it covers no other property. There a
text, a color and a number get the attacks of their kind (KINDS). `Covers` names what a scenario checks: `basic` (an
example), `value` (api) (a property of a table), `focus` (method); one scenario may cover several. The steps are in
`steps.mjs`; `npm run three-views:cases` runs them in the ten views, makes a sheet of pictures per scenario, to be
looked at, and writes `ok` and the line of runs at the end. `Result` is `ok` or the number of a fault described under
"Found" of `blocks.md`; no fault found is a fine result.

| Id | Level | Covers | Case | Expected | Result | Place |
| --- | --- | --- | --- | --- | --- | --- |
| basic-1 | typical | `basic`, `labelCol` (api), `wrapperCol` (api), `initialValues` (api), `name` (item), `label` (item), `rules` (item), `value` (field), `status` (field), `attrs` (field), `required` (rule), `message` (rule) | Look at the example | 4 item(s), nothing cut or overlapping | ok |
| basic-2 | typical | `basic`, `labelCol` (api), `wrapperCol` (api), `initialValues` (api), `name` (item), `label` (item), `rules` (item), `value` (field), `status` (field), `attrs` (field), `required` (rule), `message` (rule) | Use the example as it is meant: fill, press, submit | the messages, the values and the look follow | ok |
| basic-3 | middle | `basic` | Change the theme of the site after the example was used | every part takes the colors of the other theme | ok |
| basic-4 | edge [rtl] | `basic`, `labelCol` (api), `wrapperCol` (api), `initialValues` (api), `name` (item), `label` (item), `rules` (item), `value` (field), `status` (field), `attrs` (field), `required` (rule), `message` (rule) | The example in `dir="rtl"`, used | the labels are on the other side, the messages under their fields | ok |
| basic-5 | edge [forced-colors, keyboard-only, tab-back] | `basic` | Tab through the whole form in forced colors, then back | each stop has an outline, the way back ends where it began | ok |
| basic-6 | edge [zoom-200, large-font] | `basic` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut or overlapping | ok |
| basic-7 | edge [no-spaces, double-click, rapid] | `basic` | A word of 80 letters in every text field, then the buttons pressed twice | no text leaves its frame, no error is thrown | ok |
| binding-1 | typical | `binding`, `value` (field), `attrs` (field), `enum` (rule), `type` (rule) | Look at the example | 7 item(s), nothing cut or overlapping | ok |
| binding-2 | typical | `binding`, `value` (field), `attrs` (field), `enum` (rule), `type` (rule) | Use the example as it is meant: fill, press, submit | the messages, the values and the look follow | ok | A7 (H1 F2 S1 R1) |
| binding-3 | middle | `binding` | Change the theme of the site after the example was used | every part takes the colors of the other theme | ok |
| binding-4 | edge [rtl] | `binding`, `value` (field), `attrs` (field), `enum` (rule), `type` (rule) | The example in `dir="rtl"`, used | the labels are on the other side, the messages under their fields | ok | C1 (H2 F3 S2 R1) |
| binding-5 | edge [forced-colors, keyboard-only, tab-back] | `binding` | Tab through the whole form in forced colors, then back | each stop has an outline, the way back ends where it began | ok |
| binding-6 | edge [zoom-200, large-font] | `binding` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut or overlapping | ok |
| binding-7 | edge [no-spaces, double-click, rapid] | `binding` | A word of 80 letters in every text field, then the buttons pressed twice | no text leaves its frame, no error is thrown | ok |
| layout-1 | typical | `layout`, `layout` (api), `labelCol` (api), `wrapperCol` (api), `layout` (item) | Look at the example | 3 item(s), nothing cut or overlapping | ok |
| layout-2 | typical | `layout`, `layout` (api), `labelCol` (api), `wrapperCol` (api), `layout` (item) | Use the example as it is meant: fill, press, submit | the messages, the values and the look follow | ok |
| layout-3 | middle | `layout` | Change the theme of the site after the example was used | every part takes the colors of the other theme | ok |
| layout-4 | edge [rtl] | `layout`, `layout` (api), `labelCol` (api), `wrapperCol` (api), `layout` (item) | The example in `dir="rtl"`, used | the labels are on the other side, the messages under their fields | ok |
| layout-5 | edge [forced-colors, keyboard-only, tab-back] | `layout` | Tab through the whole form in forced colors, then back | each stop has an outline, the way back ends where it began | ok |
| layout-6 | edge [zoom-200, large-font] | `layout` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut or overlapping | ok |
| layout-7 | edge [no-spaces, double-click, rapid] | `layout` | A word of 80 letters in every text field, then the buttons pressed twice | no text leaves its frame, no error is thrown | ok |
| label-col-1 | typical | `label-col`, `labelAlign` (api), `labelWrap` (api), `colon` (api), `labelCol` (api), `wrapperCol` (api) | Look at the example | 2 item(s), nothing cut or overlapping | ok |
| label-col-2 | typical | `label-col`, `labelAlign` (api), `labelWrap` (api), `colon` (api), `labelCol` (api), `wrapperCol` (api) | Use the example as it is meant: fill, press, submit | the messages, the values and the look follow | ok |
| label-col-3 | middle | `label-col` | Change the theme of the site after the example was used | every part takes the colors of the other theme | ok |
| label-col-4 | edge [rtl] | `label-col`, `labelAlign` (api), `labelWrap` (api), `colon` (api), `labelCol` (api), `wrapperCol` (api) | The example in `dir="rtl"`, used | the labels are on the other side, the messages under their fields | ok |
| label-col-5 | edge [forced-colors, keyboard-only, tab-back] | `label-col` | Tab through the whole form in forced colors, then back | each stop has an outline, the way back ends where it began | ok |
| label-col-6 | edge [zoom-200, large-font] | `label-col` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut or overlapping | ok |
| label-col-7 | edge [no-spaces, double-click, rapid] | `label-col` | A word of 80 letters in every text field, then the buttons pressed twice | no text leaves its frame, no error is thrown | ok |
| required-mark-1 | typical | `required-mark`, `requiredMark` (api), `required` (item) | Look at the example | 3 item(s), nothing cut or overlapping | ok |
| required-mark-2 | typical | `required-mark`, `requiredMark` (api), `required` (item) | Use the example as it is meant: fill, press, submit | the messages, the values and the look follow | ok |
| required-mark-3 | middle | `required-mark` | Change the theme of the site after the example was used | every part takes the colors of the other theme | ok |
| required-mark-4 | edge [rtl] | `required-mark`, `requiredMark` (api), `required` (item) | The example in `dir="rtl"`, used | the labels are on the other side, the messages under their fields | ok |
| required-mark-5 | edge [forced-colors, keyboard-only, tab-back] | `required-mark` | Tab through the whole form in forced colors, then back | each stop has an outline, the way back ends where it began | ok |
| required-mark-6 | edge [zoom-200, large-font] | `required-mark` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut or overlapping | ok |
| required-mark-7 | edge [no-spaces, double-click, rapid] | `required-mark` | A word of 80 letters in every text field, then the buttons pressed twice | no text leaves its frame, no error is thrown | ok |
| rules-1 | typical | `rules`, `rules` (api), `rules` (item), `extra` (item), `required` (rule), `type` (rule), `len / min / max` (rule), `pattern` (rule), `whitespace` (rule), `transform` (rule), `message` (rule) | Look at the example | 6 item(s), nothing cut or overlapping | ok |
| rules-2 | typical | `rules`, `rules` (api), `rules` (item), `extra` (item), `required` (rule), `type` (rule), `len / min / max` (rule), `pattern` (rule), `whitespace` (rule), `transform` (rule), `message` (rule) | Use the example as it is meant: fill, press, submit | the messages, the values and the look follow | ok |
| rules-3 | middle | `rules` | Change the theme of the site after the example was used | every part takes the colors of the other theme | ok |
| rules-4 | edge [rtl] | `rules`, `rules` (api), `rules` (item), `extra` (item), `required` (rule), `type` (rule), `len / min / max` (rule), `pattern` (rule), `whitespace` (rule), `transform` (rule), `message` (rule) | The example in `dir="rtl"`, used | the labels are on the other side, the messages under their fields | ok |
| rules-5 | edge [forced-colors, keyboard-only, tab-back] | `rules` | Tab through the whole form in forced colors, then back | each stop has an outline, the way back ends where it began | ok |
| rules-6 | edge [zoom-200, large-font] | `rules` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut or overlapping | ok |
| rules-7 | edge [no-spaces, double-click, rapid] | `rules` | A word of 80 letters in every text field, then the buttons pressed twice | no text leaves its frame, no error is thrown | ok |
| validate-trigger-1 | typical | `validate-trigger`, `validateTrigger` (api), `validateTrigger` (item), `validateDebounce` (item), `validateTrigger` (rule) | Look at the example | 1 item(s), nothing cut or overlapping | ok |
| validate-trigger-2 | typical | `validate-trigger`, `validateTrigger` (api), `validateTrigger` (item), `validateDebounce` (item), `validateTrigger` (rule) | Use the example as it is meant: fill, press, submit | the messages, the values and the look follow | ok |
| validate-trigger-3 | middle | `validate-trigger` | Change the theme of the site after the example was used | every part takes the colors of the other theme | ok |
| validate-trigger-4 | edge [rtl] | `validate-trigger`, `validateTrigger` (api), `validateTrigger` (item), `validateDebounce` (item), `validateTrigger` (rule) | The example in `dir="rtl"`, used | the labels are on the other side, the messages under their fields | ok |
| validate-trigger-5 | edge [forced-colors, keyboard-only, tab-back] | `validate-trigger` | Tab through the whole form in forced colors, then back | each stop has an outline, the way back ends where it began | ok |
| validate-trigger-6 | edge [zoom-200, large-font] | `validate-trigger` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut or overlapping | ok |
| validate-trigger-7 | edge [no-spaces, double-click, rapid] | `validate-trigger` | A word of 80 letters in every text field, then the buttons pressed twice | no text leaves its frame, no error is thrown | ok |
| validate-first-1 | typical | `validate-first`, `validateFirst` (item), `warningOnly` (rule), `pattern` (rule) | Look at the example | 1 item(s), nothing cut or overlapping | ok |
| validate-first-2 | typical | `validate-first`, `validateFirst` (item), `warningOnly` (rule), `pattern` (rule) | Use the example as it is meant: fill, press, submit | the messages, the values and the look follow | ok |
| validate-first-3 | middle | `validate-first` | Change the theme of the site after the example was used | every part takes the colors of the other theme | ok |
| validate-first-4 | edge [rtl] | `validate-first`, `validateFirst` (item), `warningOnly` (rule), `pattern` (rule) | The example in `dir="rtl"`, used | the labels are on the other side, the messages under their fields | ok |
| validate-first-5 | edge [forced-colors, keyboard-only, tab-back] | `validate-first` | Tab through the whole form in forced colors, then back | each stop has an outline, the way back ends where it began | ok |
| validate-first-6 | edge [zoom-200, large-font] | `validate-first` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut or overlapping | ok |
| validate-first-7 | edge [no-spaces, double-click, rapid] | `validate-first` | A word of 80 letters in every text field, then the buttons pressed twice | no text leaves its frame, no error is thrown | ok |
| feedback-1 | typical | `feedback`, `feedbackIcons` (api), `hasFeedback` (item), `validateStatus` (item), `help` (item), `feedback` (field), `validating / touched` (field), `status` (field), `validator` (rule) | Look at the example | 3 item(s), nothing cut or overlapping | ok |
| feedback-2 | typical | `feedback`, `feedbackIcons` (api), `hasFeedback` (item), `validateStatus` (item), `help` (item), `feedback` (field), `validating / touched` (field), `status` (field), `validator` (rule) | Use the example as it is meant: fill, press, submit | the messages, the values and the look follow | ok |
| feedback-3 | middle | `feedback` | Change the theme of the site after the example was used | every part takes the colors of the other theme | ok |
| feedback-4 | edge [rtl] | `feedback`, `feedbackIcons` (api), `hasFeedback` (item), `validateStatus` (item), `help` (item), `feedback` (field), `validating / touched` (field), `status` (field), `validator` (rule) | The example in `dir="rtl"`, used | the labels are on the other side, the messages under their fields | ok |
| feedback-5 | edge [forced-colors, keyboard-only, tab-back] | `feedback` | Tab through the whole form in forced colors, then back | each stop has an outline, the way back ends where it began | ok |
| feedback-6 | edge [zoom-200, large-font] | `feedback` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut or overlapping | ok |
| feedback-7 | edge [no-spaces, double-click, rapid] | `feedback` | A word of 80 letters in every text field, then the buttons pressed twice | no text leaves its frame, no error is thrown | ok |
| help-extra-1 | typical | `help-extra`, `tooltip` (api), `help` (item), `extra` (item), `tooltip` (item), `htmlFor` (item) | Look at the example | 5 item(s), nothing cut or overlapping | ok |
| help-extra-2 | typical | `help-extra`, `tooltip` (api), `help` (item), `extra` (item), `tooltip` (item), `htmlFor` (item) | Use the example as it is meant: fill, press, submit | the messages, the values and the look follow | ok |
| help-extra-3 | middle | `help-extra` | Change the theme of the site after the example was used | every part takes the colors of the other theme | ok |
| help-extra-4 | edge [rtl] | `help-extra`, `tooltip` (api), `help` (item), `extra` (item), `tooltip` (item), `htmlFor` (item) | The example in `dir="rtl"`, used | the labels are on the other side, the messages under their fields | ok |
| help-extra-5 | edge [forced-colors, keyboard-only, tab-back] | `help-extra` | Tab through the whole form in forced colors, then back | each stop has an outline, the way back ends where it began | ok |
| help-extra-6 | edge [zoom-200, large-font] | `help-extra` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut or overlapping | ok |
| help-extra-7 | edge [no-spaces, double-click, rapid] | `help-extra` | A word of 80 letters in every text field, then the buttons pressed twice | no text leaves its frame, no error is thrown | ok |
| initial-hidden-1 | typical | `initial-hidden`, `initialValues` (api), `initialValue` (item), `hidden` (item) | Look at the example | 4 item(s), nothing cut or overlapping | ok |
| initial-hidden-2 | typical | `initial-hidden`, `initialValues` (api), `initialValue` (item), `hidden` (item) | Use the example as it is meant: fill, press, submit | the messages, the values and the look follow | ok |
| initial-hidden-3 | middle | `initial-hidden` | Change the theme of the site after the example was used | every part takes the colors of the other theme | ok |
| initial-hidden-4 | edge [rtl] | `initial-hidden`, `initialValues` (api), `initialValue` (item), `hidden` (item) | The example in `dir="rtl"`, used | the labels are on the other side, the messages under their fields | ok |
| initial-hidden-5 | edge [forced-colors, keyboard-only, tab-back] | `initial-hidden` | Tab through the whole form in forced colors, then back | each stop has an outline, the way back ends where it began | ok |
| initial-hidden-6 | edge [zoom-200, large-font] | `initial-hidden` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut or overlapping | ok |
| initial-hidden-7 | edge [no-spaces, double-click, rapid] | `initial-hidden` | A word of 80 letters in every text field, then the buttons pressed twice | no text leaves its frame, no error is thrown | ok |
| dependencies-1 | typical | `dependencies`, `dependencies` (item), `validator` (rule), `required` (rule) | Look at the example | 3 item(s), nothing cut or overlapping | ok |
| dependencies-2 | typical | `dependencies`, `dependencies` (item), `validator` (rule), `required` (rule) | Use the example as it is meant: fill, press, submit | the messages, the values and the look follow | ok |
| dependencies-3 | middle | `dependencies` | Change the theme of the site after the example was used | every part takes the colors of the other theme | ok |
| dependencies-4 | edge [rtl] | `dependencies`, `dependencies` (item), `validator` (rule), `required` (rule) | The example in `dir="rtl"`, used | the labels are on the other side, the messages under their fields | ok |
| dependencies-5 | edge [forced-colors, keyboard-only, tab-back] | `dependencies` | Tab through the whole form in forced colors, then back | each stop has an outline, the way back ends where it began | ok |
| dependencies-6 | edge [zoom-200, large-font] | `dependencies` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut or overlapping | ok |
| dependencies-7 | edge [no-spaces, double-click, rapid] | `dependencies` | A word of 80 letters in every text field, then the buttons pressed twice | no text leaves its frame, no error is thrown | ok |
| instance-1 | typical | `instance`, `getFieldsValue(names?, { filter }?)` (method), `setFieldsValue(values)` (method), `getFieldsError(names?)` (method), `validateFields(names?, config?)` (method), `resetFields(names?)` (method), `setFields(fields)` (method) | Look at the example | 2 item(s), nothing cut or overlapping | ok |
| instance-2 | typical | `instance`, `getFieldsValue(names?, { filter }?)` (method), `setFieldsValue(values)` (method), `getFieldsError(names?)` (method), `validateFields(names?, config?)` (method), `resetFields(names?)` (method), `setFields(fields)` (method) | Use the example as it is meant: fill, press, submit | the messages, the values and the look follow | ok |
| instance-3 | middle | `instance` | Change the theme of the site after the example was used | every part takes the colors of the other theme | ok |
| instance-4 | edge [rtl] | `instance`, `getFieldsValue(names?, { filter }?)` (method), `setFieldsValue(values)` (method), `getFieldsError(names?)` (method), `validateFields(names?, config?)` (method), `resetFields(names?)` (method), `setFields(fields)` (method) | The example in `dir="rtl"`, used | the labels are on the other side, the messages under their fields | ok |
| instance-5 | edge [forced-colors, keyboard-only, tab-back] | `instance` | Tab through the whole form in forced colors, then back | each stop has an outline, the way back ends where it began | ok |
| instance-6 | edge [zoom-200, large-font] | `instance` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut or overlapping | ok |
| instance-7 | edge [no-spaces, double-click, rapid] | `instance` | A word of 80 letters in every text field, then the buttons pressed twice | no text leaves its frame, no error is thrown | ok |
| submit-1 | typical | `submit`, `scrollToFirstError` (api), `scrollToField(name, options?)` (method), `submit()` (method) | Look at the example | 7 item(s), nothing cut or overlapping | ok |
| submit-2 | typical | `submit`, `scrollToFirstError` (api), `scrollToField(name, options?)` (method), `submit()` (method) | Use the example as it is meant: fill, press, submit | the messages, the values and the look follow | ok |
| submit-3 | middle | `submit` | Change the theme of the site after the example was used | every part takes the colors of the other theme | ok |
| submit-4 | edge [rtl] | `submit`, `scrollToFirstError` (api), `scrollToField(name, options?)` (method), `submit()` (method) | The example in `dir="rtl"`, used | the labels are on the other side, the messages under their fields | ok |
| submit-5 | edge [forced-colors, keyboard-only, tab-back] | `submit` | Tab through the whole form in forced colors, then back | each stop has an outline, the way back ends where it began | ok |
| submit-6 | edge [zoom-200, large-font] | `submit` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut or overlapping | ok |
| submit-7 | edge [no-spaces, double-click, rapid] | `submit` | A word of 80 letters in every text field, then the buttons pressed twice | no text leaves its frame, no error is thrown | ok |
| size-variant-1 | typical | `size-variant`, `disabled` (api), `size` (api), `variant` (api), `disabled / size / variant` (field) | Look at the example | 2 item(s), nothing cut or overlapping | ok |
| size-variant-2 | typical | `size-variant`, `disabled` (api), `size` (api), `variant` (api), `disabled / size / variant` (field) | Use the example as it is meant: fill, press, submit | the messages, the values and the look follow | ok |
| size-variant-3 | middle | `size-variant` | Change the theme of the site after the example was used | every part takes the colors of the other theme | ok |
| size-variant-4 | edge [rtl] | `size-variant`, `disabled` (api), `size` (api), `variant` (api), `disabled / size / variant` (field) | The example in `dir="rtl"`, used | the labels are on the other side, the messages under their fields | ok |
| size-variant-5 | edge [forced-colors, keyboard-only, tab-back] | `size-variant` | Tab through the whole form in forced colors, then back | each stop has an outline, the way back ends where it began | ok |
| size-variant-6 | edge [zoom-200, large-font] | `size-variant` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut or overlapping | ok |
| size-variant-7 | edge [no-spaces, double-click, rapid] | `size-variant` | A word of 80 letters in every text field, then the buttons pressed twice | no text leaves its frame, no error is thrown | ok |
| semantic-1 | typical | `semantic`, `classNames` (api), `styles` (api) | Look at the example | 1 item(s), nothing cut or overlapping | ok |
| semantic-2 | typical | `semantic`, `classNames` (api), `styles` (api) | Use the example as it is meant: fill, press, submit | the messages, the values and the look follow | ok |
| semantic-3 | middle | `semantic` | Change the theme of the site after the example was used | every part takes the colors of the other theme | ok |
| semantic-4 | edge [rtl] | `semantic`, `classNames` (api), `styles` (api) | The example in `dir="rtl"`, used | the labels are on the other side, the messages under their fields | ok |
| semantic-5 | edge [forced-colors, keyboard-only, tab-back] | `semantic` | Tab through the whole form in forced colors, then back | each stop has an outline, the way back ends where it began | ok |
| semantic-6 | edge [zoom-200, large-font] | `semantic` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut or overlapping | ok |
| semantic-7 | edge [no-spaces, double-click, rapid] | `semantic` | A word of 80 letters in every text field, then the buttons pressed twice | no text leaves its frame, no error is thrown | ok |
| messages-1 | typical | `messages`, `validateMessages` (api), `messageVariables` (item), `message` (rule) | Look at the example | 4 item(s), nothing cut or overlapping | ok |
| messages-2 | typical | `messages`, `validateMessages` (api), `messageVariables` (item), `message` (rule) | Use the example as it is meant: fill, press, submit | the messages, the values and the look follow | ok |
| messages-3 | middle | `messages` | Change the theme of the site after the example was used | every part takes the colors of the other theme | ok |
| messages-4 | edge [rtl] | `messages`, `validateMessages` (api), `messageVariables` (item), `message` (rule) | The example in `dir="rtl"`, used | the labels are on the other side, the messages under their fields | ok |
| messages-5 | edge [forced-colors, keyboard-only, tab-back] | `messages` | Tab through the whole form in forced colors, then back | each stop has an outline, the way back ends where it began | ok |
| messages-6 | edge [zoom-200, large-font] | `messages` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut or overlapping | ok |
| messages-7 | edge [no-spaces, double-click, rapid] | `messages` | A word of 80 letters in every text field, then the buttons pressed twice | no text leaves its frame, no error is thrown | ok |
| dynamic-1 | typical | `dynamic`, `name` (item), `setFieldValue(name, value)` (method) | Look at the example | 2 item(s), nothing cut or overlapping | ok |
| dynamic-2 | typical | `dynamic`, `name` (item), `setFieldValue(name, value)` (method) | Use the example as it is meant: fill, press, submit | the messages, the values and the look follow | ok |
| dynamic-3 | middle | `dynamic` | Change the theme of the site after the example was used | every part takes the colors of the other theme | ok |
| dynamic-4 | edge [rtl] | `dynamic`, `name` (item), `setFieldValue(name, value)` (method) | The example in `dir="rtl"`, used | the labels are on the other side, the messages under their fields | ok |
| dynamic-5 | edge [forced-colors, keyboard-only, tab-back] | `dynamic` | Tab through the whole form in forced colors, then back | each stop has an outline, the way back ends where it began | ok |
| dynamic-6 | edge [zoom-200, large-font] | `dynamic` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut or overlapping | ok |
| dynamic-7 | edge [no-spaces, double-click, rapid] | `dynamic` | A word of 80 letters in every text field, then the buttons pressed twice | no text leaves its frame, no error is thrown | ok |
| typed-1 | typical | `typed`, `setFieldValue(name, value)` (method), `getFieldValue(name)` (method), `setFieldsValue(values)` (method) | Look at the example | 3 item(s), nothing cut or overlapping | ok |
| typed-2 | typical | `typed`, `setFieldValue(name, value)` (method), `getFieldValue(name)` (method), `setFieldsValue(values)` (method) | Use the example as it is meant: fill, press, submit | the messages, the values and the look follow | ok |
| typed-3 | middle | `typed` | Change the theme of the site after the example was used | every part takes the colors of the other theme | ok |
| typed-4 | edge [rtl] | `typed`, `setFieldValue(name, value)` (method), `getFieldValue(name)` (method), `setFieldsValue(values)` (method) | The example in `dir="rtl"`, used | the labels are on the other side, the messages under their fields | ok |
| typed-5 | edge [forced-colors, keyboard-only, tab-back] | `typed` | Tab through the whole form in forced colors, then back | each stop has an outline, the way back ends where it began | ok |
| typed-6 | edge [zoom-200, large-font] | `typed` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut or overlapping | ok |
| typed-7 | edge [no-spaces, double-click, rapid] | `typed` | A word of 80 letters in every text field, then the buttons pressed twice | no text leaves its frame, no error is thrown | ok |
| model-1 | typical | `model`, `model` (api), `rules` (api) | Look at the example | 4 item(s), nothing cut or overlapping | ok |
| model-2 | typical | `model`, `model` (api), `rules` (api) | Use the example as it is meant: fill, press, submit | the messages, the values and the look follow | ok |
| model-3 | middle | `model` | Change the theme of the site after the example was used | every part takes the colors of the other theme | ok |
| model-4 | edge [rtl] | `model`, `model` (api), `rules` (api) | The example in `dir="rtl"`, used | the labels are on the other side, the messages under their fields | ok |
| model-5 | edge [forced-colors, keyboard-only, tab-back] | `model` | Tab through the whole form in forced colors, then back | each stop has an outline, the way back ends where it began | ok |
| model-6 | edge [zoom-200, large-font] | `model` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut or overlapping | ok |
| model-7 | edge [no-spaces, double-click, rapid] | `model` | A word of 80 letters in every text field, then the buttons pressed twice | no text leaves its frame, no error is thrown | ok |
| v-label-empty | edge [empty] | `label` (item) | An empty string beside an ordinary item | no empty line, no name of the field from nothing | ok |
| v-label-spaces | edge [only-spaces] | `label` (item) | A text of only spaces | nothing breaks | ok |
| v-label-long | edge [long-text] | `label` (item) | A long sentence, in the three layouts | it stays in its column, the next item is under it | ok |
| v-label-word | edge [no-spaces, long-text] | `label` (item) | A word of 80 letters, in the three layouts | it stays in its column | ok |
| v-label-rtl | edge [rtl] | `label` (item) | A Hebrew text in `dir="rtl"` | it starts at the right | ok |
| v-help-empty | edge [empty] | `help` (item) | An empty string beside an ordinary item | no empty line, no name of the field from nothing | ok |
| v-help-spaces | edge [only-spaces] | `help` (item) | A text of only spaces | nothing breaks | ok |
| v-help-long | edge [long-text] | `help` (item) | A long sentence, in the three layouts | it stays in its column, the next item is under it | ok |
| v-help-word | edge [no-spaces, long-text] | `help` (item) | A word of 80 letters, in the three layouts | it stays in its column | ok |
| v-help-rtl | edge [rtl] | `help` (item) | A Hebrew text in `dir="rtl"` | it starts at the right | ok |
| v-extra-empty | edge [empty] | `extra` (item) | An empty string beside an ordinary item | no empty line, no name of the field from nothing | ok |
| v-extra-spaces | edge [only-spaces] | `extra` (item) | A text of only spaces | nothing breaks | ok |
| v-extra-long | edge [long-text] | `extra` (item) | A long sentence, in the three layouts | it stays in its column, the next item is under it | ok |
| v-extra-word | edge [no-spaces, long-text] | `extra` (item) | A word of 80 letters, in the three layouts | it stays in its column | ok |
| v-extra-rtl | edge [rtl] | `extra` (item) | A Hebrew text in `dir="rtl"` | it starts at the right | ok |
| v-label-emoji | edge [emoji, zero-width] | `label` (item) | An emoji and an invisible character | the label keeps its line | ok |
| v-label-wrap-word | edge [no-spaces, long-item] | `labelWrap` (api) | `labelWrap` with a word of 80 letters, a star, an icon and `(optional)` | the word breaks, the marks stay | ok |
| v-label-wrap-live | edge [live-change] | `labelWrap` (api) | Switched twice | the row grows and returns | ok |
| v-tooltip-empty | edge [empty] | `tooltip` (item) | An empty string | no icon that opens nothing | ok |
| v-tooltip-spaces | edge [only-spaces] | `tooltip` (item) | A text of only spaces | nothing breaks | ok |
| v-tooltip-long | edge [long-text, long-item] | `tooltip` (item) | A long text, a long label beside the icon | the tooltip wraps on the screen, the icon stays in its column | ok |
| v-tooltip-rtl | edge [rtl] | `tooltip` (item) | In `dir="rtl"` | the icon is on the left of the label | ok |
| v-form-tooltip-icon | edge [long-item] | `tooltip` (api) | A text of 40 letters as the icon of every tooltip | the label and the icon stay in the column | ok |
| v-form-tooltip-live | edge [change-while-open] | `tooltip` (api) | The placement changes while the tooltip is open | it stays on the screen | ok |
| v-layout-wrong | edge [wrong-value] | `layout` (api) | An unknown layout in the built site | the horizontal one is used | ok |
| v-layout-live | edge [live-change, rapid] | `layout` (api) | Switched seven times with a message shown | the last layout is drawn, the message stays | ok |
| v-item-layout | edge [wrong-value, long-item] | `layout` (item) | Vertical and unknown items in a horizontal form, a vertical one in an inline form | each keeps to its own layout | ok |
| v-item-layout-live | edge [live-change] | `layout` (item) | One item switched | the others stand still | ok |
| v-labelCol-odd | edge [zero, negative] | `labelCol` (api) | Spans of 0, 24, -3 | the control can be used | ok |
| v-labelCol-only | edge [long-item] | `labelCol` (api) | Only `labelCol`, no `wrapperCol`, a long label | the other column takes the rest | ok |
| v-wrapperCol-odd | edge [zero, negative] | `wrapperCol` (api) | Spans of 24, 23, -3 | the control can be used | ok |
| v-wrapperCol-only | edge [long-item] | `wrapperCol` (api) | Only `wrapperCol`, no `labelCol`, a long label | the other column takes the rest | ok |
| v-align-wrong | edge [wrong-value] | `labelAlign` (api) | An unknown alignment | the label is drawn as `end` | ok |
| v-align-rtl | edge [rtl] | `labelAlign` (api) | `start` in `dir="rtl"` | the label stands at the right edge | ok |
| v-colon-label | edge [long-item] | `colon` (api) | A label that ends with its own colon, `null` as a label, a tooltip | one colon of the form after each | ok |
| v-colon-live | edge [live-change] | `colon` (api) | Switched off | the label does not move | ok |
| t-item-looks | typical | `colon` (item), `labelAlign` (item), `labelWrap` (item), `labelCol` (item), `wrapperCol` (item) | One of two items with its own columns, alignment, wrap and no colon | only that item differs | ok | D1 (H3 F2 S2 R1) |
| v-item-looks | edge [long-item] | `colon` (item), `labelAlign` (item), `labelWrap` (item), `labelCol` (item), `wrapperCol` (item) | An item with its own columns, alignment, wrap and no colon among others | only that item differs | ok | D1 (H3 F2 S2 R1) |
| v-item-looks-wrong | edge [wrong-value] | `labelCol` (item), `wrapperCol` (item) | Spans over 24 in one item | the control goes under the label | ok | D4 (H3 F3 S2 R1) |
| v-item-colon | edge [live-change] | `colon` (item) | Switched off on one of two items | its colon goes, the one of the other stays | ok | D1 (H3 F2 S2 R1) |
| v-item-align | edge [wrong-value, live-change] | `labelAlign` (item) | An unknown alignment, then `start` | the first is drawn as `end`, the second at the start | ok | D4 (H3 F3 S2 R1) |
| v-item-wrap | edge [live-change] | `labelWrap` (item) | Switched on for one of two items with long labels | that row grows, the other keeps its height | ok | D1 (H3 F2 S2 R1) |
| v-item-labelCol-odd | edge [zero, negative] | `labelCol` (item) | Spans of 0, 24, -3 on three items | the controls can be used | ok | C1 (H2 F3 S2 R1) |
| v-item-wrapperCol-odd | edge [zero, negative] | `wrapperCol` (item) | Spans of 24, 23, -3 on three items | the controls can be used | ok | C1 (H2 F3 S2 R1) |
| v-mark-snippet | edge [long-item] | `requiredMark` (api) | A snippet that draws a long text | it is cut with an ellipsis or wraps | ok |
| v-mark-wrong | edge [wrong-value, long-text] | `requiredMark` (api) | An unknown word, and `optional` with a long label | no mark for the unknown one, `(optional)` can be seen | ok |
| v-required-live | edge [live-change] | `required` (item) | Switched off and on | the star and `aria-required` follow | ok |
| v-required-long | edge [long-text] | `required` (item) | A star before a long label | the star is never cut off | ok |
| v-status-wrong | edge [wrong-value] | `validateStatus` (item) | An unknown status with `hasFeedback` in the built site | no icon of another status | ok |
| v-status-live | edge [rapid, live-change] | `validateStatus` (item) | Error to success seven times | the last status is drawn, the row keeps its height | ok |
| v-feedback-size | edge [long-item] | `hasFeedback` (item) | The icon in the three sizes, a long value | the icon is whole, the value has room | ok |
| v-feedback-forced | edge [forced-colors] | `hasFeedback` (item) | The four icons in forced colors | four shapes that differ | ok |
| v-icons-long | edge [long-item] | `feedbackIcons` (api) | A short text as the icon | it stays in the field, the value has room | ok |
| v-icons-none | edge [no-items] | `feedbackIcons` (api) | An empty set of icons | the icon of the library is drawn | ok |
| v-rules-many | edge [many-items] | `rules` (item) | Five rules that all fail | five lines, the next item is under them | ok |
| v-rules-none | edge [no-items] | `rules` (item) | An empty list | no star, no message | ok |
| v-form-rules-many | edge [many-items] | `rules` (api) | Rules on the form and on the item, all fail | those of the form come first | ok |
| v-form-rules-live | edge [live-change] | `rules` (api) | The rules are taken away | the star goes with them | ok |
| v-message-empty | edge [empty] | `message` (rule) | An empty string | the generated text is shown, not an empty red line | ok |
| v-message-spaces | edge [only-spaces] | `message` (rule) | A text of only spaces | the field is still marked as wrong | ok |
| v-message-long | edge [long-text] | `message` (rule) | A long sentence | it wraps, the next item goes down | ok |
| v-message-word | edge [no-spaces, long-text] | `message` (rule) | A word of 80 letters | it breaks inside its column | ok |
| v-message-rtl | edge [rtl] | `message` (rule) | A Hebrew text in `dir="rtl"` | it starts under the right edge of the control | ok |
| v-messages-empty | edge [empty] | `validateMessages` (api) | An empty template | the English text is shown, not an empty red line | ok |
| v-messages-odd | edge [wrong-value, long-text] | `validateMessages` (api) | An unknown variable and a long label in the text | the unknown one stays as text, the message wraps | ok |
| v-variables-odd | edge [empty] | `messageVariables` (item) | An empty variable, and `name` of the consumer | the name of the consumer wins | ok |
| v-variables-long | edge [long-text] | `messageVariables` (item) | A word of 80 letters as the name | it breaks inside its column | ok |
| v-required-zero | edge [zero] | `required` (rule) | The value 0 | it is a value | ok |
| v-required-empty | edge [empty] | `required` (rule) | An empty string | one message | ok |
| v-type-wrong | edge [wrong-value] | `type` (rule) | A text where a number is asked | one message | ok |
| v-type-huge | edge [huge] | `type` (rule) | A number over the safe ones as an integer | it passes | ok |
| v-len-zero | edge [zero] | `len / min / max` (rule) | `max: 0` for a text of one letter | one message | ok |
| v-len-negative | edge [negative] | `len / min / max` (rule) | `min: -5` for the number -9 | one message | ok |
| v-len-huge | edge [huge] | `len / min / max` (rule) | `max: 1000000` for a number over it | one message | ok |
| v-pattern-empty | edge [empty] | `pattern` (rule) | An empty value and a pattern | a field that is not required passes | ok |
| v-pattern-long | edge [long-text] | `pattern` (rule) | The generated text with a long value | the message wraps | ok |
| v-enum-none | edge [no-items] | `enum` (rule) | An empty list | one message | ok |
| v-enum-many | edge [many-items] | `enum` (rule) | Forty long values in the generated text | the message wraps | ok |
| v-whitespace | edge [only-spaces] | `whitespace` (rule) | A value of only spaces | one message | ok |
| v-whitespace-empty | edge [empty] | `whitespace` (rule) | An empty value | a field that is not required passes | ok |
| v-transform | edge [only-spaces] | `transform` (rule) | Spaces trimmed before a required check | one message | ok |
| v-transform-wrong | edge [wrong-value] | `transform` (rule) | A transform that returns `undefined` | one message of the required rule | ok |
| v-validator-many | edge [many-items] | `validator` (rule) | A validator that returns three errors | three lines | ok |
| v-validator-empty | edge [empty] | `validator` (rule) | A validator that rejects with an empty text | the default text, not an empty line | ok |
| v-warning-mix | edge [many-items] | `warningOnly` (rule) | Two errors and two warnings | the errors stand first | ok |
| v-warning-long | edge [long-text] | `warningOnly` (rule) | A long warning | it wraps | ok |
| v-fields-many | edge [many-items] | `defaultField / fields` (rule) | Five wrong elements of a list | each message is a line | ok |
| v-fields-none | edge [no-items] | `defaultField / fields` (rule) | An empty list | it passes | ok |
| v-debounce-zero | edge [zero, negative] | `validateDebounce` (item) | A debounce of 0 and of -100 | the check runs at once | ok |
| v-debounce-huge | edge [huge, rapid] | `validateDebounce` (item) | A debounce of 1000000 ms, then a submit | nothing while typing, the submit checks at once | ok |
| v-first-parallel | edge [rapid] | `validateFirst` (item) | Two slow checks that answer in the other order, typed fast | the message is of the last value | ok |
| v-first-live | edge [live-change] | `validateFirst` (item) | Switched between two checks | four lines become one | ok |
| v-depend-self | edge [wrong-value] | `dependencies` (item) | A field that depends on itself and on one that is not there | no endless check | ok |
| v-depend-many | edge [many-items, rapid] | `dependencies` (item) | Two fields that depend on each other, typed fast | both messages follow | ok |
| v-shift | edge [rapid] | `help` (item) | A message that comes and goes under the first of two items | the second item does not move | ok |
| v-initial-missing | edge [no-items] | `initialValues` (api) | No value for a field with a Select | the field is empty and can be used | ok |
| v-initial-long | edge [long-text] | `initialValues` (api) | A long value | it stays in the field | ok |
| v-initial-item | edge [zero, empty] | `initialValue` (item) | The value 0 as a text and an empty one | each is kept | ok |
| v-initial-item-live | edge [live-change] | `initialValue` (item) | Changed after the start | the value of the user stays | ok |
| v-hidden-first | edge [no-items] | `hidden` (item) | Every item hidden | no empty room | ok |
| v-hidden-live | edge [rapid] | `hidden` (item) | Shown and hidden seven times | the last state is drawn | ok |
| v-hidden-error | edge [disabled-mix] | `scrollToFirstError` (api) | The first wrong field is hidden, the second is shown | the focus goes to the field that can be seen | ok |
| v-scroll-off | edge [rapid, wrong-value] | `scrollToFirstError` (api) | `false`, submitted three times | the focus stays on the button | ok |
| v-scroll-far | edge [many-items] | `scrollToFirstError` (api) | Forty items, the first is wrong, the button is far below | the field with its label is on the screen | ok |
| v-disabled-all | edge [disabled-mix] | `disabled` (api) | Every kind of control in a disabled form | none can be used | ok |
| v-disabled-live | edge [live-change] | `disabled` (api) | Switched while a field has the focus | the colors follow, nothing moves | ok |
| v-size-line | edge [long-item] | `size` (api) | Every kind of control in the three sizes | the label stands on the line of its control | ok |
| v-size-wrong | edge [wrong-value] | `size` (api) | An unknown size in the built site | the controls take the default | ok |
| v-variant-status | edge [keyboard-only] | `variant` (api) | The four variants with an error, focused | the error and the focus can be seen | ok |
| v-variant-wrong | edge [wrong-value] | `variant` (api) | An unknown variant | the controls take the default | ok |
| v-model-missing | edge [no-items] | `model` (api) | A model without the field, filled by `initialValues` | the value is there | ok |
| v-model-live | edge [live-change] | `model` (api) | The model is replaced | the field shows the new one, no message | ok |
| v-classes | edge [long-item] | `classNames` (api) | A class on every part | each part has its own | ok |
| v-classes-live | edge [live-change] | `classNames` (api) | Taken away | the classes of the library stay | ok |
| v-styles | edge [large-font] | `styles` (api) | A label of 24 px, a control box with a padding | nothing overlaps | ok |
| v-styles-wrong | edge [wrong-value] | `styles` (api) | An unknown property | it is ignored | ok |
| v-name-dots | edge [only-spaces, long-item] | `name` (item) | Names with dots, spaces and a number, a path of three | each label focuses its field | ok |
| v-name-double | edge [live-change] | `name` (item) | Two items with the same name | both show one value | ok |
| v-name-form | edge [empty, only-spaces] | `name` (api) | An empty name and one of spaces, two forms | no two controls share an id | ok |
| v-for | edge [wrong-value] | `htmlFor` (item) | The id of nothing | a press on the label does nothing | ok |
| v-for-null | edge [live-change] | `htmlFor` (item) | `null` and back | the label focuses its field again | ok |
| v-field-status | edge [rapid] | `status` (field) | An error that comes and goes while typing | the frame follows | ok |
| v-field-status-off | edge [wrong-value] | `status` (field) | A control that does not take the status | the message is still there | ok |
| v-field-attrs | edge [live-change] | `attrs` (field) | A message and a hint that come and go | `aria-describedby` names what is there | ok |
| v-field-attrs-two | edge [long-item] | `attrs` (field) | Two forms with the same fields | no two ids are equal | ok |
| v-field-value | edge [emoji, long-text] | `value` (field) | An emoji and a long text typed | the value is whole | ok |
| v-field-value-group | edge [wrong-value] | `value` (field) | A native select and a native textarea | the values follow | ok |
| v-field-errors | edge [many-items] | `errors / warnings` (field) | The messages drawn by the consumer, `help={false}` | they are shown once | ok |
| v-field-errors-none | edge [no-items] | `errors / warnings` (field) | A field without rules | an empty list | ok |
| v-field-flags | edge [rapid] | `validating / touched` (field) | A slow check, the value changed while it runs | the flag goes off with the last one | ok |
| v-field-flags-reset | edge [mid-animation] | `validating / touched` (field) | Reset while a check runs | both flags go off | ok |
| v-field-look | edge [live-change] | `disabled / size / variant` (field) | Changed on the form | a control of the consumer follows | ok |
| v-field-look-none | edge [no-items] | `disabled / size / variant` (field) | Nothing set on the form | all are undefined | ok |
| v-field-feedback | edge [live-change] | `feedback` (field) | The status goes away | the icon goes with it | ok |
| v-field-feedback-off | edge [no-items] | `feedback` (field) | Without `hasFeedback` | no icon | ok |
| v-trigger-item | edge [rapid] | `validateTrigger` (item) | `blur` on the item, left twice | one message | ok |
| v-trigger-item-none | edge [no-items] | `validateTrigger` (item) | An empty list | only the submit checks | ok |
| v-trigger-form | edge [no-items] | `validateTrigger` (api) | An empty list on the form | only the submit checks | ok |
| v-trigger-form-live | edge [live-change] | `validateTrigger` (api) | From `change` to `blur` | the next key does not check | ok |
| v-trigger-rule | edge [many-items] | `validateTrigger` (rule) | One rule on `change`, one on `blur` | each at its time | ok |
| v-trigger-rule-out | edge [wrong-value] | `validateTrigger` (rule) | A trigger the item does not have | only the submit checks | ok |
| m-get-none | edge [wrong-value] | `getFieldValue(name)` (method) | A name that is not there | undefined | ok |
| m-get-path | edge [long-item] | `getFieldValue(name)` (method) | A path that leaves the data | undefined, no error | ok |
| m-values-filter | edge [no-items] | `getFieldsValue(names?, { filter }?)` (method) | A filter that keeps nothing | an empty object | ok |
| m-values-names | edge [one-item] | `getFieldsValue(names?, { filter }?)` (method) | One name | only that value | ok |
| m-set-long | edge [long-text] | `setFieldValue(name, value)` (method) | A long value over a message | the message goes | ok |
| m-set-rapid | edge [rapid] | `setFieldValue(name, value)` (method) | Set a hundred times | the last one stays | ok |
| m-set-all-empty | edge [no-items] | `setFieldsValue(values)` (method) | An empty object | nothing changes | ok |
| m-set-all-more | edge [many-items] | `setFieldsValue(values)` (method) | Values for fields that are not there | they are kept for later | ok |
| m-error-1 | typical | `getFieldError(name)` (method), `getFieldWarning(name)` (method) | After a failed check | one error | ok | A19 (H2 F1 S1 R1) |
| m-error-none | edge [wrong-value] | `getFieldError(name)` (method) | A name that is not there | an empty list | ok | B7 (H2 F3 S1 R1) |
| m-error-many | edge [many-items] | `getFieldError(name)` (method) | Five rules that fail | five texts | ok | A22 (H2 F2 S1 R1) |
| m-warning-none | edge [wrong-value] | `getFieldWarning(name)` (method) | A name that is not there | an empty list | ok | C10 (H3 F3 S1 R1) |
| m-warning-many | edge [many-items] | `getFieldWarning(name)` (method) | Three warnings and no error | three texts, the check passes | ok | C7 (H3 F2 S1 R1) |
| m-errors-names | edge [no-items] | `getFieldsError(names?)` (method) | An empty list of names | an empty list | ok |
| m-errors-all | edge [many-items] | `getFieldsError(names?)` (method) | Every field | a row for each | ok |
| m-touched-1 | typical | `isFieldTouched(name)` (method), `isFieldsTouched(names?, allTouched?)` (method), `isFieldValidating(name)` (method) | One of two fields typed in | any: yes, all: no | ok | A22 (H2 F2 S1 R1) |
| m-touched-none | edge [no-items] | `isFieldsTouched(names?, allTouched?)` (method) | An empty list, all of them | no | ok | C10 (H3 F3 S1 R1) |
| m-touched-set | edge [wrong-value] | `isFieldTouched(name)` (method) | Set from code | not touched | ok | A22 (H2 F2 S1 R1) |
| m-touched-keys | edge [keyboard-only] | `isFieldTouched(name)` (method) | A field with a check on blur is passed with Tab, nothing is typed | it counts as touched | ok | C7 (H3 F2 S1 R1) |
| m-touched-other | edge [one-item] | `isFieldsTouched(names?, allTouched?)` (method) | A list of one name, another field is typed in | no | ok | A22 (H2 F2 S1 R1) |
| m-validating-none | edge [wrong-value] | `isFieldValidating(name)` (method) | A name that is not there | no | ok | C10 (H3 F3 S1 R1) |
| m-validating-mid | edge [mid-animation] | `isFieldValidating(name)` (method) | Asked while a check of 200 ms runs and after it | yes, then no | ok | A23 (H2 F2 S1 R2) |
| m-fields-long | edge [long-text] | `setFields(fields)` (method) | A long error and a long warning from the server | both wrap under the field | ok |
| m-fields-validating | edge [rapid] | `setFields(fields)` (method) | `validating` on and off | the state follows | ok |
| m-validate-only | edge [keyboard-only] | `validateFields(names?, config?)` (method) | `validateOnly` | it rejects, no message is shown | ok |
| m-validate-rapid | edge [rapid] | `validateFields(names?, config?)` (method) | Called five times at once | one message | ok |
| m-reset-one | edge [one-item] | `resetFields(names?)` (method) | One name | the other keeps its value | ok |
| m-reset-mid | edge [mid-animation] | `resetFields(names?)` (method) | While a slow check runs | its message does not come | ok |
| m-submit-rapid | edge [rapid] | `submit()` (method) | Called three times | one message, the focus on the field | ok |
| m-submit-form-less | edge [wrong-value] | `submit()` (method) | On an instance without a form | nothing happens | ok |
| m-scroll-none | edge [wrong-value] | `scrollToField(name, options?)` (method) | A name that is not there | nothing happens | ok |
| m-scroll-focus | edge [keyboard-only] | `scrollToField(name, options?)` (method) | With `focus` | the field has the focus | ok |
| t-name | typical | `name` (api), `errors / warnings` (field), `defaultField / fields` (rule) | A named form, a list with a rule for each element, the messages read by the consumer | the id starts with the name, the message is there | ok |
| v-name-form-live | edge [live-change] | `name` (api) | The name changes while a field has the focus | the label still names its field | ok |
| v-variant-line | edge [one-item] | `variant` (api) | An `underlined` field with an error | the line has the color of the error | ok |
| v-layout-wrap | edge [many-items, long-item] | `layout` (api) | Six items of an inline form on two lines and more | there is room between the lines | ok |
| v-item-layout-inline | edge [long-item] | `layout` (item) | A vertical item in an inline form | the label does not touch its control | ok |
| v-mark-optional-wrap | edge [long-text] | `requiredMark` (api) | `optional` with `labelWrap` and a long label | `(optional)` stays one word | ok |
| f-rows-cut | typical | `dynamic`, `name` (item) | Three rows that drop their values: the middle one is removed, then the last one, then a new one is added | the other rows keep their names; the new row is empty and is the only new one | ok | A1 (H1 F1 S1 R1) |
| f-rows-swap | middle | `dynamic`, `name` (item) | The first and the last of three rows change places, twice | each name goes with its row | ok | A7 (H1 F2 S1 R1) |
| f-rows-message | middle | `dynamic`, `required` (rule) | An empty row has its message, a filled row is put before it | the message is not under the filled one | ok | A22 (H2 F2 S1 R1) |
| f-name-list | edge [live-change] | `name` (item) | The name is given again as a new list with the same steps while a message is shown | the message, the typed text and the focus stay | ok | A7 (H1 F2 S1 R1) |
| f-names-of-object | middle | `name` (item) | Fields named `constructor`, `toString` and `valueOf`, one is typed in | each shows its own text, empty at first | ok | A13 (H1 F3 S1 R1) |
| f-class | middle | `getFieldsValue(names?, { filter }?)` (method) | A `URL` and a `Map` as values | both come out as they went in | ok | A7 (H1 F2 S1 R1) |
| f-reset-null | middle | `resetFields(names?)` (method) | An initial value of `null`, reset by name and as a whole | both give `null` | ok | B7 (H2 F3 S1 R1) |
| f-binding-text | typical | `binding`, `type` (rule) | Words are typed letter by letter in "Function binding": "red green blue sky", then the last is removed | the text stays as it is typed; four words are too many, three are not | ok | A4 (H1 F1 S2 R1) |
| f-validating-ends | middle | `hasFeedback` (item), `validating / touched` (field) | A slow check on blur, the text is changed while it runs | the icon of a running check goes off | ok | B5 (H2 F2 S2 R2) |
| f-debounce-reset | middle | `validateDebounce` (item), `resetFields(names?)` (method) | A letter is typed, the form is reset before the check of 300 ms starts | the field is empty and has no message | ok | B5 (H2 F2 S2 R2) |
| f-native-reset | typical | `initial-hidden`, `initialValues` (api), `initialValue` (item) | Two texts are changed, one is emptied, then the reset button is pressed | the fields and the values are those of the start | ok | A1 (H1 F1 S1 R1) |
| f-submit-reset | middle | `submit()` (method), `resetFields(names?)` (method) | The form is reset while the slow check of a submit runs | the clean form gets no message | ok | B5 (H2 F2 S2 R2) |
| f-submit-change | typical | `submit()` (method), `rules` (api) | Send, and the text is removed while the slow check runs | the empty form is not sent, the message is there | ok | A8 (H1 F2 S1 R2) |
| f-set-object | middle | `setFieldValue(name, value)` (method) | The whole object is set over the messages of two fields inside it | the messages go, the values are shown | ok | B4 (H2 F2 S2 R1) |
| f-validate-none | edge [no-items] | `validateFields(names?, config?)` (method) | An empty list of names | an empty object, no message | ok | B7 (H2 F3 S1 R1) |
| f-scroll-editor | middle | `scrollToField(name, options?)` (method) | Two editors, `contenteditable=""` and `"plaintext-only"` | each takes the focus | ok | C1 (H2 F3 S2 R1) |
| f-press-blur | typical | `validateTrigger` (item), `validate-trigger` | A check on blur: a wrong field is left by a slow press on the button under it, whose long message comes | the button stands still until the click, the click counts and finds the error, then the message is shown | ok | A7 (H1 F2 S1 R1) |
| f-press-next | middle | `validateTrigger` (item), `isFieldValidating(name)` (method) | "Next" asks for the errors of a field that its press has just left | it sees that the check runs and waits for its end | ok | A7 (H1 F2 S1 R1) |
| f-part-message | middle | `defaultField / fields` (rule), `message` (rule) | A wrong part of a list and of an object, the generated texts | the number of the rule stands in the text | ok | B4 (H2 F2 S2 R1) |
| f-own-field | edge [wrong-value] | `validator` (rule) | A validator rejects with an error of a server that has a `field` of its own: a number, a list, a text | the text of each error is shown | ok | A16 (H1 F3 S2 R1) |
| f-beside-phone | typical | `labelCol` (api), `wrapperCol` (api), `labelAlign` (api) | Columns with `xs` of 8 and 16 parts | on a phone too the label stands on the line of its control and at it | ok | D1 (H3 F2 S2 R1) |
| f-wrapper-width | typical | `layout`, `wrapperCol` (item) | A `div` with a field alone in an item, a field with "USD" after it, a `div` with `width: fit-content` | the first takes the whole column, "USD" stays on the line, the last is as wide as its content | ok | C4 (H3 F1 S2 R1) |
| f-inline-message | typical | `layout` (api), `help` (item) | An inline form: a long message under a field and under a Switch | the messages wrap, the items after them stand still | ok | B4 (H2 F2 S2 R1) |
| page-row | edge [long-text] | `layout`, `layout` (api) | An inline form in a flex row beside a text, a form in a column of 200 px | each keeps to its place | ok |
| page-group | edge [disabled-mix, long-item] | `binding`, `value` (field) | A group of controls and a long text as the content of an item | the content stays in its column | ok |

<!-- three-views runs: basic-1=60fa6374dbc5 basic-2=548f57ba84bb basic-3=7f836fe1741e basic-4=8261380c91e1 basic-5=63621733fe69 basic-6=98f0a131a0b9 basic-7=a716f6604bfb binding-1=83db6714d138 binding-2=2c0f394048ac binding-3=c79f716cdd41 binding-4=7d11108e7c11 binding-5=96943fd0582c binding-6=02dd5d85ba9b binding-7=150366d9a846 layout-1=b068501ec23a layout-2=8f1ee0ec57cc layout-3=ef8b01fab0d6 layout-4=9bd197c51428 layout-5=747f5e3277e3 layout-6=d9b0fde1afa6 layout-7=8d7ae201c444 label-col-1=a84c4a1da701 label-col-2=057957368456 label-col-3=6d193e19057a label-col-4=59a887448e70 label-col-5=dce823f1bd49 label-col-6=790209420a70 label-col-7=933556608db1 required-mark-1=15fa83d20b61 required-mark-2=d85d1d3756df required-mark-3=e9c82e88d143 required-mark-4=dfc2e4707537 required-mark-5=2b79da99dc6d required-mark-6=98fd3197e232 required-mark-7=eab10df2e9cf rules-1=344bcc711d78 rules-2=7af4929d72a3 rules-3=18c771e32361 rules-4=b2bc592b2cb1 rules-5=c77d18575b4c rules-6=be168610fcbf rules-7=0b45fce170fd validate-trigger-1=ab3713ca9c56 validate-trigger-2=042d25c91c87 validate-trigger-3=654e8a1e53fd validate-trigger-4=cd9f3930b133 validate-trigger-5=4984c153a1c0 validate-trigger-6=41b701852996 validate-trigger-7=3b4443720c2b validate-first-1=e57a1923278e validate-first-2=2e1b2a9d0f3b validate-first-3=2c42303970fd validate-first-4=4a9dde8bbe9c validate-first-5=2f4974c13b6f validate-first-6=90a0f1bc9eec validate-first-7=23fac4641ab5 feedback-1=6be7c350c817 feedback-2=840b0af5763b feedback-3=3c912ce33c93 feedback-4=ded3f10b0986 feedback-5=8964a2dc41a6 feedback-6=568f7bf9425e feedback-7=f98e61499748 help-extra-1=d35ccc433b93 help-extra-2=f3ea87d2e1d0 help-extra-3=d2dd764e8036 help-extra-4=dc611edf168d help-extra-5=e44e33bb5b25 help-extra-6=0069de9a45e2 help-extra-7=dcd8b49cfd7c initial-hidden-1=c11db05da020 initial-hidden-2=3ac1978e8c16 initial-hidden-3=19dd0eb47955 initial-hidden-4=975f18032e73 initial-hidden-5=9647f1f4609c initial-hidden-6=c3344e1024e9 initial-hidden-7=cdcef1687d51 dependencies-1=d6f9ae521e1c dependencies-2=f37ea3486a70 dependencies-3=d8697dd90beb dependencies-4=be3500cc0d86 dependencies-5=6ccb680ba609 dependencies-6=ea1cd6df4424 dependencies-7=bf813a61f93c instance-1=1d4319eedf7d instance-2=9f392b432795 instance-3=a4f81c114c13 instance-4=0740b1fce72b instance-5=12cdf641a44e instance-6=3db48ed785ad instance-7=4cd8e1c6f3ca submit-1=c5ad30e1a964 submit-2=a71b6d47a148 submit-3=6bd8535642b3 submit-4=cafb8c7f54f2 submit-5=f15e7f5aba8e submit-6=0869981ffc10 submit-7=d592a528e7f7 size-variant-1=ff44bb996a67 size-variant-2=1505276d14f9 size-variant-3=1f215f4240aa size-variant-4=aa3caa02da16 size-variant-5=a5edb8714eb7 size-variant-6=e699ba563e47 size-variant-7=91fcce52da1b semantic-1=27380607e36e semantic-2=6d869de0fbdb semantic-3=0c712f583fd6 semantic-4=011cc0221cf2 semantic-5=aebc46118ddc semantic-6=000e49ce7cab semantic-7=279a9991bde9 messages-1=1a5e29b03406 messages-2=ddcd6a3f5900 messages-3=1496e45440f7 messages-4=d4e1bdbf659d messages-5=22e229af3a8b messages-6=9b3a1813e4c3 messages-7=a4696e4713b5 dynamic-1=ddcdc85b2258 dynamic-2=74bdc9e2bff1 dynamic-3=6de3478ddc8f dynamic-4=de9712845ff4 dynamic-5=e0d4b9774f52 dynamic-6=2228f1f7564b dynamic-7=5788ec9b037d typed-1=2724a8460aed typed-2=b7b284e52daa typed-3=8a6fb2a63a60 typed-4=090381a45221 typed-5=2ac992e90773 typed-6=cada308d8799 typed-7=c17cd05846ea model-1=5871df6b06f2 model-2=bb69b21c9361 model-3=a762e9f106c8 model-4=2df53f52f84b model-5=d33d5355584c model-6=c262b3601228 model-7=95cdf7e4792d v-label-empty=eb90cc7ef0e4 v-label-spaces=b9264e7569a3 v-label-long=82c7082aa53b v-label-word=fe938d86da76 v-label-rtl=dd9b5e932fa7 v-help-empty=18876e99e8e8 v-help-spaces=9b9dedad6934 v-help-long=116f6299c781 v-help-word=28587e99a88a v-help-rtl=ed04431bdc73 v-extra-empty=953e85843042 v-extra-spaces=eb8638b19196 v-extra-long=3c0b76fd6b07 v-extra-word=e731d412c636 v-extra-rtl=1be271b538f7 v-label-emoji=a60255d9d5ad v-label-wrap-word=aadbed679731 v-label-wrap-live=e3829b255e53 v-tooltip-empty=e427e551d189 v-tooltip-spaces=6ab5efd264d2 v-tooltip-long=07693be8e6ce v-tooltip-rtl=142224fe9b2e v-form-tooltip-icon=ef3163e0a2ad v-form-tooltip-live=f592d5d83b0f v-layout-wrong=248b20802244 v-layout-live=27be2159edee v-item-layout=ce6b12953409 v-item-layout-live=ec6c46cb573c v-labelCol-odd=7d9d57269797 v-labelCol-only=30a1e4fbe3f7 v-wrapperCol-odd=a7dcde755118 v-wrapperCol-only=77cdc101d354 v-align-wrong=969bf9bfac2d v-align-rtl=817476568972 v-colon-label=e27a074e662c v-colon-live=b5e5d2ada0dc t-item-looks=0a346d1ae5a1 v-item-looks=469b6c4d2685 v-item-looks-wrong=34912051d96c v-item-colon=9b8bf92e57cd v-item-align=fc1f194f9553 v-item-wrap=daf59f0a962e v-item-labelCol-odd=a4a8fe2afa90 v-item-wrapperCol-odd=9a945a42fe90 v-mark-snippet=eea75009efb4 v-mark-wrong=f109a55c1006 v-required-live=b1480d063688 v-required-long=485a4d735c26 v-status-wrong=09718baf9bc6 v-status-live=e34f122dc19f v-feedback-size=5c4de97948ae v-feedback-forced=fdd27fcc75b9 v-icons-long=a671f439a2ea v-icons-none=a66521b688e0 v-rules-many=fc82d17b424a v-rules-none=768326cb011f v-form-rules-many=3359ef9172a0 v-form-rules-live=9351cb824a72 v-message-empty=80fbbac9dece v-message-spaces=02477b4caa71 v-message-long=5c49820b9972 v-message-word=846dc09b2ec5 v-message-rtl=a37858331977 v-messages-empty=848a2bd69313 v-messages-odd=336fc2256713 v-variables-odd=e96056d6e91c v-variables-long=6b430e0cc155 v-required-zero=4d49cb56d883 v-required-empty=c56e5e8cbe25 v-type-wrong=d87b606ba93d v-type-huge=a7e2e5b8ae73 v-len-zero=2b4b14b83bdd v-len-negative=6c2f859af8b1 v-len-huge=34ff49071532 v-pattern-empty=c4b7a86331ce v-pattern-long=be6b3c6d029b v-enum-none=62210346de3b v-enum-many=f4ada5695d34 v-whitespace=b2acd95f7d58 v-whitespace-empty=e59717f43037 v-transform=2d08ceed415b v-transform-wrong=902c53725f64 v-validator-many=70fd95c17464 v-validator-empty=cb1836a3094b v-warning-mix=ce9a47c88dbf v-warning-long=262a8e01ab43 v-fields-many=caee1c96f2b7 v-fields-none=020bf8f57b70 v-debounce-zero=1afc804e4991 v-debounce-huge=61d57f21c4c1 v-first-parallel=8cafb70839f9 v-first-live=58ef9aaf8ebb v-depend-self=d19cceb655b4 v-depend-many=e266785a162c v-shift=dcb798e5e6d6 v-initial-missing=9886232a8c91 v-initial-long=a06168674ced v-initial-item=c11755c7c22b v-initial-item-live=ed65a2a9a96a v-hidden-first=b3e03dd715a5 v-hidden-live=a92203b00b72 v-hidden-error=7706ba7c9292 v-scroll-off=770f0bad50f6 v-scroll-far=63068601421d v-disabled-all=e8138c269758 v-disabled-live=393f75ff84cc v-size-line=e0384dc4754a v-size-wrong=b36ffb2fbdbf v-variant-status=c622cd054e61 v-variant-wrong=5485bfa39415 v-model-missing=03d279877685 v-model-live=7f2532d8fb0b v-classes=d88c13d46fc3 v-classes-live=85f44a6c7f68 v-styles=3012c9580e14 v-styles-wrong=6f7c006e2cd5 v-name-dots=fb10cbbc71b9 v-name-double=91a88057d315 v-name-form=4f740169766a v-for=6e06c4356eed v-for-null=dad554c09b5d v-field-status=eba27cb5ab08 v-field-status-off=29dbdc30d843 v-field-attrs=71e1f4aa2100 v-field-attrs-two=6ff10c18f9fd v-field-value=265cb23e6a0a v-field-value-group=eb0be21696dd v-field-errors=44cfe61c7260 v-field-errors-none=de0a273c52ea v-field-flags=c476eb42b0ba v-field-flags-reset=828074a9d451 v-field-look=fca5f1a2174a v-field-look-none=7f98e8cd4027 v-field-feedback=9bd8fa4c08a4 v-field-feedback-off=18f7e896a752 v-trigger-item=507c81655cec v-trigger-item-none=e4e53c5e9984 v-trigger-form=e121ed71b2ca v-trigger-form-live=f67618a22718 v-trigger-rule=71214f372230 v-trigger-rule-out=84d4d292fdb4 m-get-none=304a958f1d89 m-get-path=21e181add173 m-values-filter=1bfe159f7aae m-values-names=15770a0d300f m-set-long=924e3e8b380d m-set-rapid=23ef86888220 m-set-all-empty=eba8457d5bbd m-set-all-more=792e67b5677a m-error-1=6cf0c38f437d m-error-none=5a5650a743e0 m-error-many=2ca5b7b947b8 m-warning-none=1bf7269b98ce m-warning-many=f26e92a099c7 m-errors-names=503a2928dc7b m-errors-all=955d104c11fc m-touched-1=6730e394608e m-touched-none=3e22cb89ec49 m-touched-set=fe65bd44b998 m-touched-keys=b4a5f97b6e2e m-touched-other=888894f73868 m-validating-none=c2d5e0e5ea4e m-validating-mid=1a0d397ccdbb m-fields-long=58fc03441cf2 m-fields-validating=b14b22bd3bb0 m-validate-only=4376bc3b36d6 m-validate-rapid=00ffcb307279 m-reset-one=4f57facdf7ef m-reset-mid=eff927f0a62c m-submit-rapid=ab179ae55653 m-submit-form-less=e0ca1fbf0167 m-scroll-none=d41c2618d523 m-scroll-focus=3b5c1be4cdd6 t-name=b2db83d5930e v-name-form-live=b9e3783bf79f v-variant-line=6eb4b9c44890 v-layout-wrap=1360a917b842 v-item-layout-inline=aea7693bf7bc v-mark-optional-wrap=7583b4227995 f-rows-cut=d3d94da5c9fe f-rows-swap=d3e87eb2c554 f-rows-message=a82af067b54a f-name-list=a74383bd4f56 f-names-of-object=065ea34c704f f-class=2407141f9458 f-reset-null=178747c0d19c f-binding-text=f999c383e53a f-validating-ends=943e8db2e7d9 f-debounce-reset=07cb2507d71d f-native-reset=604fb4820b29 f-submit-reset=ecf1b8e7dca6 f-submit-change=b730db77111f f-set-object=0517eddb7882 f-validate-none=8269c1a26914 f-scroll-editor=34140a473742 f-press-blur=cef93ab2093e f-press-next=3da07154782f f-part-message=0de64296210a f-own-field=31957ea59158 f-beside-phone=16236082b54b f-wrapper-width=8caebf29cae3 f-inline-message=6df8f2f7f986 page-row=486ef8f1e78c page-group=9e05a8608625 -->
