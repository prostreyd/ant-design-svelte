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

<!-- three-views runs: basic-1=7cfbf1c0035f basic-2=d6c93c5c74fe basic-3=c9a398945b3d basic-4=63bca8daad77 basic-5=3428ac6de352 basic-6=d47040a601ae basic-7=f54e539e126c binding-1=82136f28793f binding-2=588df5a4934b binding-3=0130d087f5a5 binding-4=ffc061fe3593 binding-5=28f6af41d798 binding-6=47d4d79de7db binding-7=574556ba24c7 layout-1=f3aa8311f43f layout-2=20cbb4aa62cf layout-3=6a9b01e81faa layout-4=fd0a82206d3e layout-5=8e6625e81215 layout-6=507fc144ce83 layout-7=197b697a1380 label-col-1=d286f89892e8 label-col-2=256b7211e472 label-col-3=b9fc2f7ec201 label-col-4=3e11289235f0 label-col-5=e29c92bd6d79 label-col-6=1be12deddcc4 label-col-7=f79612746434 required-mark-1=93c4e5740198 required-mark-2=ef0fa0264556 required-mark-3=88f90ced2ef4 required-mark-4=7408479631e6 required-mark-5=43000dcf5f81 required-mark-6=9db8a38a0f07 required-mark-7=352d135c2c17 rules-1=7befb0bf8dce rules-2=0460384bcc64 rules-3=6c5304f014b6 rules-4=ab34461634ad rules-5=68f320ca3f9b rules-6=231c0c6c0803 rules-7=8521b232fd9d validate-trigger-1=f06edf5bd5ea validate-trigger-2=7af7c66a039a validate-trigger-3=67dff6f7e9a8 validate-trigger-4=ff81211721d4 validate-trigger-5=19484acce7f9 validate-trigger-6=cfbb29194d7c validate-trigger-7=e922d2e7ea02 validate-first-1=82dbe6e18f17 validate-first-2=3ed08e0b7861 validate-first-3=36dd9d812766 validate-first-4=7211848f2a77 validate-first-5=c6cdab3e662b validate-first-6=352fd8fc4ef6 validate-first-7=a63815732483 feedback-1=94b61d7941de feedback-2=64cd63a842e1 feedback-3=d7c549523044 feedback-4=a186813392c4 feedback-5=fdb66bb801c8 feedback-6=35eb533ee14f feedback-7=dd3438606c55 help-extra-1=067067f3e827 help-extra-2=8da653b8d4f8 help-extra-3=692c674da33e help-extra-4=ece437caf83f help-extra-5=23e374ba8628 help-extra-6=f2bd3850e704 help-extra-7=8d05ef0c9861 initial-hidden-1=8a2690dcd498 initial-hidden-2=6c61f43ad813 initial-hidden-3=33755853f7aa initial-hidden-4=700162b0a4ef initial-hidden-5=68e799401fc5 initial-hidden-6=3e910fe703f4 initial-hidden-7=3992a6166b4a dependencies-1=8a83b619dd58 dependencies-2=f56ec9290c50 dependencies-3=8da497f28563 dependencies-4=7f6c4aea241f dependencies-5=8d18207e9b4b dependencies-6=076a819a95df dependencies-7=da0c309b1b23 instance-1=fe0103ef315a instance-2=7319c3557bc2 instance-3=06ecea4ba253 instance-4=5f7b50bd3ab0 instance-5=8fcdc7e04caf instance-6=c3b3611b3c34 instance-7=aaf22c2c34f9 submit-1=6e6341f2615d submit-2=3d22d11d4829 submit-3=aff3971500e1 submit-4=9bb5cf6fc075 submit-5=45a873378b0c submit-6=21a07f6365c1 submit-7=8de18bf21147 size-variant-1=04eba41c6012 size-variant-2=7cec1ecaab2c size-variant-3=8d114ab1caf2 size-variant-4=24f41d0618f8 size-variant-5=596a02f7d270 size-variant-6=7f7b84eded95 size-variant-7=602795ea32af semantic-1=abd50a8a97c5 semantic-2=2bcf6cef3c75 semantic-3=da15906003ac semantic-4=30f42469546a semantic-5=0a75ab71c021 semantic-6=a4e8cb7a96c3 semantic-7=985dc2efccda messages-1=b6776ffa9410 messages-2=5950c04f22ee messages-3=506798f185ba messages-4=cec6ca744196 messages-5=2fa5c2a9e7cd messages-6=403d8dd159ae messages-7=7b37a8cf0105 dynamic-1=b057e4ba5ae8 dynamic-2=df0a96628eff dynamic-3=1991e4fd3c5a dynamic-4=2e8974108a3d dynamic-5=ecd4056d2fe1 dynamic-6=827da866221d dynamic-7=076b454463b8 typed-1=f32cc02e0ea1 typed-2=d3deb7531db9 typed-3=970c904d50ec typed-4=418c0bfbf659 typed-5=9ce1d91bdaaf typed-6=700c7c8576f8 typed-7=daeec8d16d0d model-1=e4c672ef96f8 model-2=7f32d18fada9 model-3=bdb268d61bee model-4=5aaa255e9550 model-5=8b52ae295410 model-6=822c304182cc model-7=5239ba687cfc v-label-empty=f746072e5fc1 v-label-spaces=85c318ab1fb1 v-label-long=e2d3cb03a6fc v-label-word=59b750c5860c v-label-rtl=0e81785789cb v-help-empty=70558baf7ded v-help-spaces=a573123dedc1 v-help-long=06623b99da32 v-help-word=1d050341072b v-help-rtl=c88cdc3c8d39 v-extra-empty=09f301a6a29b v-extra-spaces=ab9dd47580a4 v-extra-long=8321383dd9e9 v-extra-word=3565d2a46851 v-extra-rtl=23018c3dbacc v-label-emoji=296e1e0a8c66 v-label-wrap-word=ff63ed4480cf v-label-wrap-live=e30691a75864 v-tooltip-empty=5f3bc013ab1a v-tooltip-spaces=f05ac6647bc1 v-tooltip-long=10decdfcd3c8 v-tooltip-rtl=a4f29f3571bf v-form-tooltip-icon=6ca192cfca56 v-form-tooltip-live=207607d800b1 v-layout-wrong=c67495bc979f v-layout-live=8a8596a30040 v-item-layout=fc0061c1fec0 v-item-layout-live=82bc0398a0b8 v-labelCol-odd=022061832ba3 v-labelCol-only=f3fb9783d94f v-wrapperCol-odd=f5da9984b6a6 v-wrapperCol-only=e0ea54b338e4 v-align-wrong=62fafe1919ad v-align-rtl=f46a5a9ac6eb v-colon-label=6cfebdce16ca v-colon-live=ab3def39d955 v-item-looks=3d7ae72fff1e v-item-looks-wrong=bb3e4bd0a8e7 v-mark-snippet=4d4a177c11b6 v-mark-wrong=3ce136df3539 v-required-live=9e3931a24d94 v-required-long=e1fe5e2c86f9 v-status-wrong=1603e248eac2 v-status-live=18c230bb96ea v-feedback-size=5c193571b3ef v-feedback-forced=8bbb5e8a5c30 v-icons-long=4b88a0a4346d v-icons-none=0ea721f95252 v-rules-many=839aaa2e0c1a v-rules-none=b6a4937c46cc v-form-rules-many=4e76b4e0d022 v-form-rules-live=4c93cb024798 v-message-empty=5f18c3546ad1 v-message-spaces=99d4cc2864f4 v-message-long=b626508525b7 v-message-word=4cadb10d4b13 v-message-rtl=87f3dea5e9f6 v-messages-empty=c5e72ff9a0eb v-messages-odd=0914e79c0425 v-variables-odd=c80a0b7559e6 v-variables-long=b0f3877f6b0a v-required-zero=a7ae77cdec63 v-required-empty=99d093801e09 v-type-wrong=bed97d533806 v-type-huge=cf82e2a8128e v-len-zero=33c613c35c51 v-len-negative=f940fe9df778 v-len-huge=22c8b6eacae7 v-pattern-empty=b5de207a8382 v-pattern-long=05ecace89de2 v-enum-none=5d8c9e28b265 v-enum-many=9f00bcbedb84 v-whitespace=a9fd7879b700 v-whitespace-empty=9b3101ba396e v-transform=1dc6a96bd59c v-transform-wrong=5abcf5e35686 v-validator-many=48c66ee26506 v-validator-empty=3f86e6ba55a9 v-warning-mix=3a3638848730 v-warning-long=724a2a1e603e v-fields-many=fd89a706e65b v-fields-none=7f19ec94ff25 v-debounce-zero=6ce5884cbaf3 v-debounce-huge=0ad11ffc8d2c v-first-parallel=c3162fcfc348 v-first-live=03363d4bd7f6 v-depend-self=01fd891a219b v-depend-many=2b7c1bcc817d v-shift=85d34a8a6d20 v-initial-missing=6f2f1ab5e83b v-initial-long=ba8a2af54221 v-initial-item=1998fa44fb92 v-initial-item-live=e13c92cdc73f v-hidden-first=5dd0c99faaa6 v-hidden-live=72247b87df77 v-hidden-error=7d5033635b0c v-scroll-off=5038f194b3c0 v-scroll-far=93b9c2df4fe7 v-disabled-all=d0819bd83150 v-disabled-live=b2d7ffa96505 v-size-line=2f019396e02a v-size-wrong=5d8d44128899 v-variant-status=1bfd4e9e6649 v-variant-wrong=e673ef800b45 v-model-missing=c63ee7b57fb5 v-model-live=7fb11b08b8d2 v-classes=94fc2884f1e3 v-classes-live=c664e7530e73 v-styles=e195ac774fb4 v-styles-wrong=152600f81dc0 v-name-dots=0a79b8a681d1 v-name-double=497b5182e1a9 v-name-form=4b413be404c2 v-for=f5505bd505e2 v-for-null=765fa2019b4b v-field-status=8479ff89b589 v-field-status-off=bc632ae7e449 v-field-attrs=4813381731b3 v-field-attrs-two=4b63fed323ee v-field-value=8e7b5574b7f7 v-field-value-group=5e02759c841d v-field-errors=01d46931ebb3 v-field-errors-none=d8e1ed9b474e v-field-flags=0bbd897b9aeb v-field-flags-reset=6c033ac7ac33 v-field-look=58035efb471a v-field-look-none=8c74e1a35a2c v-field-feedback=adb7f34f3fe9 v-field-feedback-off=05fb9504c0e8 v-trigger-item=9882a86eab3d v-trigger-item-none=f2b8adde3896 v-trigger-form=ad95fae4df03 v-trigger-form-live=4dccd2affc58 v-trigger-rule=578e7427d02d v-trigger-rule-out=d7b79e05fa66 m-get-none=c05918b9c211 m-get-path=4508928b010c m-values-filter=1154c532f834 m-values-names=959ad9dd9e1e m-set-long=cac50edcddbd m-set-rapid=df93e674de22 m-set-all-empty=377bd8b624ef m-set-all-more=c1e53aa6a9c7 m-error-1=4535856b19b3 m-error-none=07651360eeba m-error-many=ff354267a365 m-errors-names=3bbd208febb0 m-errors-all=1ff670d2538e m-touched-1=17b4ddd3f8eb m-touched-none=a70303d6c55c m-touched-set=e51d388a05ed m-fields-long=8c80029f010f m-fields-validating=72d5357ee1ff m-validate-only=d279d68285be m-validate-rapid=d4807b0c16ee m-reset-one=ecb8e48a9480 m-reset-mid=b0ce4f06a26a m-submit-rapid=a00f27d387f7 m-submit-form-less=d8c7b75066e7 m-scroll-none=8ac92e17d3c9 m-scroll-focus=1797d3b84e9d t-name=ee9cc47b8f0d v-name-form-live=f9fcb4d3f08a v-variant-line=c641e8c8ffb4 v-layout-wrap=5af7e661ada3 v-item-layout-inline=0db4487b41db v-mark-optional-wrap=bcb34e55b13a page-row=0cbc363bbfee page-group=514c99e903cd -->
