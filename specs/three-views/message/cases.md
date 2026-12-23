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

<!-- three-views runs: basic-1=f5aac85f1dbc basic-2=68a2dc63989a basic-3=ffd7a9a79aa8 basic-4=87cd6e9b3035 basic-5=2882c0bd64b0 basic-6=03d7ea5c694e basic-7=83f2fb6e397f types-1=5f89b357c2f0 types-2=69ce19435742 types-3=cc4364856660 types-4=54703d687326 types-5=92554575e760 types-6=372f2587d72d types-7=6e45a097bc05 duration-1=43ab2430953f duration-2=7d1bd3f17832 duration-3=73e1e499c59d duration-4=eda115229e5c duration-5=8a034894627b duration-6=62c7fb24ec82 duration-7=d4bd300bee0c update-1=c3ea95981879 update-2=47d03438ef9d update-3=35b8e7ffcd7f update-4=0aa2db72b0e8 update-5=fecb6a41e1fd update-6=98203753ca30 update-7=aef0b352c5ff sequence-1=7366ac7501e0 sequence-2=d2954397c5cd sequence-3=e3ba3d6d27d9 sequence-4=5c42ca5e6aa8 sequence-5=028a0d1811f0 sequence-6=8a5275c330c7 sequence-7=df32bf2fbf17 content-1=d27f487ab024 content-2=99441d705ec0 content-3=0aec1340741d content-4=de36acb442f0 content-5=0f7b2f7bafd4 content-6=a8951939ea90 content-7=9d21891ef3d9 icon-1=cbd61a6a8261 icon-2=a3d64cb7578c icon-3=09b996e0bd78 icon-4=dad320b08ed2 icon-5=79a550272494 icon-6=fa912e10118e icon-7=4f50999f5aeb styling-1=990a5de509fe styling-2=34fd17a8566a styling-3=dcb0aebfe379 styling-4=f9c64cead443 styling-5=d9133a34ffc1 styling-6=5a2c6cd41b8f styling-7=3f74168206e1 pause-1=9212b08b79d8 pause-2=c584dd4a0a6a pause-3=0d0d6051fd0d pause-4=6987d98300f5 pause-5=9f04216c5b14 pause-6=e0eecc060652 pause-7=2d199b8d6204 click-1=ce516e57e74e click-2=779c4de54fab click-3=2f47ed6fa837 click-4=2ec01af1097e click-5=247678a9bc68 click-6=e143665948ca click-7=ca58ad343009 closable-1=c4e23a929336 closable-2=48e1cfedac9d closable-3=799b9a15646c closable-4=96f832ad4cfb closable-5=86f1ce64635d closable-6=4744a7c8bcb9 closable-7=197c91e1fd31 count-1=15c4b1ad3288 count-2=0e5b81991b97 count-3=dba967ce66b1 count-4=3905492f88f8 count-5=8b7cf9903022 count-6=272026439424 count-7=e8527ea21cd1 top-1=5279a104ed87 top-2=722eead3d7ab top-3=7c29a19a690e top-4=b81e809f3b2e top-5=ee236dfb7b21 top-6=66e19af59db7 top-7=07fce0cdba9c stack-1=f39a997474ae stack-2=afb44966d9f4 stack-3=57d5443a8567 stack-4=1db997f677f8 stack-5=cfb72409aba1 stack-6=8d56a4c59b89 stack-7=c8ccec7651bc host-1=4946ae82bb61 host-2=75d67c9f29e2 host-3=a049386e9422 host-4=bf445f48b862 host-5=fcec7203faef host-6=2d3314408966 host-7=4b24f04ea942 container-1=a949ab926839 container-2=a7941b36773a container-3=62a99125d25e container-4=f5505de66755 container-5=dbdd68994de0 container-6=8ef03c7cacaa container-7=ee19492d7847 o-content=0c8af1274cd6 o-content-more=38087491359c o-content-live=4fac51d79511 o-icon=9140215ac92b o-icon-more=0f0ffcdbe1b8 o-icon-live=d1cc3ba9a1db o-type=b6d4163cadbd o-type-live=6eb14c0dde93 o-duration=2e94b97dad4b o-duration-live=5dc85df42628 o-key=6e4b8ddc2eb7 o-key-more=df77be6ed336 o-key-live=81f1dfb3e50c o-pauseonhover=186a6b9bfde6 o-pauseonhover-live=332629abb6a7 o-closable=1a0dc958d60b o-closable-live=17d65a10207d o-style=5f55935a0731 o-style-live=e0a10904a10a o-classnames=f3e287e5aad0 o-classnames-live=7efb69108d37 o-styles=119aa82a416e o-styles-live=4632fb88908f s-top-zero=0e3f6225043a s-top-negative=515182c58224 s-top-huge=bf4689a18484 s-top-nan=cd1f913cf23a s-top-empty=94c5042602ad s-top-spaces=5125217d60c5 s-top-long=227242d40453 s-top-hebrew=9b27a6cff281 s-top-live=50b82880a4c6 s-duration-zero=87667fc357c5 s-duration-negative=55e3a22191ca s-duration-huge=1e2c75712575 s-duration-nan=c7fd252a3e38 s-duration-live=43baf3839e09 s-maxcount-zero=f8438c4a4618 s-maxcount-negative=feb5f64077ca s-maxcount-huge=a3be08b48e59 s-maxcount-nan=24b3b0a140a7 s-maxcount-part=14e6d3181f38 s-maxcount-live=d3b447bb6515 s-container-null=6ac9ff60e442 s-container-none=40429050bf9f s-container-live=a04c2034510d s-closable-null=c0d1355a2024 s-closable-long=97962797f913 s-closable-live=5324a8cba587 s-classnames-empty=34900805b026 s-classnames-unknown=f5a90f35078a s-classnames-live=3cd4ad59821c s-styles-large=071ba2062285 s-styles-unknown=d423a5ace4e2 s-styles-live=9f4d9a06e29f s-stack-empty=8dd50f340e3a s-stack-zero=d47d8c53f4e3 s-stack-negative=a5f261762489 s-stack-many=e14b9c5ee968 s-stack-live=da14a2c0a086 m-0-wrong=dcea193a480f m-0-rapid=4966574b6c0c m-1-wrong=0cdc3631c58a m-1-rapid=97ddd0a7bf1d m-2-wrong=d5e8d3f7bb50 m-2-rapid=d2be79a8633e m-3-wrong=4ac3639f0f99 m-3-rapid=7f19f91d4ca8 m-4-wrong=d7db59118a26 m-4-rapid=6472f493d122 m-5-wrong=6f6e485fbde3 m-5-rapid=c793aace5cbb m-6-wrong=6efd7418b4c5 m-6-rapid=e125a4574028 o-key-usual=68699f1b0a7f s-usual=e21e17b7b295 o-icon-long=19de8efe7f1b -->
