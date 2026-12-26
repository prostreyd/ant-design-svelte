# Three views: Message, scenarios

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
| basic-1 | typical | `basic`, `content` (option), `type` (option), `message.info · success · error · warning · loading(content, duration?, onclose?)` (method) | Look at the example | every part in its place, nothing cut | ok |
| basic-2 | typical | `basic`, `content` (option), `type` (option), `message.info · success · error · warning · loading(content, duration?, onclose?)` (method) | Use the example as it is meant | it does what it says | ok |
| basic-3 | middle | `basic` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| basic-4 | edge [rtl] | `basic`, `content` (option), `type` (option), `message.info · success · error · warning · loading(content, duration?, onclose?)` (method) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| basic-5 | edge [forced-colors, keyboard-only, tab-back] | `basic` | Tab through the example in forced colors and back | every stop has an outline | ok |
| basic-6 | edge [zoom-200, large-font] | `basic` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| basic-7 | edge [double-click, rapid] | `basic` | Every button pressed twice at once | no error | ok |
| types-1 | typical | `types`, `type` (option) | Look at the example | every part in its place, nothing cut | ok |
| types-2 | typical | `types`, `type` (option) | Use the example as it is meant | it does what it says | ok |
| types-3 | middle | `types` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| types-4 | edge [rtl] | `types`, `type` (option) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| types-5 | edge [forced-colors, keyboard-only, tab-back] | `types` | Tab through the example in forced colors and back | every stop has an outline | ok |
| types-6 | edge [zoom-200, large-font] | `types` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| types-7 | edge [double-click, rapid] | `types` | Every button pressed twice at once | no error | ok |
| duration-1 | typical | `duration`, `duration` (option), `handle()` (method) | Look at the example | every part in its place, nothing cut | ok |
| duration-2 | typical | `duration`, `duration` (option), `handle()` (method) | Use the example as it is meant | it does what it says | ok |
| duration-3 | middle | `duration` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| duration-4 | edge [rtl] | `duration`, `duration` (option), `handle()` (method) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| duration-5 | edge [forced-colors, keyboard-only, tab-back] | `duration` | Tab through the example in forced colors and back | every stop has an outline | ok |
| duration-6 | edge [zoom-200, large-font] | `duration` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| duration-7 | edge [double-click, rapid] | `duration` | Every button pressed twice at once | no error | ok |
| update-1 | typical | `update`, `key` (option), `message.info · success · error · warning · loading(options)` (method) | Look at the example | every part in its place, nothing cut | ok |
| update-2 | typical | `update`, `key` (option), `message.info · success · error · warning · loading(options)` (method) | Use the example as it is meant | it does what it says | ok |
| update-3 | middle | `update` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| update-4 | edge [rtl] | `update`, `key` (option), `message.info · success · error · warning · loading(options)` (method) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| update-5 | edge [forced-colors, keyboard-only, tab-back] | `update` | Tab through the example in forced colors and back | every stop has an outline | ok |
| update-6 | edge [zoom-200, large-font] | `update` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| update-7 | edge [double-click, rapid] | `update` | Every button pressed twice at once | no error | ok |
| sequence-1 | typical | `sequence`, `handle.then(onfulfilled)` (method) | Look at the example | every part in its place, nothing cut | ok |
| sequence-2 | typical | `sequence`, `handle.then(onfulfilled)` (method) | Use the example as it is meant | it does what it says | ok |
| sequence-3 | middle | `sequence` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| sequence-4 | edge [rtl] | `sequence`, `handle.then(onfulfilled)` (method) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| sequence-5 | edge [forced-colors, keyboard-only, tab-back] | `sequence` | Tab through the example in forced colors and back | every stop has an outline | ok |
| sequence-6 | edge [zoom-200, large-font] | `sequence` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| sequence-7 | edge [double-click, rapid] | `sequence` | Every button pressed twice at once | no error | ok |
| content-1 | typical | `content`, `content` (option) | Look at the example | every part in its place, nothing cut | ok |
| content-2 | typical | `content`, `content` (option) | Use the example as it is meant | it does what it says | ok |
| content-3 | middle | `content` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| content-4 | edge [rtl] | `content`, `content` (option) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| content-5 | edge [forced-colors, keyboard-only, tab-back] | `content` | Tab through the example in forced colors and back | every stop has an outline | ok |
| content-6 | edge [zoom-200, large-font] | `content` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| content-7 | edge [double-click, rapid] | `content` | Every button pressed twice at once | no error | ok |
| icon-1 | typical | `icon`, `icon` (option) | Look at the example | every part in its place, nothing cut | ok |
| icon-2 | typical | `icon`, `icon` (option) | Use the example as it is meant | it does what it says | ok |
| icon-3 | middle | `icon` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| icon-4 | edge [rtl] | `icon`, `icon` (option) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| icon-5 | edge [forced-colors, keyboard-only, tab-back] | `icon` | Tab through the example in forced colors and back | every stop has an outline | ok |
| icon-6 | edge [zoom-200, large-font] | `icon` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| icon-7 | edge [double-click, rapid] | `icon` | Every button pressed twice at once | no error | ok |
| styling-1 | typical | `styling`, `class` (option), `style` (option), `classNames` (option), `styles` (option) | Look at the example | every part in its place, nothing cut | ok |
| styling-2 | typical | `styling`, `class` (option), `style` (option), `classNames` (option), `styles` (option) | Use the example as it is meant | it does what it says | ok |
| styling-3 | middle | `styling` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| styling-4 | edge [rtl] | `styling`, `class` (option), `style` (option), `classNames` (option), `styles` (option) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| styling-5 | edge [forced-colors, keyboard-only, tab-back] | `styling` | Tab through the example in forced colors and back | every stop has an outline | ok |
| styling-6 | edge [zoom-200, large-font] | `styling` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| styling-7 | edge [double-click, rapid] | `styling` | Every button pressed twice at once | no error | ok |
| pause-1 | typical | `pause`, `pauseOnHover` (option) | Look at the example | every part in its place, nothing cut | ok |
| pause-2 | typical | `pause`, `pauseOnHover` (option) | Use the example as it is meant | it does what it says | ok |
| pause-3 | middle | `pause` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| pause-4 | edge [rtl] | `pause`, `pauseOnHover` (option) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| pause-5 | edge [forced-colors, keyboard-only, tab-back] | `pause` | Tab through the example in forced colors and back | every stop has an outline | ok |
| pause-6 | edge [zoom-200, large-font] | `pause` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| pause-7 | edge [double-click, rapid] | `pause` | Every button pressed twice at once | no error | ok |
| click-1 | typical | `click`, `message.open(options)` (method) | Look at the example | every part in its place, nothing cut | ok |
| click-2 | typical | `click`, `message.open(options)` (method) | Use the example as it is meant | it does what it says | ok |
| click-3 | middle | `click` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| click-4 | edge [rtl] | `click`, `message.open(options)` (method) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| click-5 | edge [forced-colors, keyboard-only, tab-back] | `click` | Tab through the example in forced colors and back | every stop has an outline | ok |
| click-6 | edge [zoom-200, large-font] | `click` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| click-7 | edge [double-click, rapid] | `click` | Every button pressed twice at once | no error | ok |
| closable-1 | typical | `closable`, `closable` (option) | Look at the example | every part in its place, nothing cut | ok |
| closable-2 | typical | `closable`, `closable` (option) | Use the example as it is meant | it does what it says | ok |
| closable-3 | middle | `closable` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| closable-4 | edge [rtl] | `closable`, `closable` (option) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| closable-5 | edge [forced-colors, keyboard-only, tab-back] | `closable` | Tab through the example in forced colors and back | every stop has an outline | ok |
| closable-6 | edge [zoom-200, large-font] | `closable` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| closable-7 | edge [double-click, rapid] | `closable` | Every button pressed twice at once | no error | ok |
| count-1 | typical | `count`, `maxCount` (setting), `message.destroy(key?)` (method), `message.config(options)` (method) | Look at the example | every part in its place, nothing cut | ok |
| count-2 | typical | `count`, `maxCount` (setting), `message.destroy(key?)` (method), `message.config(options)` (method) | Use the example as it is meant | it does what it says | ok |
| count-3 | middle | `count` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| count-4 | edge [rtl] | `count`, `maxCount` (setting), `message.destroy(key?)` (method), `message.config(options)` (method) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| count-5 | edge [forced-colors, keyboard-only, tab-back] | `count` | Tab through the example in forced colors and back | every stop has an outline | ok |
| count-6 | edge [zoom-200, large-font] | `count` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| count-7 | edge [double-click, rapid] | `count` | Every button pressed twice at once | no error | ok |
| top-1 | typical | `top`, `top` (setting) | Look at the example | every part in its place, nothing cut | ok |
| top-2 | typical | `top`, `top` (setting) | Use the example as it is meant | it does what it says | ok |
| top-3 | middle | `top` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| top-4 | edge [rtl] | `top`, `top` (setting) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| top-5 | edge [forced-colors, keyboard-only, tab-back] | `top` | Tab through the example in forced colors and back | every stop has an outline | ok |
| top-6 | edge [zoom-200, large-font] | `top` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| top-7 | edge [double-click, rapid] | `top` | Every button pressed twice at once | no error | ok |
| stack-1 | typical | `stack`, `stack` (setting) | Look at the example | every part in its place, nothing cut | ok |
| stack-2 | typical | `stack`, `stack` (setting) | Use the example as it is meant | it does what it says | ok |
| stack-3 | middle | `stack` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| stack-4 | edge [rtl] | `stack`, `stack` (setting) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| stack-5 | edge [forced-colors, keyboard-only, tab-back] | `stack` | Tab through the example in forced colors and back | every stop has an outline | ok |
| stack-6 | edge [zoom-200, large-font] | `stack` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| stack-7 | edge [double-click, rapid] | `stack` | Every button pressed twice at once | no error | ok |
| host-1 | typical | `host`, `closable` (setting) | Look at the example | every part in its place, nothing cut | ok |
| host-2 | typical | `host`, `closable` (setting) | Use the example as it is meant | it does what it says | ok |
| host-3 | middle | `host` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| host-4 | edge [rtl] | `host`, `closable` (setting) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| host-5 | edge [forced-colors, keyboard-only, tab-back] | `host` | Tab through the example in forced colors and back | every stop has an outline | ok |
| host-6 | edge [zoom-200, large-font] | `host` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| host-7 | edge [double-click, rapid] | `host` | Every button pressed twice at once | no error | ok |
| container-1 | typical | `container`, `container` (setting) | Look at the example | every part in its place, nothing cut | ok |
| container-2 | typical | `container`, `container` (setting) | Use the example as it is meant | it does what it says | ok |
| container-3 | middle | `container` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| container-4 | edge [rtl] | `container`, `container` (setting) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| container-5 | edge [forced-colors, keyboard-only, tab-back] | `container` | Tab through the example in forced colors and back | every stop has an outline | ok |
| container-6 | edge [zoom-200, large-font] | `container` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| container-7 | edge [double-click, rapid] | `container` | Every button pressed twice at once | no error | ok |
| o-content | edge [empty, only-spaces, long-text, no-spaces, rtl] | `content` (option) | Every text, a snippet, an empty one, a picture, numbers | they wrap on the screen, the close button keeps its place | ok |
| o-content-more | edge [emoji, zero, negative, huge, long-item, no-items] | `content` (option) | Every text, a snippet, an empty one, a picture, numbers (the rest) | they wrap on the screen, the close button keeps its place | ok |
| o-content-live | edge [live-change, rapid] | `content` (option) | Opened again five times under the same key with another value | one notice, with the last value | ok |
| o-icon | edge [empty, only-spaces, rtl, long-item, no-items] | `icon` (option) | An empty text, spaces, Hebrew, an empty snippet, a picture, none | the text keeps room | ok |
| o-icon-more | edge [wrong-value] | `icon` (option) | An empty text, spaces, Hebrew, an empty snippet, a picture, none (the rest) | the text keeps room | ok |
| o-icon-live | edge [live-change, rapid] | `icon` (option) | Opened again five times under the same key with another value | one notice, with the last value | ok |
| o-type | edge [wrong-value, empty] | `type` (option) | The values `'x'`, `''`, `undefined` | they wrap on the screen, the close button keeps its place | ok |
| o-type-live | edge [live-change, rapid] | `type` (option) | Opened again five times under the same key with another value | one notice, with the last value | ok |
| o-duration | edge [zero, negative, huge, wrong-value] | `duration` (option) | The values `0`, `-5`, `1000000`, `NaN`, `0.2` | they wrap on the screen, the close button keeps its place | ok |
| o-duration-live | edge [live-change, rapid] | `duration` (option) | Opened again five times under the same key with another value | one notice, with the last value | ok |
| o-key | edge [empty, only-spaces, long-text, rtl, zero] | `key` (option) | The values `''`, `'   '`, `LONG`, `'עוד'`, `0`, `-1`, `1000000` | they wrap on the screen, the close button keeps its place | ok |
| o-key-more | edge [negative, huge] | `key` (option) | The values `-1`, `1000000` | they wrap on the screen, the close button keeps its place | ok |
| o-key-live | edge [live-change, rapid] | `key` (option) | Opened again five times under the same key with another value | one notice, with the last value | ok |
| o-pauseonhover | edge [mid-animation] | `pauseOnHover` (option) | The values `true`, `false` | they wrap on the screen, the close button keeps its place | ok |
| o-pauseonhover-live | edge [live-change, rapid] | `pauseOnHover` (option) | Opened again five times under the same key with another value | one notice, with the last value | ok |
| o-closable | edge [wrong-value] | `closable` (option) | The values `true`, `false`, `null` | they wrap on the screen, the close button keeps its place | ok |
| o-closable-live | edge [live-change, rapid] | `closable` (option) | Opened again five times under the same key with another value | one notice, with the last value | ok |
| o-style | edge [empty, only-spaces, long-text, rtl, large-font] | `style` (option) | An empty style, spaces, `direction: rtl`, a long one with letters of 28 px | they wrap on the screen, the close button keeps its place | ok |
| o-style-live | edge [live-change, rapid] | `style` (option) | Opened again five times under the same key with another value | one notice, with the last value | ok |
| o-classnames | edge [empty, wrong-value] | `classNames` (option) | The values `{ root: "", nope: "x" }`, `undefined` | they wrap on the screen, the close button keeps its place | ok |
| o-classnames-live | edge [live-change, rapid] | `classNames` (option) | Opened again five times under the same key with another value | one notice, with the last value | ok |
| o-styles | edge [large-font, wrong-value] | `styles` (option) | The values `{ title: { 'font-size': '28px' } }`, `{}` | they wrap on the screen, the close button keeps its place | ok |
| o-styles-live | edge [live-change, rapid] | `styles` (option) | Opened again five times under the same key with another value | one notice, with the last value | ok |
| s-top-zero | edge [zero] | `top` (setting) | `0` with 3 open | they can be read and closed, no error | ok |
| s-top-negative | edge [negative] | `top` (setting) | `-5` with 3 open | they can be read and closed, no error | ok |
| s-top-huge | edge [huge] | `top` (setting) | `1000000` with 3 open | they can be read and closed, no error | ok |
| s-top-nan | edge [wrong-value] | `top` (setting) | `NaN` with 3 open | they can be read and closed, no error | ok |
| s-top-empty | edge [empty] | `top` (setting) | `''` with 3 open | they can be read and closed, no error | ok |
| s-top-spaces | edge [only-spaces] | `top` (setting) | `'  '` with 3 open | they can be read and closed, no error | ok |
| s-top-long | edge [long-text] | `top` (setting) | `LONG` with 3 open | they can be read and closed, no error | ok |
| s-top-hebrew | edge [rtl] | `top` (setting) | `'rtl'` with 3 open | they can be read and closed, no error | ok |
| s-top-live | edge [live-change, rapid] | `top` (setting) | Changed five times while they are open | the last value, no error | ok |
| s-duration-zero | edge [zero] | `duration` (setting) | `0` with 3 open | they can be read and closed, no error | ok |
| s-duration-negative | edge [negative] | `duration` (setting) | `-5` with 3 open | they can be read and closed, no error | ok |
| s-duration-huge | edge [huge] | `duration` (setting) | `1000000` with 3 open | they can be read and closed, no error | ok |
| s-duration-nan | edge [wrong-value] | `duration` (setting) | `NaN` with 3 open | they can be read and closed, no error | ok |
| s-duration-live | edge [live-change, rapid] | `duration` (setting) | Changed five times while they are open | the last value, no error | ok |
| s-maxcount-zero | edge [zero] | `maxCount` (setting) | `0` with 3 open | they can be read and closed, no error | ok |
| s-maxcount-negative | edge [negative] | `maxCount` (setting) | `-5` with 3 open | they can be read and closed, no error | ok |
| s-maxcount-huge | edge [huge] | `maxCount` (setting) | `1000000` with 3 open | they can be read and closed, no error | ok |
| s-maxcount-nan | edge [wrong-value] | `maxCount` (setting) | `NaN` with 3 open | they can be read and closed, no error | ok |
| s-maxcount-part | edge [wrong-value] | `maxCount` (setting) | `1.5` with 3 open | they can be read and closed, no error | ok |
| s-maxcount-live | edge [live-change, rapid] | `maxCount` (setting) | Changed five times while they are open | the last value, no error | ok |
| s-container-null | edge [wrong-value] | `container` (setting) | `null` with 3 open | they can be read and closed, no error | ok |
| s-container-none | edge [wrong-value] | `container` (setting) | `() => null` with 3 open | they can be read and closed, no error | ok |
| s-container-live | edge [live-change, rapid] | `container` (setting) | Changed five times while they are open | the last value, no error | ok |
| s-closable-null | edge [wrong-value] | `closable` (setting) | `null` with 3 open | they can be read and closed, no error | ok |
| s-closable-long | edge [long-text] | `closable` (setting) | `true` with 3 open | they can be read and closed, no error | ok |
| s-closable-live | edge [live-change, rapid] | `closable` (setting) | Changed five times while they are open | the last value, no error | ok |
| s-classnames-empty | edge [empty] | `classNames` (setting) | `{ root: "" }` with 3 open | they can be read and closed, no error | ok |
| s-classnames-unknown | edge [wrong-value] | `classNames` (setting) | `{ nope: "x" }` with 3 open | they can be read and closed, no error | ok |
| s-classnames-live | edge [live-change, rapid] | `classNames` (setting) | Changed five times while they are open | the last value, no error | ok |
| s-styles-large | edge [large-font] | `styles` (setting) | `{ title: { 'font-size': '28px' } }` with 3 open | they can be read and closed, no error | ok |
| s-styles-unknown | edge [wrong-value] | `styles` (setting) | `{ nope: {} }` with 3 open | they can be read and closed, no error | ok |
| s-styles-live | edge [live-change, rapid] | `styles` (setting) | Changed five times while they are open | the last value, no error | ok |
| s-stack-empty | edge [wrong-value] | `stack` (setting) | `{}` with 12 open | they can be read and closed, no error | ok |
| s-stack-zero | edge [zero] | `stack` (setting) | `{ threshold: 0 }` with 12 open | they can be read and closed, no error | ok |
| s-stack-negative | edge [negative] | `stack` (setting) | `{ threshold: -5 }` with 12 open | they can be read and closed, no error | ok |
| s-stack-many | edge [many-items] | `stack` (setting) | `true` with 12 open | they can be read and closed, no error | ok |
| s-stack-live | edge [live-change, rapid] | `stack` (setting) | Changed five times while they are open | the last value, no error | ok |
| m-0-wrong | edge [wrong-value, no-items] | `message.open(options)` (method) | Called with nothing, with an unknown key or a second time | no error | ok |
| m-0-rapid | edge [rapid, many-items] | `message.open(options)` (method) | Called many times at once | they can be read, no error | ok |
| m-1-wrong | edge [wrong-value, no-items] | `message.info · success · error · warning · loading(content, duration?, onclose?)` (method) | Called with nothing, with an unknown key or a second time | no error | ok |
| m-1-rapid | edge [rapid, many-items] | `message.info · success · error · warning · loading(content, duration?, onclose?)` (method) | Called many times at once | they can be read, no error | ok |
| m-2-wrong | edge [wrong-value, no-items] | `message.info · success · error · warning · loading(options)` (method) | Called with nothing, with an unknown key or a second time | no error | ok |
| m-2-rapid | edge [rapid, many-items] | `message.info · success · error · warning · loading(options)` (method) | Called many times at once | they can be read, no error | ok |
| m-3-wrong | edge [wrong-value, no-items] | `message.destroy(key?)` (method) | Called with nothing, with an unknown key or a second time | no error | ok |
| m-3-rapid | edge [rapid, many-items] | `message.destroy(key?)` (method) | Called many times at once | they can be read, no error | ok |
| m-4-wrong | edge [wrong-value, no-items] | `message.config(options)` (method) | Called with nothing, with an unknown key or a second time | no error | ok |
| m-4-rapid | edge [rapid, many-items] | `message.config(options)` (method) | Called many times at once | they can be read, no error | ok |
| m-5-wrong | edge [wrong-value, no-items] | `handle()` (method) | Called with nothing, with an unknown key or a second time | no error | ok |
| m-5-rapid | edge [rapid, many-items] | `handle()` (method) | Called many times at once | they can be read, no error | ok |
| m-6-wrong | edge [wrong-value, no-items] | `handle.then(onfulfilled)` (method) | Called with nothing, with an unknown key or a second time | no error | ok |
| m-6-rapid | edge [rapid, many-items] | `handle.then(onfulfilled)` (method) | Called many times at once | they can be read, no error | ok |
| o-key-usual | typical | `key` (option) | The same key opened twice | one notice with the second text | ok |
| s-usual | typical | `duration` (setting), `classNames` (setting), `styles` (setting) | The settings as they are meant | the notice takes them | ok |
| o-icon-long | edge [long-text] | `icon` (option) | A sentence where a drawing belongs | the notice comes and goes, no error (its look is left as it is) | ok |

