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

| Id | Level | Covers | Case | Expected | Result |
| --- | --- | --- | --- | --- | --- |
| basic-1 | typical | `basic`, `labelCol` (api), `wrapperCol` (api), `initialValues` (api), `name` (item), `label` (item), `rules` (item), `value` (field), `status` (field), `attrs` (field), `required` (rule), `message` (rule) | Look at the example | 4 item(s), nothing cut or overlapping | ok |
| basic-2 | typical | `basic`, `labelCol` (api), `wrapperCol` (api), `initialValues` (api), `name` (item), `label` (item), `rules` (item), `value` (field), `status` (field), `attrs` (field), `required` (rule), `message` (rule) | Use the example as it is meant: fill, press, submit | the messages, the values and the look follow | ok |
| basic-3 | middle | `basic` | Change the theme of the site after the example was used | every part takes the colors of the other theme | ok |
| basic-4 | edge [rtl] | `basic`, `labelCol` (api), `wrapperCol` (api), `initialValues` (api), `name` (item), `label` (item), `rules` (item), `value` (field), `status` (field), `attrs` (field), `required` (rule), `message` (rule) | The example in `dir="rtl"`, used | the labels are on the other side, the messages under their fields | ok |
| basic-5 | edge [forced-colors, keyboard-only, tab-back] | `basic` | Tab through the whole form in forced colors, then back | each stop has an outline, the way back ends where it began | ok |
| basic-6 | edge [zoom-200, large-font] | `basic` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut or overlapping | ok |
| basic-7 | edge [no-spaces, double-click, rapid] | `basic` | A word of 80 letters in every text field, then the buttons pressed twice | no text leaves its frame, no error is thrown | ok |
| binding-1 | typical | `binding`, `value` (field), `attrs` (field), `enum` (rule), `type` (rule) | Look at the example | 7 item(s), nothing cut or overlapping | ok |
| binding-2 | typical | `binding`, `value` (field), `attrs` (field), `enum` (rule), `type` (rule) | Use the example as it is meant: fill, press, submit | the messages, the values and the look follow | ok |
| binding-3 | middle | `binding` | Change the theme of the site after the example was used | every part takes the colors of the other theme | ok |
| binding-4 | edge [rtl] | `binding`, `value` (field), `attrs` (field), `enum` (rule), `type` (rule) | The example in `dir="rtl"`, used | the labels are on the other side, the messages under their fields | ok |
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
| label-col-1 | typical | `label-col`, `labelAlign` (api), `labelWrap` (api), `colon` (api), `labelCol` (api), `wrapperCol` (api), `colon / labelAlign / labelWrap / labelCol / wrapperCol` (item) | Look at the example | 2 item(s), nothing cut or overlapping | ok |
| label-col-2 | typical | `label-col`, `labelAlign` (api), `labelWrap` (api), `colon` (api), `labelCol` (api), `wrapperCol` (api), `colon / labelAlign / labelWrap / labelCol / wrapperCol` (item) | Use the example as it is meant: fill, press, submit | the messages, the values and the look follow | ok |
| label-col-3 | middle | `label-col` | Change the theme of the site after the example was used | every part takes the colors of the other theme | ok |
| label-col-4 | edge [rtl] | `label-col`, `labelAlign` (api), `labelWrap` (api), `colon` (api), `labelCol` (api), `wrapperCol` (api), `colon / labelAlign / labelWrap / labelCol / wrapperCol` (item) | The example in `dir="rtl"`, used | the labels are on the other side, the messages under their fields | ok |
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
| v-labelCol-odd | edge [zero, negative] | `labelCol` (api) | A span of 0, of 24 and of -3 | the control can be used | ok |
| v-labelCol-only | edge [long-item] | `labelCol` (api) | Only `labelCol`, no `wrapperCol`, a long label | the other column takes the rest | ok |
| v-wrapperCol-odd | edge [zero, negative] | `wrapperCol` (api) | A span of 0, of 24 and of -3 | the control can be used | ok |
| v-wrapperCol-only | edge [long-item] | `wrapperCol` (api) | Only `wrapperCol`, no `labelCol`, a long label | the other column takes the rest | ok |
| v-align-wrong | edge [wrong-value] | `labelAlign` (api) | An unknown alignment | the label is drawn as `end` | ok |
| v-align-rtl | edge [rtl] | `labelAlign` (api) | `start` in `dir="rtl"` | the label stands at the right edge | ok |
| v-colon-label | edge [long-item] | `colon` (api) | A label that ends with its own colon, `null` as a label, a tooltip | one colon of the form after each | ok |
| v-colon-live | edge [live-change] | `colon` (api) | Switched off | the label does not move | ok |
| v-item-looks | edge [long-item, live-change] | `colon / labelAlign / labelWrap / labelCol / wrapperCol` (item) | An item with its own columns, alignment, wrap and no colon among others | only that item differs | ok |
| v-item-looks-wrong | edge [wrong-value] | `colon / labelAlign / labelWrap / labelCol / wrapperCol` (item) | Spans over 24 in one item | the control goes under the label | ok |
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
| m-error-1 | typical | `getFieldError(name) / getFieldWarning(name)` (method) | After a failed check | one error | ok |
| m-error-none | edge [wrong-value] | `getFieldError(name) / getFieldWarning(name)` (method) | A name that is not there | an empty list | ok |
| m-error-many | edge [many-items] | `getFieldError(name) / getFieldWarning(name)` (method) | Five rules that fail | five texts | ok |
| m-errors-names | edge [no-items] | `getFieldsError(names?)` (method) | An empty list of names | an empty list | ok |
| m-errors-all | edge [many-items] | `getFieldsError(names?)` (method) | Every field | a row for each | ok |
| m-touched-1 | typical | `isFieldTouched(name) / isFieldsTouched(names?, allTouched?) / isFieldValidating(name)` (method) | One of two fields typed in | any: yes, all: no | ok |
| m-touched-none | edge [no-items] | `isFieldTouched(name) / isFieldsTouched(names?, allTouched?) / isFieldValidating(name)` (method) | An empty list, all of them | no | ok |
| m-touched-set | edge [wrong-value] | `isFieldTouched(name) / isFieldsTouched(names?, allTouched?) / isFieldValidating(name)` (method) | Set from code | not touched | ok |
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
| page-row | edge [long-text] | `layout`, `layout` (api) | An inline form in a flex row beside a text, a form in a column of 200 px | each keeps to its place | ok |
| page-group | edge [disabled-mix, long-item] | `binding`, `value` (field) | A group of controls and a long text as the content of an item | the content stays in its column | ok |

