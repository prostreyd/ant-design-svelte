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
| status-1 | typical | `status`, `status` (field), `attrs` (field), `warningOnly` (rule), `len / min / max` (rule) | Look at the example | 4 item(s), nothing cut or overlapping | ok | C4 (H3 F1 S2 R1) |
| status-2 | typical | `status`, `status` (field), `attrs` (field), `warningOnly` (rule), `len / min / max` (rule) | Use the example as it is meant: fill, press, submit | the messages, the values and the look follow | ok | A19 (H2 F1 S1 R1) |
| status-3 | middle | `status` | Change the theme of the site after the example was used | every part takes the colors of the other theme | ok | D1 (H3 F2 S2 R1) |
| status-4 | edge [rtl] | `status`, `status` (field), `attrs` (field), `warningOnly` (rule), `len / min / max` (rule) | The example in `dir="rtl"`, used | the labels are on the other side, the messages under their fields | ok | D1 (H3 F2 S2 R1) |
| status-5 | edge [forced-colors, keyboard-only, tab-back] | `status` | Tab through the whole form in forced colors, then back | each stop has an outline, the way back ends where it began | ok | B7 (H2 F3 S1 R1) |
| status-6 | edge [zoom-200, large-font] | `status` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut or overlapping | ok | D1 (H3 F2 S2 R1) |
| status-7 | edge [no-spaces, double-click, rapid] | `status` | A word of 80 letters in every text field, then the buttons pressed twice | no text leaves its frame, no error is thrown | ok | D4 (H3 F3 S2 R1) |
| f-status-all | edge [live-change, rapid, many-items] | `status` (field) | The ten fields in items whose error goes and comes, no status given by hand | each is red with its item and plain without it, nothing moves | ok | A19 (H2 F1 S1 R1) |
| f-status-off | edge [empty, live-change] | `status` (field) | Two fields in one item with an error, one of them with `status=""`, which is then taken away | only the other is red, then both | ok | C7 (H3 F2 S1 R1) |
| f-status-popup | edge [change-while-open, live-change] | `validateStatus` (item) | An item gets an error while its Popover with a field is open, then its Modal and its Drawer with fields are opened | the field of the item is red, those in the layers are not | ok | A22 (H2 F2 S1 R1) |
| f-status-parts | edge [many-items] | `validateStatus` (item) | Pagination with its select and its field, and an edited text, in items with an error | the fields these components draw for themselves stay plain | ok | A22 (H2 F2 S1 R1) |

