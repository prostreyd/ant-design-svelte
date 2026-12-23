# Three views: Grid, properties

Every property of the API tables of the page: the example in which it was seen and used in the check by eye (`Seen in`, the
slugs of the examples), or `not visual` with the reason in `Note`. A suggestion of the script ends with `?`:
look at the example, then remove the `?`. A property that changes what is seen and has no example is a reason to
add one to the page. The rows are kept by `scripts/three-views.mjs`.

| Property | Table | Seen in | Note |
| --- | --- | --- | --- |
| `new Breakpoints(options?)` | breakpoints | not visual | gives the application true or false for the width of the screen, draws nothing |
| `options.fallback` | breakpoints | not visual | gives the application true or false for the width of the screen, draws nothing |
| `xs` | breakpoints | not visual | gives the application true or false for the width of the screen, draws nothing |
| `sm` | breakpoints | not visual | gives the application true or false for the width of the screen, draws nothing |
| `md` | breakpoints | not visual | gives the application true or false for the width of the screen, draws nothing |
| `lg` | breakpoints | not visual | gives the application true or false for the width of the screen, draws nothing |
| `xl` | breakpoints | not visual | gives the application true or false for the width of the screen, draws nothing |
| `xxl` | breakpoints | not visual | gives the application true or false for the width of the screen, draws nothing |
| `xxxl` | breakpoints | not visual | gives the application true or false for the width of the screen, draws nothing |
| `current` | breakpoints | not visual | gives the application true or false for the width of the screen, draws nothing |
| `span` | col | `basic`, `gutter`, `offset` |  |
| `offset` | col | `offset`, `responsive-more` |  |
| `push` | col | `sort`, `responsive-more` |  |
| `pull` | col | `sort`, `responsive-more` |  |
| `order` | col | `order`, `responsive-more` |  |
| `flex` | col | `flex`, `responsive-flex` |  |
| `xs` | col | `gutter`, `hidden`, `responsive` |  |
| `sm` | col | `gutter`, `responsive`, `responsive-flex` |  |
| `md` | col | `gutter`, `hidden`, `responsive` |  |
| `lg` | col | `gutter`, `responsive`, `responsive-flex` |  |
| `xl` | col | `responsive`, `responsive-flex` |  |
| `xxl` | col | `responsive` |  |
| `xxxl` | col | `responsive` |  |
| `children` | col | `basic` |  |
| `class` | col | not visual | a class of the application, put on the element |
| `style` | col | `align` |  |
| `native attributes` | col | not visual | attributes of the element itself, given by the application |
| `align` | row | `align` |  |
| `justify` | row | `justify`, `align` |  |
| `gutter` | row | `gutter`, `nested`, `hidden` |  |
| `wrap` | row | `flex`, `wrap` |  |
| `children` | row | `basic` |  |
| `class` | row | not visual | a class of the application, put on the element |
| `style` | row | `align` |  |
| `native attributes` | row | not visual | attributes of the element itself, given by the application |
| `span` | size | `basic`, `gutter`, `offset` |  |
| `offset` | size | `offset`, `responsive-more` |  |
| `push` | size | `sort`, `responsive-more` |  |
| `pull` | size | `sort`, `responsive-more` |  |
| `order` | size | `order`, `responsive-more` |  |
| `flex` | size | `flex`, `responsive-flex` |  |