<!-- three-views runs: basic-1=672b4b2b40a5 basic-2=45a79bf378fb basic-3=28e4ce0b5d6c basic-4=f3af40215558 basic-5=74814b7b15dc basic-6=bb9f05acfb6d basic-7=1008d5c33a6d binding-1=7bd1c198928e binding-2=1077a5fcac0a binding-3=d351d90cbdff binding-4=783b7e1ac299 binding-5=bdc8c28acb90 binding-6=7e3ec5208ee9 binding-7=ac0d285054e4 layout-1=1616edff5f73 layout-2=50aa0fdcc7b7 layout-3=95f129400d25 layout-4=13cf7ea17899 layout-5=38fd36a352a3 layout-6=2f95241a673c layout-7=2815e76024a3 label-col-1=df5078caba81 label-col-2=c8ea1373ee63 label-col-3=09b1ecec531b label-col-4=5f275ebf0f63 label-col-5=a3d95eb200b9 label-col-6=31e797afb9fe label-col-7=2a969e37a0fd required-mark-1=5a17a873b1a1 required-mark-2=e6ef578ed520 required-mark-3=3972c4603a33 required-mark-4=a1926f517e46 required-mark-5=91a6ce0eb37f required-mark-6=3c6a45ef78d1 required-mark-7=c8aed4247a51 rules-1=4b2bc10e8164 rules-2=cd8074765f70 rules-3=4544a000b873 rules-4=b1bf6f60c482 rules-5=60ace3a8f803 rules-6=5315ef45f60e rules-7=56ca580a2882 validate-trigger-1=e7d9f260384b validate-trigger-2=9091cf932da8 validate-trigger-3=0ee5654cfef0 validate-trigger-4=046b27d79267 validate-trigger-5=d683d3662bf2 validate-trigger-6=bc78ee4371c9 validate-trigger-7=1856478efd30 validate-first-1=94141139d676 validate-first-2=20628d5a5b2c validate-first-3=fb7ee1ae5df4 validate-first-4=66ab4401efe9 validate-first-5=cdc390611530 validate-first-6=a014e1866d87 validate-first-7=085f3bfde910 feedback-1=751317400516 feedback-2=a636f9493ea6 feedback-3=53e8bbef374f feedback-4=24a913673c63 feedback-5=66d21a338973 feedback-6=f92e2b86fdc9 feedback-7=dca9e4939aba help-extra-1=341d4595a39b help-extra-2=ff11cc532fff help-extra-3=dd143b3f89f0 help-extra-4=68664700c618 help-extra-5=0c23ad7f2608 help-extra-6=eb6332e2ea2c help-extra-7=ceba6889ec1e initial-hidden-1=f30333c29d23 initial-hidden-2=ebeb6cef5141 initial-hidden-3=5622b660f8aa initial-hidden-4=701de399e5d9 initial-hidden-5=821b538d0f3b initial-hidden-6=b31b89b4c5bf initial-hidden-7=603256e61ac9 dependencies-1=4b44bb4ad82d dependencies-2=7e7ace574522 dependencies-3=c59d91a8c4e5 dependencies-4=3dea8ef30c98 dependencies-5=bd4851782834 dependencies-6=d31d1fcaca99 dependencies-7=424b4c1b9cb8 instance-1=c36193f0e711 instance-2=d2f588b0c7de instance-3=9b76ad3f94ad instance-4=d6734de5e066 instance-5=104ed0009141 instance-6=0480437112a0 instance-7=3a3d880238ec submit-1=47e4e63326c6 submit-2=b02e677c5378 submit-3=e8cdaade0075 submit-4=732b29e0c4a1 submit-5=5e93a2328631 submit-6=94724dca7bdc submit-7=d145dc719fdd size-variant-1=eb16dabf1125 size-variant-2=ef3c1091c11e size-variant-3=93b0b87ff541 size-variant-4=f689066e1fe8 size-variant-5=d43b3ea7f9c6 size-variant-6=c30e59849a51 size-variant-7=a7f9c3529173 semantic-1=b93b09d099dc semantic-2=39ba21f715da semantic-3=5d9ae57939f2 semantic-4=5fc85831468e semantic-5=e5f278dea850 semantic-6=1b1e5c0e5d82 semantic-7=873665cc8ce0 messages-1=60f8714dec55 messages-2=f3380c396819 messages-3=07b911ced590 messages-4=f07e17e4c74b messages-5=734b1ab6d153 messages-6=15298344ed41 messages-7=0bc1c1524978 dynamic-1=c2bd68096b13 dynamic-2=bbaa756a2a8a dynamic-3=16bd8f0d4f8d dynamic-4=0d0f4ff55eb9 dynamic-5=65dbf69ac222 dynamic-6=28b1a3e368bf dynamic-7=d2744760ed20 typed-1=6ced48db54e7 typed-2=16f3ad23d4cc typed-3=a2a10ddb969e typed-4=70e16a1f2a4e typed-5=01e9b206045d typed-6=46393870d6cc typed-7=3ed004c89096 model-1=cc770fa427cd model-2=8871978908e9 model-3=191c529e69ad model-4=41ffa20697df model-5=63f5f1e82da7 model-6=96dc0e77262a model-7=fc4d40f9db18 v-label-empty=3380b7136e70 v-label-spaces=c87c1e066838 v-label-long=9527ca67fb9e v-label-word=8ac13618d540 v-label-rtl=2b2d96974ba0 v-help-empty=5ca927c9cc5f v-help-spaces=abfbe12fa7ba v-help-long=7c762d7710ea v-help-word=a94edbad27e5 v-help-rtl=6e7531af2734 v-extra-empty=f39920b64515 v-extra-spaces=c037f6781ea0 v-extra-long=7ca7a3fe3029 v-extra-word=76c02e6e5efa v-extra-rtl=b6d6dbaa109e v-label-emoji=78108993fce4 v-label-wrap-word=558e6f7993cc v-label-wrap-live=b8834ecee3a9 v-tooltip-empty=1b1229e5d88e v-tooltip-spaces=f6efa9608fcb v-tooltip-long=b9e3678911fe v-tooltip-rtl=509386fa38b1 v-form-tooltip-icon=de839f988768 v-form-tooltip-live=b4511042fdb4 v-layout-wrong=c56b0cb2e970 v-layout-live=6578ab392b31 v-item-layout=399f8357b65e v-item-layout-live=17a40bb23f87 v-labelCol-odd=7200e6e0fbc9 v-labelCol-only=0ca62c517a48 v-wrapperCol-odd=60eac99460e3 v-wrapperCol-only=f027ce63ed0c v-align-wrong=0066844227bf v-align-rtl=e14f186b8c7a v-colon-label=746645f87ddc v-colon-live=b2e1722a8d34 v-item-looks=ea6e413d9900 v-item-looks-wrong=3f801c6213b9 v-mark-snippet=dcdea9819c50 v-mark-wrong=99aa4e50f6d3 v-required-live=969ccc1f9dca v-required-long=b324ee740d53 v-status-wrong=16b99ff5a4cc v-status-live=520095ff811d v-feedback-size=b3975abe3128 v-feedback-forced=c634b9ca43ca v-icons-long=d75a67a55969 v-icons-none=eff3c2c4aee3 v-rules-many=f54c9958e9ed v-rules-none=517cb7a679a0 v-form-rules-many=ff98d2c98cec v-form-rules-live=1e86b2b95156 v-message-empty=2096b748313a v-message-spaces=7e74d9a82604 v-message-long=db541961892e v-message-word=31a97db32c2c v-message-rtl=3f70c5864a30 v-messages-empty=0f18fb3f3916 v-messages-odd=fe6dbcdd5e99 v-variables-odd=76f8b4852ca9 v-variables-long=acd5c1971673 v-required-zero=c49b9f2d5467 v-required-empty=293fc5341f87 v-type-wrong=00b277ab052a v-type-huge=604f58f8c341 v-len-zero=488de1bbea72 v-len-negative=517470745670 v-len-huge=d949a66b389f v-pattern-empty=ae8ea2eca846 v-pattern-long=2e92d977305f v-enum-none=32d6078336cc v-enum-many=332cba230bdc v-whitespace=1b0cab2bf887 v-whitespace-empty=ae2217ab7283 v-transform=6fa7e0fe987b v-transform-wrong=e3b368882328 v-validator-many=fa32a95b1f72 v-validator-empty=d8fc15e01f60 v-warning-mix=a1331b3ea87e v-warning-long=8565f8156d47 v-fields-many=3036b61ea7ae v-fields-none=767daa7d7cec v-debounce-zero=484161481832 v-debounce-huge=30fbacaa1f62 v-first-parallel=ca4e1cc52284 v-first-live=7919cabec6a4 v-depend-self=775facdd9966 v-depend-many=5b6405261af4 v-shift=be8d30f36b5e v-initial-missing=24cd6edfdd5a v-initial-long=bbd1e2392ae3 v-initial-item=0438b5865d8c v-initial-item-live=2b59889a34ca v-hidden-first=aee11f06a0c3 v-hidden-live=0a6abbd370b6 v-hidden-error=d9cf1c29d5a5 v-scroll-off=6eca402d304c v-scroll-far=88ff83c2fa93 v-disabled-all=246d63287436 v-disabled-live=e45cdf7d8c6b v-size-line=21c23193d0f1 v-size-wrong=dca8f4d411f3 v-variant-status=9c5fc3a27ff0 v-variant-wrong=b4e5a2058c88 v-model-missing=c41ead32e340 v-model-live=0228f210e9b9 v-classes=9c4e68431a2c v-classes-live=5e64ca65a211 v-styles=da330e8fff54 v-styles-wrong=ff4d1892bdc3 v-name-dots=20b209cdf205 v-name-double=c71f06ff0343 v-name-form=bf78b8aaae5a v-for=0c52e5fa7270 v-for-null=dbcff1487ccf v-field-status=313b934ad26a v-field-status-off=69b7a755607e v-field-attrs=7753bfd15881 v-field-attrs-two=da2e82e8ce12 v-field-value=37b982d3e7b7 v-field-value-group=8f89f57d9b5d v-field-errors=99e3c619b918 v-field-errors-none=e1721795babd v-field-flags=79729a2deb6c v-field-flags-reset=e68bd3bfec62 v-field-look=db37dc185c25 v-field-look-none=ee2dde229a25 v-field-feedback=5e767f2e5e9d v-field-feedback-off=7d21d202df40 v-trigger-item=59f000e0cf3c v-trigger-item-none=fa79c22fb8e9 v-trigger-form=8d8f0b2e82fd v-trigger-form-live=db1a8f29f08f v-trigger-rule=c7bd9976f302 v-trigger-rule-out=0684d8929ebf m-get-none=394fdf2db79a m-get-path=18629960a4bd m-values-filter=de71d3a400f0 m-values-names=4d1257b0c246 m-set-long=4dfa18ba2388 m-set-rapid=d7dfc5242ca4 m-set-all-empty=3c3c27c11661 m-set-all-more=376623ab5669 m-error-1=66f142c39b71 m-error-none=13c0ed8cf75f m-error-many=c3480da3dc1f m-errors-names=7769f47eb801 m-errors-all=bce62e0d63ee m-touched-1=246d702aba77 m-touched-none=acd292713cd4 m-touched-set=9e53edd93420 m-fields-long=f969d95d8f74 m-fields-validating=8cf350c0a3e5 m-validate-only=79aeebbdb8f2 m-validate-rapid=3e08aacf49e6 m-reset-one=4de2c0cc84e1 m-reset-mid=2b9dc86d5c87 m-submit-rapid=5862476d6b44 m-submit-form-less=f396ff1de4ef m-scroll-none=94a97ec0aba3 m-scroll-focus=9d45d637cbfe t-name=57b76d2c155b v-name-form-live=cff679fff17e v-variant-line=138f80870271 v-layout-wrap=4f74611723d7 v-item-layout-inline=e62d1ec75c42 v-mark-optional-wrap=03824a329c11 page-row=152796f2d050 page-group=168a9e7b77d9 -->