<!-- three-views runs: basic-1=a427eb403733 basic-2=22c7725b21b9 basic-3=d93c7260048d basic-4=20bbdd2e71c9 basic-5=24867b71e7f7 basic-6=26703803aaa7 basic-7=fe52fabac3d2 types-1=6632dd52d3de types-2=fe2a7cfaa0d5 types-3=a529b210e39b types-4=58bc7f158e91 types-5=43b14fc8f962 types-6=093e15302c90 types-7=c8cfc41e99ea duration-1=6475b53324b0 duration-2=eef2d7d05f84 duration-3=fb5e880d0549 duration-4=cf9f6b8f0ce4 duration-5=f960f638864a duration-6=666febc5345f duration-7=224b8f262efe update-1=ed0d6fd0dc4f update-2=82e58ddc190c update-3=004481b5daac update-4=52f37a802061 update-5=37e0e159e87f update-6=562c48a2da5e update-7=b34d14d2e2ae sequence-1=5fed84a8723b sequence-2=dd1cb8454c5c sequence-3=c4fb18f3f0ed sequence-4=2680f0ba9e4d sequence-5=da96e97cb6be sequence-6=f03b46756aa6 sequence-7=3b96354a14d4 content-1=d5613f3f06d0 content-2=b0c238506813 content-3=c9f777fc65ab content-4=618c02928a32 content-5=825f3c5f2d60 content-6=ba04a94b4e45 content-7=6607cf8f5577 icon-1=743331eb1c6b icon-2=d02911bf48bd icon-3=0c53ce91c3a0 icon-4=d7d113b28765 icon-5=6d182f3a7c70 icon-6=6110af305927 icon-7=b580ac41f2c8 styling-1=e7c37ccf49f5 styling-2=e5bc3329c27e styling-3=f8fcf1dcebd2 styling-4=2adde479a9d4 styling-5=42907f450a4c styling-6=420e3d03a31e styling-7=30dc75be6e4b pause-1=4e72cea8b2ec pause-2=df41b96e01c0 pause-3=4cbaa3027a2c pause-4=d5400f963261 pause-5=d52226224174 pause-6=3468fc5ddb52 pause-7=bfa4f83f84fd click-1=877c5a242cc8 click-2=aa7d54f3b10a click-3=ded6a5627f49 click-4=65d888511c73 click-5=883a262be2a9 click-6=074777ac9937 click-7=e6f9332f811d closable-1=fd8e9bc220fc closable-2=13a061f06d7e closable-3=88d9dbf327c0 closable-4=3d5936e75c9f closable-5=cbfa06294bb2 closable-6=47597e450772 closable-7=cfd38e6c63db count-1=0de8f6974f0e count-2=00be173f8b9d count-3=488456e674b8 count-4=2a486798019b count-5=efb09a8ba63e count-6=a6cee4fbf6b5 count-7=71b56a1369ee top-1=8d676918dec8 top-2=90c42084e5cc top-3=4a91da9ccd93 top-4=45556417761c top-5=3358c8b8e836 top-6=4c54ed5a6b47 top-7=7691fe26997f stack-1=59408d6c466d stack-2=c9bfa2f91e7d stack-3=ae1d2a9c327e stack-4=7936584f32a3 stack-5=2085d6c9cc93 stack-6=512407bd1309 stack-7=a4fbaea41469 host-1=f40b0cd21fff host-2=3367272a85d4 host-3=92ae5564c346 host-4=ab0594d01173 host-5=7776e2f2c181 host-6=bde264c4a386 host-7=64094624d67d container-1=51abb2feccfa container-2=f76bf6443934 container-3=67d8b9a2d585 container-4=fa484510bdb0 container-5=2a4383b18ed9 container-6=1537036dc004 container-7=da6f7e649bbf o-content=a2d67a6cc62c o-content-more=9a9acc302dc1 o-content-live=8cb51668c53b o-icon=386e2b3d61ed o-icon-more=5cfd4234d1db o-icon-live=3b2e272c0855 o-type=c4e5a5054c0d o-type-live=9afcd622e9e9 o-duration=510be1c224db o-duration-live=25d228816151 o-key=1fccf0b7d5f9 o-key-more=c246b8f0b291 o-key-live=1b58128e8099 o-pauseonhover=a99b94bcaa3e o-pauseonhover-live=872233b7ee44 o-closable=85f4d7d885f6 o-closable-live=b556d47f296f o-style=678065e904c2 o-style-live=039e46537a67 o-classnames=46a278c29146 o-classnames-live=43d8040bc557 o-styles=5f85bc4aaeca o-styles-live=95516ab0ab66 s-top-zero=3641a331f103 s-top-negative=c2779d0d8164 s-top-huge=988f6e2301bb s-top-nan=398b1c680c98 s-top-empty=d9fcd4121970 s-top-spaces=23a1539e3089 s-top-long=d3c23deea1d1 s-top-hebrew=f31fa124bfb4 s-top-live=bbe08c47875a s-duration-zero=9789b5c2d715 s-duration-negative=8e6223e57e94 s-duration-huge=05d58c946eb3 s-duration-nan=27c4e162f23b s-duration-live=dd02f3422b7c s-maxcount-zero=4a140fc0a97c s-maxcount-negative=cca985dc94ce s-maxcount-huge=073c289a103f s-maxcount-nan=b81c8b32ce97 s-maxcount-part=b98d82947748 s-maxcount-live=6bb1e3c9b86e s-container-null=de9d2b331c2e s-container-none=abd80c6f69e9 s-container-live=4ccd8df21ce6 s-closable-null=dde717e29c08 s-closable-long=ba9eabdf275a s-closable-live=8ba056e63e04 s-classnames-empty=d97234c5daf8 s-classnames-unknown=af1dbe7920e5 s-classnames-live=aa8c1299921b s-styles-large=529652c03082 s-styles-unknown=b9cae8a6d0c0 s-styles-live=85595a04fb07 s-stack-empty=254af2ece4bc s-stack-zero=cf5985b14eaa s-stack-negative=1b6f0e9caaed s-stack-many=91b8f5eef70c s-stack-live=27f0a398ed7b m-0-wrong=12ee8dcd98a4 m-0-rapid=fefd433809d7 m-1-wrong=facf5829103b m-1-rapid=9a9b1dd74b5e m-2-wrong=dff58862b1da m-2-rapid=3e776b0e5f3e m-3-wrong=4fc886847ffc m-3-rapid=d7c7a6668535 m-4-wrong=a1165d2c8d73 m-4-rapid=c5d3196cdffd m-5-wrong=920c647a82ea m-5-rapid=905af7a66cc0 m-6-wrong=74f9d6bfac36 m-6-rapid=419bf0925115 o-key-usual=feba8201a563 s-usual=da4da4b4f4c2 o-icon-long=7da08e519cb2 -->
