# Three views: Tree, methods

Every method and function of the page: the example in which it was seen and used in the check by eye (`Seen in`, the
slugs of the examples), or `not visual` with the reason in `Note`. A suggestion of the script ends with `?`:
look at the example, then remove the `?`. A property that changes what is seen and has no example is a reason to
add one to the page. The rows are kept by `scripts/three-views.mjs`.

| Method | Table | Seen in | Note |
| --- | --- | --- | --- |
| `scrollTo` | method | `search`, `virtual` |  |
| `getPath` | method | not visual | gives a list of nodes, draws nothing; read by the unit tests |
| `focus` | method | not visual | in no example; its scenarios draw it: `m-focus`, `m-focus-none`, `m-focus-disabled` |
| `blur` | method | not visual | in no example; its scenarios draw it: `m-focus`, `m-blur`, `m-blur-focus` |
