# Three views: Form, properties

Every property of the API tables of the page: the example in which it was seen and used in the check by eye (`Seen in`, the
slugs of the examples), or `not visual` with the reason in `Note`. A suggestion of the script ends with `?`:
look at the example, then remove the `?`. A property that changes what is seen and has no example is a reason to
add one to the page. The rows are kept by `scripts/three-views.mjs`.

| Property | Table | Seen in | Note |
| --- | --- | --- | --- |
| `form` | api | not visual | an object of the script, seen by its scenarios of methods |
| `model` | api | `basic`, `model` |  |
| `rules` | api | `basic`, `binding`, `required-mark` |  |
| `initialValues` | api | `basic`, `binding`, `layout` |  |
| `name` | api | `basic`, `binding`, `layout` | kind: other; the prefix of ids, no text that is shown |
| `layout` | api | `layout` |  |
| `labelCol` | api | `basic`, `binding`, `layout` |  |
| `wrapperCol` | api | `basic`, `binding`, `layout` |  |
| `labelAlign` | api | `label-col` |  |
| `labelWrap` | api | `label-col` |  |
| `colon` | api | `label-col` |  |
| `requiredMark` | api | `required-mark` |  |
| `validateTrigger` | api | `validate-trigger` |  |
| `validateMessages` | api | `messages` |  |
| `preserve` | api | not visual | keeps or drops a value, nothing is drawn; the unit tests read it |
| `disabled` | api | `size-variant`, `dynamic` |  |
| `size` | api | `size-variant` |  |
| `variant` | api | `size-variant` |  |
| `tooltip` | api | `help-extra` |  |
| `scrollToFirstError` | api | `submit` |  |
| `feedbackIcons` | api | `feedback` |  |
| `classNames` | api | `semantic` |  |
| `styles` | api | `semantic` |  |
| `onfinish` | api | not visual | a callback, its calls are read by the unit tests |
| `onfinishfailed` | api | not visual | a callback, its calls are read by the unit tests |
| `onvalueschange` | api | not visual | a callback, its calls are read by the unit tests |
| `onfieldschange` | api | not visual | a callback, its calls are read by the unit tests |
| `children` | api | not visual | the content of the consumer, seen in every example |
| `class` | api | not visual | a class of the consumer, checked by the unit tests |
| `style` | api | not visual | a style of the consumer, checked by the unit tests |
| `native attributes` | api | not visual | passed to the element, checked by the unit tests |
| `value` | field | `basic`, `binding`, `layout` |  |
| `status` | field | `basic`, `binding`, `rules`, `status` |  |
| `attrs` | field | `basic` |  |
| `errors / warnings` | field | `rules` | kind: other; the example shows the messages, its own scenarios run in the playground |
| `validating / touched` | field | `feedback` |  |
| `disabled / size / variant` | field | `size-variant` |  |
| `feedback` | field | `feedback` |  |
| `createForm()` | helper | not visual | a function of the script, seen in every example |
| `getFormInstance()` | helper | not visual | a function of the script, read by the unit tests |
| `name` | item | `basic`, `binding`, `layout` | kind: other; a key of the values, no text that is shown |
| `label` | item | `basic`, `binding`, `layout` |  |
| `rules` | item | `basic`, `binding`, `required-mark` |  |
| `required` | item | `basic`, `required-mark`, `rules` |  |
| `help` | item | `feedback`, `help-extra` |  |
| `extra` | item | `rules`, `help-extra`, `semantic` |  |
| `tooltip` | item | `help-extra` |  |
| `hasFeedback` | item | `feedback` |  |
| `validateStatus` | item | `feedback` |  |
| `validateFirst` | item | `validate-first` |  |
| `validateTrigger` | item | `validate-trigger` |  |
| `validateDebounce` | item | `validate-trigger` |  |
| `dependencies` | item | `dependencies` |  |
| `initialValue` | item | `initial-hidden` |  |
| `hidden` | item | `initial-hidden` |  |
| `preserve` | item | not visual | keeps or drops a value, nothing is drawn; the unit tests read it |
| `messageVariables` | item | `messages` |  |
| `colon` | item | `label-col` | the example sets it on the form; on an item it is seen in t-item-looks |
| `labelAlign` | item | `label-col` | the example sets it on the form; on an item it is seen in t-item-looks |
| `labelWrap` | item | `label-col` | the example sets it on the form; on an item it is seen in t-item-looks |
| `labelCol` | item | `label-col` | the example sets it on the form; on an item it is seen in t-item-looks |
| `wrapperCol` | item | `basic`, `binding` |  |
| `layout` | item | `layout` |  |
| `htmlFor` | item | `help-extra` | kind: other; an id, no text that is shown |
| `children` | item | not visual | the content of the consumer, seen in every example |
| `class / style` | item | not visual | of the consumer, checked by the unit tests |
| `native attributes` | item | not visual | passed to the element, checked by the unit tests |
| `required` | rule | `basic`, `required-mark`, `rules` |  |
| `type` | rule | `basic`, `binding`, `layout` |  |
| `len / min / max` | rule | `rules`, `status` | kind: other; three keys in one row, v-len-zero, v-len-negative and v-len-huge try the numbers |
| `pattern` | rule | `rules`, `validate-first` |  |
| `enum` | rule | `binding` |  |
| `whitespace` | rule | `rules` |  |
| `transform` | rule | `rules` |  |
| `message` | rule | `basic`, `binding`, `rules` |  |
| `validator` | rule | `validate-trigger`, `feedback` |  |
| `warningOnly` | rule | `validate-first`, `status` |  |
| `defaultField / fields` | rule | `rules` | kind: other; the example shows the messages, its own scenarios run in the playground |
| `validateTrigger` | rule | `validate-trigger` |  |
