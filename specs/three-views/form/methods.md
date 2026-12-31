# Three views: Form, methods

Every method and function of the page: the example in which it was seen and used in the check by eye (`Seen in`, the
slugs of the examples), or `not visual` with the reason in `Note`. A suggestion of the script ends with `?`:
look at the example, then remove the `?`. A property that changes what is seen and has no example is a reason to
add one to the page. The rows are kept by `scripts/three-views.mjs`.

| Method | Table | Seen in | Note |
| --- | --- | --- | --- |
| `getFieldValue(name)` | method | `typed` |  |
| `getFieldsValue(names?, { filter }?)` | method | `instance`, `dynamic` |  |
| `setFieldValue(name, value)` | method | `dynamic`, `typed`, `model` |  |
| `setFieldsValue(values)` | method | `instance`, `typed` |  |
| `getFieldError(name)` | method | not visual | gives a value to the script; m-error-1 and m-error-many print it |
| `getFieldWarning(name)` | method | not visual | gives a value to the script; m-error-1 and m-warning-many print it |
| `getFieldsError(names?)` | method | `instance` |  |
| `isFieldTouched(name)` | method | not visual | gives a value to the script; m-touched-1 and m-touched-keys print it |
| `isFieldsTouched(names?, allTouched?)` | method | `instance` |  |
| `isFieldValidating(name)` | method | not visual | gives a value to the script; m-touched-1 and m-validating-mid print it |
| `setFields(fields)` | method | `instance` |  |
| `validateFields(names?, config?)` | method | `instance` |  |
| `resetFields(names?)` | method | `instance`, `model` |  |
| `submit()` | method | `submit` |  |
| `scrollToField(name, options?)` | method | `submit` |  |
