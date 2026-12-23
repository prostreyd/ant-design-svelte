# Three views: Message, methods

Every method and function of the page: the example in which it was seen and used in the check by eye (`Seen in`, the
slugs of the examples), or `not visual` with the reason in `Note`. A suggestion of the script ends with `?`:
look at the example, then remove the `?`. A property that changes what is seen and has no example is a reason to
add one to the page. The rows are kept by `scripts/three-views.mjs`.

| Method | Table | Seen in | Note |
| --- | --- | --- | --- |
| `message.open(options)` | method | `click` |  |
| `message.info · success · error · warning · loading(content, duration?, onclose?)` | method | `basic` |  |
| `message.info · success · error · warning · loading(options)` | method | `update` |  |
| `message.destroy(key?)` | method | `count` |  |
| `message.config(options)` | method | `count` |  |
| `handle()` | method | `duration` |  |
| `handle.then(onfulfilled)` | method | `sequence` |  |
