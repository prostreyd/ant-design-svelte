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
| `getFieldError(name) / getFieldWarning(name)` | method | `instance` |  |
| `getFieldsError(names?)` | method | `instance` |  |
| `isFieldTouched(name) / isFieldsTouched(names?, allTouched?) / isFieldValidating(name)` | method | `instance` |  |
| `setFields(fields)` | method | `instance` |  |
| `validateFields(names?, config?)` | method | `instance` |  |
| `resetFields(names?)` | method | `instance`, `model` |  |
| `submit()` | method | `submit` |  |
| `scrollToField(name, options?)` | method | `submit` |  |
