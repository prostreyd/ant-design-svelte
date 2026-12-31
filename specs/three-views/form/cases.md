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

<!-- three-views runs: basic-1=719fd1c23079 basic-2=ff353d5e0c6e basic-3=5d7b91f3f4fa basic-4=8f5becc8d8ff basic-5=6597d82b01e9 basic-6=f1e427d5aa05 basic-7=6da22c83499e binding-1=b9f03f9cdfbe binding-2=e458d5d72b76 binding-3=80d334f72174 binding-4=ecfd83b905ee binding-5=3302b9bb5e4b binding-6=b0121c27162c binding-7=b86d2472af58 layout-1=ece2ddf38b5d layout-2=a6b5b7f5fe5e layout-3=f132df34e3af layout-4=954da9c671be layout-5=7132f017e9d6 layout-6=3a1e8d9a551d layout-7=6f0def673583 label-col-1=5af4ce21f7ee label-col-2=770323a0387e label-col-3=1be76b433e0e label-col-4=ad1ac56a12f6 label-col-5=9734a2701a1b label-col-6=8d220d5b057e label-col-7=81880682e6a2 required-mark-1=246b4714e708 required-mark-2=c4e4223acf89 required-mark-3=23104bdd6835 required-mark-4=93f0a67e448c required-mark-5=24d1922d6149 required-mark-6=a99f499fd726 required-mark-7=0204289917a0 rules-1=cb2e7d7a0384 rules-2=d891654a9bbe rules-3=8bb481cc5363 rules-4=128d40b01c42 rules-5=ee933d585edb rules-6=6d0a3ce21078 rules-7=544c2672871c validate-trigger-1=aba8136086e6 validate-trigger-2=2bbc628a7701 validate-trigger-3=e3375a0fe9a6 validate-trigger-4=bc86a434dc02 validate-trigger-5=d4881e2d42cf validate-trigger-6=0b3be0394f6a validate-trigger-7=4dd2dd4b8f96 validate-first-1=47d5e2865472 validate-first-2=14a3c21cdfc5 validate-first-3=f07b908b52b9 validate-first-4=64765e5ebb7b validate-first-5=bc4312018009 validate-first-6=4308c43c8fdb validate-first-7=2cda9c5dddf4 feedback-1=c4871561a976 feedback-2=efdfd6df3bd8 feedback-3=d43d6a7f60f3 feedback-4=cf00fd99e08e feedback-5=fd8ba184b2bb feedback-6=ccaf0c6e6bd1 feedback-7=5d0aa0d84b42 help-extra-1=86fe4ed1c7b0 help-extra-2=f1e25ddcd7b5 help-extra-3=d59471e89982 help-extra-4=e7cdfd3ed334 help-extra-5=7e0de59603e4 help-extra-6=e413136ed29f help-extra-7=6d80416b9f8a initial-hidden-1=b3efb3995d33 initial-hidden-2=08b698a97299 initial-hidden-3=6e13b7a6ef7d initial-hidden-4=bb15a121a802 initial-hidden-5=f9a673df3f50 initial-hidden-6=95e34c97da50 initial-hidden-7=8738a9843397 dependencies-1=634e71b9617f dependencies-2=a07b6ee0802b dependencies-3=e776eb0a61de dependencies-4=a5be75641081 dependencies-5=6e59faf9f1d1 dependencies-6=400da1e7058e dependencies-7=73ce1ae5c0d0 instance-1=c1ec0e106664 instance-2=e89bd8acd359 instance-3=0faf60b34d9c instance-4=fb8f63bb536f instance-5=08ac00e2916a instance-6=2f755e2c9d8c instance-7=c7659c989bc2 submit-1=22b1255951fa submit-2=08c53813790d submit-3=c1fedfdca886 submit-4=ef2b167d8a92 submit-5=b8942229bfa7 submit-6=314ffad73c21 submit-7=829a41295fd0 size-variant-1=0d45df396da2 size-variant-2=5edae836c9ec size-variant-3=a0193d72c231 size-variant-4=85e979a4fa5e size-variant-5=13ede2329510 size-variant-6=cc90cbe82de0 size-variant-7=ee1ced6980a7 semantic-1=45ad1cf2e906 semantic-2=19b95fd88bdc semantic-3=5471c6c9db6a semantic-4=2135953df358 semantic-5=73b0971b5618 semantic-6=f8cd64d0ad66 semantic-7=5f2f1a9bf6d6 messages-1=06ab9bc5c735 messages-2=e0f2a2581098 messages-3=d5a1aacba4de messages-4=8c4f2ff61a93 messages-5=a01d6dbb908a messages-6=f681149c34f6 messages-7=5969ef436c31 dynamic-1=52cd5e2fc2bf dynamic-2=bea8375ffcf1 dynamic-3=00435c8d92fb dynamic-4=c761dbcb6342 dynamic-5=3eaa20e152fc dynamic-6=94d3ed6d0c4c dynamic-7=44499656f302 typed-1=9ea698534a1e typed-2=03ff6f0c2b2b typed-3=d692bc628164 typed-4=9fc089e82804 typed-5=6cd300ab1396 typed-6=b0a1acc7831f typed-7=52768d27942b model-1=207b08c21b26 model-2=390322d8ed31 model-3=fac58507baa1 model-4=067ca078e3c7 model-5=05c2397af06d model-6=be734c597049 model-7=5d64344fc3c3 v-label-empty=ffeda2d8336b v-label-spaces=73b706d61152 v-label-long=d53975111b56 v-label-word=383320966c87 v-label-rtl=57bc2d402fc9 v-help-empty=ab82a4d7cbf0 v-help-spaces=bb3e05b9e492 v-help-long=27bb114da629 v-help-word=02fb7cd8e256 v-help-rtl=c4fec8e98670 v-extra-empty=24831b521ea4 v-extra-spaces=ffdd1a9ca8be v-extra-long=432c91303855 v-extra-word=c970d3b7024e v-extra-rtl=7dcdcf1aea54 v-label-emoji=586c20d60a85 v-label-wrap-word=d284bacae652 v-label-wrap-live=3e4b7dde0a08 v-tooltip-empty=33069e985d1c v-tooltip-spaces=cf7b399000d5 v-tooltip-long=cba94e91f626 v-tooltip-rtl=32e8be676231 v-form-tooltip-icon=cc093456b918 v-form-tooltip-live=81483d4a7d94 v-layout-wrong=c1ede12b4741 v-layout-live=2930b882a96d v-item-layout=528c3fdbb589 v-item-layout-live=d6c6f687901a v-labelCol-odd=b35625fd5f95 v-labelCol-only=348060477a82 v-wrapperCol-odd=2da91723dec1 v-wrapperCol-only=228fb982f50b v-align-wrong=5f4638199dd0 v-align-rtl=d1892f48b31f v-colon-label=a49bf7c93ec8 v-colon-live=0977e35b4780 t-item-looks=68e1decece87 v-item-looks=bd8881a6e178 v-item-looks-wrong=a1b7e6d94465 v-item-colon=8b699f8dccc9 v-item-align=071b5ce70b2f v-item-wrap=ddfb89834513 v-item-labelCol-odd=0001842166e3 v-item-wrapperCol-odd=748da62c8d62 v-mark-snippet=bd3bf8e14b4f v-mark-wrong=e226cbcfc22d v-required-live=c67b9c855256 v-required-long=d76bf728c3c2 v-status-wrong=0bc67ede8376 v-status-live=196631196215 v-feedback-size=40844be9b781 v-feedback-forced=24659c7186f6 v-icons-long=e0c4885cabf3 v-icons-none=41ef35fdb349 v-rules-many=de8fd5c2da91 v-rules-none=480abed8aa9c v-form-rules-many=4bcbeb01b132 v-form-rules-live=15e599463a9d v-message-empty=16b3491e82f4 v-message-spaces=d41868b2b491 v-message-long=3a157edbb8b9 v-message-word=54e1f893ab88 v-message-rtl=2be269868dd2 v-messages-empty=1afa31bf9b2e v-messages-odd=0538e1bca92d v-variables-odd=59f9fd007ae0 v-variables-long=cf4b751413a1 v-required-zero=6715134f7006 v-required-empty=c1eaa136debe v-type-wrong=a974d1471e14 v-type-huge=95c17e077c28 v-len-zero=0c1ff3cdef72 v-len-negative=1207316d560c v-len-huge=06cd09a9ad85 v-pattern-empty=d0126bbef381 v-pattern-long=8a054464704d v-enum-none=30ed8967fc34 v-enum-many=8c2bcd0e103e v-whitespace=69e065aa26ef v-whitespace-empty=80cd8630cb01 v-transform=f20c994d6da5 v-transform-wrong=8570a68967bb v-validator-many=b4a315318f0b v-validator-empty=6169fe07ceff v-warning-mix=4390cf983cb9 v-warning-long=2ac7570671fc v-fields-many=52f030d8a562 v-fields-none=c4efe02246e8 v-debounce-zero=ab2768ef1ed0 v-debounce-huge=44d60cb89489 v-first-parallel=1706e073d543 v-first-live=d51dd2d6e27f v-depend-self=72326b5035e2 v-depend-many=63d1093aec20 v-shift=df3f32fd6ac1 v-initial-missing=1c16716b86c7 v-initial-long=6c0c5c67880d v-initial-item=f9df29e6721e v-initial-item-live=2d44b224dd6b v-hidden-first=4557a33eb8e4 v-hidden-live=a99040dabd51 v-hidden-error=7b441ff8476f v-scroll-off=c4b7e3d3c540 v-scroll-far=92bfe6141041 v-disabled-all=fd577efd3d9e v-disabled-live=fce569cd0494 v-size-line=32a6cd39488b v-size-wrong=7bea0e73dde4 v-variant-status=b410d31f7fc7 v-variant-wrong=3544b4c98201 v-model-missing=3aef3232dc59 v-model-live=49dfcc2c9b42 v-classes=20ff6d3778a6 v-classes-live=cbf3bab97972 v-styles=08d9f8c1c701 v-styles-wrong=4915e87731f1 v-name-dots=441e0b5fbad2 v-name-double=0b4bb232774b v-name-form=60e43a7a1cbf v-for=b56fd988c1c1 v-for-null=138f52698160 v-field-status=d084d962245b v-field-status-off=cfcba8846163 v-field-attrs=a61a7596b8bd v-field-attrs-two=e1261caa6c88 v-field-value=91c27638897c v-field-value-group=45addc63a66a v-field-errors=56158dc44690 v-field-errors-none=08a0467d97b5 v-field-flags=70bf15f180f6 v-field-flags-reset=11784ddae3bd v-field-look=cdc794d075a3 v-field-look-none=749a868d8a56 v-field-feedback=a43fba439111 v-field-feedback-off=7188c486ef36 v-trigger-item=422c9a29de87 v-trigger-item-none=b3e6a59e34d4 v-trigger-form=9bb6a15b0c9f v-trigger-form-live=48658fb1820e v-trigger-rule=eb1ddc42523e v-trigger-rule-out=5033701c277c m-get-none=787fc80892a5 m-get-path=490f3bb1397e m-values-filter=d0a05329cd58 m-values-names=0e415f93440c m-set-long=7131df8b5633 m-set-rapid=b5ec97bb8d04 m-set-all-empty=a622129f0671 m-set-all-more=64fa12dd2062 m-error-1=6e0831fb4860 m-error-none=40855cb6a4b1 m-error-many=94b9402cb33a m-warning-none=fe2ed677b666 m-warning-many=f00a29f52ec2 m-errors-names=9e55efda89f9 m-errors-all=f5cd136ea96b m-touched-1=d331ff215d95 m-touched-none=0ea462740f29 m-touched-set=35fbdaa8cd5f m-touched-keys=8c0f2517d42e m-touched-other=53314f0e2f13 m-validating-none=74768e994b65 m-validating-mid=4456894958fa m-fields-long=3a501dc08840 m-fields-validating=87cb04b4cb79 m-validate-only=10a09e4a96d3 m-validate-rapid=d380b3ea2d5c m-reset-one=501ac65a200f m-reset-mid=9f92d33e8bd1 m-submit-rapid=9815e8665a02 m-submit-form-less=7920923ae537 m-scroll-none=4b7a47393e7b m-scroll-focus=4ce7c36d5d13 t-name=99b82a9b8bfe v-name-form-live=751bf44afcec v-variant-line=5624ab02a1a8 v-layout-wrap=7d30d508f1ad v-item-layout-inline=1697a3bf63ff v-mark-optional-wrap=c896bc69907d f-rows-cut=6c3e9202bb20 f-rows-swap=8125afd4141a f-rows-message=b13e2ffa7563 f-name-list=7a4ea4a1dcc9 f-names-of-object=a847e070de02 f-class=f5276b949284 f-reset-null=7780e9ba1fc9 f-binding-text=76689008609b f-validating-ends=0c6612a8e7b7 f-debounce-reset=4a6dc938d212 f-submit-reset=b0a23bc5ad59 f-submit-change=57543ce40f4c f-set-object=4fc27c65c0ca f-validate-none=6007a79e61bb f-scroll-editor=7175ed4c087f f-press-blur=a01e21fd7ccd f-press-next=98007ba580ef f-part-message=0f3d1da7eba2 f-own-field=0248baa2813d f-beside-phone=97272d142f43 f-wrapper-width=69edb2470e26 f-inline-message=320c5caaad64 page-row=d0fa28d43630 page-group=76cbcbda8829 -->