<!-- three-views runs: basic-1=a70890466648 basic-2=b65eb009e0bd basic-3=6fd0b0286d95 basic-4=0d455d98f860 basic-5=d5aee4ae3497 basic-6=782bca4c6c2e basic-7=148f4fe92a2b binding-1=26c2ca208de4 binding-2=e0d0942fd34e binding-3=dff38bc43bce binding-4=024879f07629 binding-5=cc538593e94a binding-6=e31c902d0bac binding-7=70d648490de0 layout-1=2a6f6a30d930 layout-2=76cbf93935bb layout-3=25aac7eb5091 layout-4=026e51196cd3 layout-5=6fb2a0cc790c layout-6=74ca220ec3bc layout-7=1708d4d737bd label-col-1=a8f3ff796aa2 label-col-2=847740b591d3 label-col-3=4a264623f563 label-col-4=0111c02e2d3c label-col-5=690a3b829092 label-col-6=1d556fd5f61c label-col-7=ebfa3698d357 required-mark-1=a3024d849130 required-mark-2=322cf0c17b29 required-mark-3=da7547af2d9f required-mark-4=47b840ad0e44 required-mark-5=539dcb335467 required-mark-6=fdc5a5f1a1b9 required-mark-7=18922e15da4b rules-1=5182fda04193 rules-2=5be4ee54bd5d rules-3=b9f905549a9d rules-4=0e4446a8eee2 rules-5=48454cfa2e2d rules-6=9478e68e94e2 rules-7=6699d31f3ba8 validate-trigger-1=38767054532b validate-trigger-2=ef01b4bdc04a validate-trigger-3=aae893ca2d58 validate-trigger-4=6cb4398fff01 validate-trigger-5=7aa95f6e7aed validate-trigger-6=528aa1acfd4c validate-trigger-7=5235738012ec validate-first-1=38b73f66d3cc validate-first-2=61e02254d24e validate-first-3=aced6a6382c8 validate-first-4=906efe3d0afe validate-first-5=a674d9c24268 validate-first-6=bf8931c1a92d validate-first-7=ab894f71f575 feedback-1=3dc8d2efeb17 feedback-2=1085f6540a1d feedback-3=1395e6d98385 feedback-4=cd195be83aae feedback-5=64a52f1f2e9b feedback-6=acb615c79126 feedback-7=3045477e8cb9 help-extra-1=1c99416a0298 help-extra-2=b8b6d187ae21 help-extra-3=4982728add4d help-extra-4=76722a1ecd78 help-extra-5=4a6d58a8fc44 help-extra-6=4999b897a467 help-extra-7=30879a0cd367 initial-hidden-1=fa583ea5800a initial-hidden-2=8141950d314f initial-hidden-3=23f669e1b5e9 initial-hidden-4=457c82754811 initial-hidden-5=a39511ada31c initial-hidden-6=d08958e9b181 initial-hidden-7=8d92be09e142 dependencies-1=cb49845a2123 dependencies-2=c481ccbdf6d4 dependencies-3=8a7c58e09595 dependencies-4=72cd2048c447 dependencies-5=b833ad60ec22 dependencies-6=f1cd1372266a dependencies-7=0e7a24d4f097 instance-1=6fc33c73f7ee instance-2=d7bb6c069adb instance-3=07f097d8b670 instance-4=8f519c93de57 instance-5=6d97154c9b39 instance-6=18d8256534ce instance-7=9c033824534e submit-1=e891c5e93cd7 submit-2=bf670cf1d2c1 submit-3=e304b7f699b6 submit-4=3a19dc7e6691 submit-5=bae453ba9c86 submit-6=dbc70448137e submit-7=c177f0fe9955 size-variant-1=cc685cb8d33c size-variant-2=3354fa913b19 size-variant-3=3e41f0877946 size-variant-4=a885f7dac1b0 size-variant-5=80d99544d065 size-variant-6=b3d2b92b847e size-variant-7=1f08215e3c8d semantic-1=426e0071223f semantic-2=b171cf4c6d8b semantic-3=fcb0ec1bea2c semantic-4=9b3edeac50a0 semantic-5=567244cad2d5 semantic-6=f56c7acbbfc0 semantic-7=ccbe163447a0 messages-1=a5e034951235 messages-2=6071ac80468c messages-3=909f9f84f5b4 messages-4=912271723bec messages-5=832e95273649 messages-6=6029a2d711e9 messages-7=a9730e1899ef dynamic-1=b169ebbd655e dynamic-2=9ee5da9e3451 dynamic-3=1a012816abe0 dynamic-4=8d0234603c81 dynamic-5=92abe8279fa3 dynamic-6=1e60668dc23b dynamic-7=cd600317868e typed-1=a6f682d44953 typed-2=ba24b7edca10 typed-3=1c248b5e98d1 typed-4=302b82b23398 typed-5=3a2995832c79 typed-6=89331508d4e6 typed-7=7270ccb4b052 model-1=c6f57141cf0e model-2=7d8ba116552c model-3=fe8782f85f7b model-4=9d5f9a1a897c model-5=60c7fb8032c2 model-6=11e91a823dae model-7=efd283855df7 v-label-empty=ffff33c1c9b5 v-label-spaces=9bb5b1c04253 v-label-long=aa87ff0f047c v-label-word=ac805b026c5a v-label-rtl=8d3acdcd9d72 v-help-empty=8d018615328b v-help-spaces=a8d68b721642 v-help-long=0447a3badaaa v-help-word=466c391ef352 v-help-rtl=bae865f0d630 v-extra-empty=335a442961df v-extra-spaces=06dc96b4d372 v-extra-long=e6dd1592a4ac v-extra-word=188557fa3fb4 v-extra-rtl=87e4ce9f3fac v-label-emoji=e2991619cf18 v-label-wrap-word=a5aff048309e v-label-wrap-live=d0cdd11ac6be v-tooltip-empty=8b71e3289469 v-tooltip-spaces=920cd50c1a30 v-tooltip-long=4b262a3f1ff4 v-tooltip-rtl=4c92106804f0 v-form-tooltip-icon=e3853dcb8b65 v-form-tooltip-live=c6eb3b474072 v-layout-wrong=2537b4439f87 v-layout-live=c2b86c30fabf v-item-layout=48909475bcc3 v-item-layout-live=d00d2dfa20cc v-labelCol-odd=d19a60f6e76f v-labelCol-only=c9cca164d75b v-wrapperCol-odd=2b6473c5db75 v-wrapperCol-only=62ee1dd592c3 v-align-wrong=949675bc0e93 v-align-rtl=3c953067288c v-colon-label=fee75f38d1a4 v-colon-live=4e7014e93921 t-item-looks=85a0cd701134 v-item-looks=64caf38ad679 v-item-looks-wrong=e9bbc9829694 v-item-colon=8066ae567a24 v-item-align=2f6c17308b23 v-item-wrap=7ba631ca6f2e v-item-labelCol-odd=3f62e30af47d v-item-wrapperCol-odd=d8d37db3c64c v-mark-snippet=2449c4e9ea72 v-mark-wrong=a263362bb69e v-required-live=9a565e5fc96e v-required-long=9977f7982b4e v-status-wrong=1f973908efc2 v-status-live=f7141e5d669a v-feedback-size=fb12aa1e6227 v-feedback-forced=c79e57e70f78 v-icons-long=661bf692e9e1 v-icons-none=9008fb1d15f0 v-rules-many=6f81561f3771 v-rules-none=e02edcfd83b4 v-form-rules-many=2fd4dad8a3f4 v-form-rules-live=cb019619e3b1 v-message-empty=32cb88b5f2e1 v-message-spaces=06ed1ef82f25 v-message-long=dfa0fce7aa92 v-message-word=d1cf47b29e69 v-message-rtl=94e3957eff8d v-messages-empty=2dd6f2f693cd v-messages-odd=680e7ddb5e98 v-variables-odd=8ea0fa3cfcd9 v-variables-long=6ed85f7a9ef2 v-required-zero=f9f310a9dd4d v-required-empty=0994d47cd853 v-type-wrong=31b3304970a0 v-type-huge=dcd342b2aff5 v-len-zero=7bbf1276d611 v-len-negative=9a76c53ad7d5 v-len-huge=2eeb7c837e01 v-pattern-empty=8c5520b25250 v-pattern-long=0cfb8146beb6 v-enum-none=62edd2baa600 v-enum-many=2597d66ce3d0 v-whitespace=c8ad01139e78 v-whitespace-empty=eb530eb213e4 v-transform=77e50f0d6918 v-transform-wrong=299763d87c4e v-validator-many=ead012d205ff v-validator-empty=2ad284e07f12 v-warning-mix=b24d2a9204ec v-warning-long=c3f8de08c778 v-fields-many=43bac8bfa6f0 v-fields-none=6f5fd8561f11 v-debounce-zero=b84a4cd377b4 v-debounce-huge=5708ceba7b12 v-first-parallel=5cd08d489bc4 v-first-live=d06d19c0eefe v-depend-self=2846f3fa2e0b v-depend-many=97af4897f8c5 v-shift=857a3934a73a v-initial-missing=68c01d5516c1 v-initial-long=37829f5b8622 v-initial-item=aa1464564845 v-initial-item-live=84763abd4119 v-hidden-first=5ccc104a5f05 v-hidden-live=87e137d4b7d8 v-hidden-error=147701123bae v-scroll-off=cc387df6727b v-scroll-far=29ed169a35ad v-disabled-all=a57fa38893dd v-disabled-live=ebfe8df8f8e9 v-size-line=3d79f68b118e v-size-wrong=72e7ab4580c8 v-variant-status=63f777cba6e9 v-variant-wrong=41850f9f72c8 v-model-missing=0b3815f5c134 v-model-live=0d3fabb11705 v-classes=5f8ad42d73f3 v-classes-live=e133732e6fe5 v-styles=779a5d1a224f v-styles-wrong=c4d54398ff9a v-name-dots=5f763de79942 v-name-double=dfa14314980c v-name-form=3d47eb176366 v-for=3906e73dd645 v-for-null=8cdce8dbf4c2 v-field-status=ba2bc5110fc5 v-field-status-off=5a2b7087c265 v-field-attrs=382171296711 v-field-attrs-two=98151ddbc247 v-field-value=0c879fc2784c v-field-value-group=0c204e2a71d1 v-field-errors=02e097263bdf v-field-errors-none=b13b020a858e v-field-flags=f057d24880af v-field-flags-reset=3c80448c704b v-field-look=5e3e64829283 v-field-look-none=f4fd1d713f74 v-field-feedback=1d733d7125d0 v-field-feedback-off=9c8632ae3b4d v-trigger-item=c4bd9cf33859 v-trigger-item-none=62806dbd3d6f v-trigger-form=7d1ca7f3bce3 v-trigger-form-live=c2822e48cc96 v-trigger-rule=30d1cd97bb5a v-trigger-rule-out=9279a7fa96ff m-get-none=8674c54cb5e8 m-get-path=4589f5a8e0a3 m-values-filter=420a7b1d48db m-values-names=b6d53e7652f8 m-set-long=ef20baa7c345 m-set-rapid=b0292411acab m-set-all-empty=deb6552ea70c m-set-all-more=428cab7c02a3 m-error-1=0c8b347af8d1 m-error-none=5c533b46a8b0 m-error-many=ee7d130836f9 m-warning-none=562ab425aca4 m-warning-many=c85ff6559f00 m-errors-names=16f9ecef6855 m-errors-all=339aa565f1aa m-touched-1=d0c1eb3291f4 m-touched-none=90f157f93db6 m-touched-set=02789ac56b60 m-touched-keys=c0e51d97c53c m-touched-other=ea1ef803fe76 m-validating-none=8954b8053e8f m-validating-mid=ca8d101d9d0b m-fields-long=abc7ad31e9b0 m-fields-validating=bd6e2ad624ed m-validate-only=0eeaddeb1762 m-validate-rapid=765973b12dcf m-reset-one=0ba0af54417f m-reset-mid=3dd00403f9db m-submit-rapid=59784926ce4e m-submit-form-less=22db78171027 m-scroll-none=e3e75a1908df m-scroll-focus=43cd36be28f2 t-name=1f229ecf492a v-name-form-live=c095271330d1 v-variant-line=564041e8971b v-layout-wrap=75984bdb2d41 v-item-layout-inline=049e66b01c75 v-mark-optional-wrap=82c9927aea83 f-rows-cut=108dd2bd8524 f-rows-swap=6a6e9e5b4251 f-rows-message=721ab21f4a85 f-name-list=da67d13b31f7 f-names-of-object=9f6cdba2e59b f-class=a2883150d2aa f-reset-null=e328399cb130 f-binding-text=044d38bebf36 f-validating-ends=566161d1713c f-debounce-reset=2f6ca2678e42 f-native-reset=931a4c64f270 f-submit-reset=4b91ded9b74a f-submit-change=ac18cf1d5831 f-set-object=4a9769519067 f-validate-none=9e5dccea408f f-scroll-editor=c8404cda6a54 f-press-blur=0cdbd976fa02 f-press-next=e91c3adbadd8 f-part-message=02637eceec94 f-own-field=65632b82562d f-beside-phone=337ab0fbbf06 f-wrapper-width=b7eb1f3664a3 f-inline-message=aaa1802be790 page-row=25547112ae53 page-group=ec9224dec6a6 status-1=2fee18e0ecbc status-2=703d80711df0 status-3=5032739e267e status-4=31c1e6d146c7 status-5=bdca63ce7193 status-6=06dab9eb1c61 status-7=de512e3109af f-status-all=98ec5c0175a5 f-status-off=998f1ee80309 f-status-popup=8491405a05bd f-status-parts=3265b54e9ccb -->
