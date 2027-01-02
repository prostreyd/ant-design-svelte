# Three views: Notification, scenarios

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
| basic-1 | typical | `basic`, `title` (option), `description` (option), `notification.open(options)` (method) | Look at the example | every part in its place, nothing cut | ok |
| basic-2 | typical | `basic`, `title` (option), `description` (option), `notification.open(options)` (method) | Use the example as it is meant | it does what it says | ok |
| basic-3 | middle | `basic` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| basic-4 | edge [rtl] | `basic`, `title` (option), `description` (option), `notification.open(options)` (method) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| basic-5 | edge [forced-colors, keyboard-only, tab-back] | `basic` | Tab through the example in forced colors and back | every stop has an outline | ok |
| basic-6 | edge [zoom-200, large-font] | `basic` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| basic-7 | edge [double-click, rapid] | `basic` | Every button pressed twice at once | no error | ok |
| types-1 | typical | `types`, `notification.info · success · error · warning(options)` (method), `role` (option) | Look at the example | every part in its place, nothing cut | ok |
| types-2 | typical | `types`, `notification.info · success · error · warning(options)` (method), `role` (option) | Use the example as it is meant | it does what it says | ok |
| types-3 | middle | `types` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| types-4 | edge [rtl] | `types`, `notification.info · success · error · warning(options)` (method), `role` (option) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| types-5 | edge [forced-colors, keyboard-only, tab-back] | `types` | Tab through the example in forced colors and back | every stop has an outline | ok |
| types-6 | edge [zoom-200, large-font] | `types` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| types-7 | edge [double-click, rapid] | `types` | Every button pressed twice at once | no error | ok |
| placement-1 | typical | `placement`, `placement` (option), `placement` (setting) | Look at the example | every part in its place, nothing cut | ok |
| placement-2 | typical | `placement`, `placement` (option), `placement` (setting) | Use the example as it is meant | it does what it says | ok |
| placement-3 | middle | `placement` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| placement-4 | edge [rtl] | `placement`, `placement` (option), `placement` (setting) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| placement-5 | edge [forced-colors, keyboard-only, tab-back] | `placement` | Tab through the example in forced colors and back | every stop has an outline | ok |
| placement-6 | edge [zoom-200, large-font] | `placement` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| placement-7 | edge [double-click, rapid] | `placement` | Every button pressed twice at once | no error | ok |
| duration-1 | typical | `duration`, `duration` (option), `duration` (setting) | Look at the example | every part in its place, nothing cut | ok |
| duration-2 | typical | `duration`, `duration` (option), `duration` (setting) | Use the example as it is meant | it does what it says | ok |
| duration-3 | middle | `duration` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| duration-4 | edge [rtl] | `duration`, `duration` (option), `duration` (setting) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| duration-5 | edge [forced-colors, keyboard-only, tab-back] | `duration` | Tab through the example in forced colors and back | every stop has an outline | ok |
| duration-6 | edge [zoom-200, large-font] | `duration` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| duration-7 | edge [double-click, rapid] | `duration` | Every button pressed twice at once | no error | ok |
| update-1 | typical | `update`, `key` (option) | Look at the example | every part in its place, nothing cut | ok |
| update-2 | typical | `update`, `key` (option) | Use the example as it is meant | it does what it says | ok |
| update-3 | middle | `update` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| update-4 | edge [rtl] | `update`, `key` (option) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| update-5 | edge [forced-colors, keyboard-only, tab-back] | `update` | Tab through the example in forced colors and back | every stop has an outline | ok |
| update-6 | edge [zoom-200, large-font] | `update` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| update-7 | edge [double-click, rapid] | `update` | Every button pressed twice at once | no error | ok |
| actions-1 | typical | `actions`, `actions` (option) | Look at the example | every part in its place, nothing cut | ok |
| actions-2 | typical | `actions`, `actions` (option) | Use the example as it is meant | it does what it says | ok |
| actions-3 | middle | `actions` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| actions-4 | edge [rtl] | `actions`, `actions` (option) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| actions-5 | edge [forced-colors, keyboard-only, tab-back] | `actions` | Tab through the example in forced colors and back | every stop has an outline | ok |
| actions-6 | edge [zoom-200, large-font] | `actions` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| actions-7 | edge [double-click, rapid] | `actions` | Every button pressed twice at once | no error | ok |
| icon-1 | typical | `icon`, `icon` (option) | Look at the example | every part in its place, nothing cut | ok |
| icon-2 | typical | `icon`, `icon` (option) | Use the example as it is meant | it does what it says | ok |
| icon-3 | middle | `icon` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| icon-4 | edge [rtl] | `icon`, `icon` (option) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| icon-5 | edge [forced-colors, keyboard-only, tab-back] | `icon` | Tab through the example in forced colors and back | every stop has an outline | ok |
| icon-6 | edge [zoom-200, large-font] | `icon` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| icon-7 | edge [double-click, rapid] | `icon` | Every button pressed twice at once | no error | ok |
| close-1 | typical | `close`, `closable` (option), `closeIcon` (option), `closable` (setting), `closeIcon` (setting) | Look at the example | every part in its place, nothing cut | ok |
| close-2 | typical | `close`, `closable` (option), `closeIcon` (option), `closable` (setting), `closeIcon` (setting) | Use the example as it is meant | it does what it says | ok |
| close-3 | middle | `close` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| close-4 | edge [rtl] | `close`, `closable` (option), `closeIcon` (option), `closable` (setting), `closeIcon` (setting) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| close-5 | edge [forced-colors, keyboard-only, tab-back] | `close` | Tab through the example in forced colors and back | every stop has an outline | ok |
| close-6 | edge [zoom-200, large-font] | `close` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| close-7 | edge [double-click, rapid] | `close` | Every button pressed twice at once | no error | ok |
| progress-1 | typical | `progress`, `showProgress` (option), `showProgress` (setting) | Look at the example | every part in its place, nothing cut | ok |
| progress-2 | typical | `progress`, `showProgress` (option), `showProgress` (setting) | Use the example as it is meant | it does what it says | ok |
| progress-3 | middle | `progress` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| progress-4 | edge [rtl] | `progress`, `showProgress` (option), `showProgress` (setting) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| progress-5 | edge [forced-colors, keyboard-only, tab-back] | `progress` | Tab through the example in forced colors and back | every stop has an outline | ok |
| progress-6 | edge [zoom-200, large-font] | `progress` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| progress-7 | edge [double-click, rapid] | `progress` | Every button pressed twice at once | no error | ok |
| pause-1 | typical | `pause`, `pauseOnHover` (option), `pauseOnHover` (setting) | Look at the example | every part in its place, nothing cut | ok |
| pause-2 | typical | `pause`, `pauseOnHover` (option), `pauseOnHover` (setting) | Use the example as it is meant | it does what it says | ok |
| pause-3 | middle | `pause` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| pause-4 | edge [rtl] | `pause`, `pauseOnHover` (option), `pauseOnHover` (setting) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| pause-5 | edge [forced-colors, keyboard-only, tab-back] | `pause` | Tab through the example in forced colors and back | every stop has an outline | ok |
| pause-6 | edge [zoom-200, large-font] | `pause` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| pause-7 | edge [double-click, rapid] | `pause` | Every button pressed twice at once | no error | ok |
| stack-1 | typical | `stack`, `stack` (setting) | Look at the example | every part in its place, nothing cut | ok |
| stack-2 | typical | `stack`, `stack` (setting) | Use the example as it is meant | it does what it says | ok |
| stack-3 | middle | `stack` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| stack-4 | edge [rtl] | `stack`, `stack` (setting) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| stack-5 | edge [forced-colors, keyboard-only, tab-back] | `stack` | Tab through the example in forced colors and back | every stop has an outline | ok |
| stack-6 | edge [zoom-200, large-font] | `stack` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| stack-7 | edge [double-click, rapid] | `stack` | Every button pressed twice at once | no error | ok |
| count-1 | typical | `count`, `maxCount` (setting), `notification.config(options)` (method) | Look at the example | every part in its place, nothing cut | ok |
| count-2 | typical | `count`, `maxCount` (setting), `notification.config(options)` (method) | Use the example as it is meant | it does what it says | ok |
| count-3 | middle | `count` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| count-4 | edge [rtl] | `count`, `maxCount` (setting), `notification.config(options)` (method) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| count-5 | edge [forced-colors, keyboard-only, tab-back] | `count` | Tab through the example in forced colors and back | every stop has an outline | ok |
| count-6 | edge [zoom-200, large-font] | `count` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| count-7 | edge [double-click, rapid] | `count` | Every button pressed twice at once | no error | ok |
| styling-1 | typical | `styling`, `class` (option), `style` (option), `classNames` (option), `styles` (option), `props` (option), `classNames` (setting), `styles` (setting) | Look at the example | every part in its place, nothing cut | ok |
| styling-2 | typical | `styling`, `class` (option), `style` (option), `classNames` (option), `styles` (option), `props` (option), `classNames` (setting), `styles` (setting) | Use the example as it is meant | it does what it says | ok |
| styling-3 | middle | `styling` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| styling-4 | edge [rtl] | `styling`, `class` (option), `style` (option), `classNames` (option), `styles` (option), `props` (option), `classNames` (setting), `styles` (setting) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| styling-5 | edge [forced-colors, keyboard-only, tab-back] | `styling` | Tab through the example in forced colors and back | every stop has an outline | ok |
| styling-6 | edge [zoom-200, large-font] | `styling` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| styling-7 | edge [double-click, rapid] | `styling` | Every button pressed twice at once | no error | ok |
| events-1 | typical | `events` | Look at the example | every part in its place, nothing cut | ok |
| events-2 | typical | `events` | Use the example as it is meant | it does what it says | ok |
| events-3 | middle | `events` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| events-4 | edge [rtl] | `events` | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| events-5 | edge [forced-colors, keyboard-only, tab-back] | `events` | Tab through the example in forced colors and back | every stop has an outline | ok |
| events-6 | edge [zoom-200, large-font] | `events` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| events-7 | edge [double-click, rapid] | `events` | Every button pressed twice at once | no error | ok |
| content-1 | typical | `content`, `title` (option), `description` (option) | Look at the example | every part in its place, nothing cut | ok |
| content-2 | typical | `content`, `title` (option), `description` (option) | Use the example as it is meant | it does what it says | ok |
| content-3 | middle | `content` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| content-4 | edge [rtl] | `content`, `title` (option), `description` (option) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| content-5 | edge [forced-colors, keyboard-only, tab-back] | `content` | Tab through the example in forced colors and back | every stop has an outline | ok |
| content-6 | edge [zoom-200, large-font] | `content` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| content-7 | edge [double-click, rapid] | `content` | Every button pressed twice at once | no error | ok |
| host-1 | typical | `host`, `placement` (setting), `bottom` (setting), `duration` (setting) | Look at the example | every part in its place, nothing cut | ok |
| host-2 | typical | `host`, `placement` (setting), `bottom` (setting), `duration` (setting) | Use the example as it is meant | it does what it says | ok |
| host-3 | middle | `host` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| host-4 | edge [rtl] | `host`, `placement` (setting), `bottom` (setting), `duration` (setting) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| host-5 | edge [forced-colors, keyboard-only, tab-back] | `host` | Tab through the example in forced colors and back | every stop has an outline | ok |
| host-6 | edge [zoom-200, large-font] | `host` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| host-7 | edge [double-click, rapid] | `host` | Every button pressed twice at once | no error | ok |
| destroy-1 | typical | `destroy`, `notification.destroy(key?)` (method) | Look at the example | every part in its place, nothing cut | ok |
| destroy-2 | typical | `destroy`, `notification.destroy(key?)` (method) | Use the example as it is meant | it does what it says | ok |
| destroy-3 | middle | `destroy` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| destroy-4 | edge [rtl] | `destroy`, `notification.destroy(key?)` (method) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| destroy-5 | edge [forced-colors, keyboard-only, tab-back] | `destroy` | Tab through the example in forced colors and back | every stop has an outline | ok |
| destroy-6 | edge [zoom-200, large-font] | `destroy` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| destroy-7 | edge [double-click, rapid] | `destroy` | Every button pressed twice at once | no error | ok |
| container-1 | typical | `container`, `container` (setting) | Look at the example | every part in its place, nothing cut | ok |
| container-2 | typical | `container`, `container` (setting) | Use the example as it is meant | it does what it says | ok |
| container-3 | middle | `container` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| container-4 | edge [rtl] | `container`, `container` (setting) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| container-5 | edge [forced-colors, keyboard-only, tab-back] | `container` | Tab through the example in forced colors and back | every stop has an outline | ok |
| container-6 | edge [zoom-200, large-font] | `container` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| container-7 | edge [double-click, rapid] | `container` | Every button pressed twice at once | no error | ok |
| o-title | edge [empty, only-spaces, long-text, no-spaces, rtl] | `title` (option) | Every text, a snippet, an empty one, a picture, numbers | they wrap on the screen, the close button keeps its place | ok |
| o-title-more | edge [emoji, zero, negative, huge, long-item, no-items] | `title` (option) | Every text, a snippet, an empty one, a picture, numbers (the rest) | they wrap on the screen, the close button keeps its place | ok |
| o-title-live | edge [live-change, rapid] | `title` (option) | Opened again five times under the same key with another value | one notice, with the last value | ok |
| o-description | edge [empty, only-spaces, long-text, no-spaces, rtl] | `description` (option) | Every text, a snippet, an empty one, a picture, numbers | they wrap on the screen, the close button keeps its place | ok |
| o-description-more | edge [emoji, zero, negative, huge, long-item, no-items] | `description` (option) | Every text, a snippet, an empty one, a picture, numbers (the rest) | they wrap on the screen, the close button keeps its place | ok |
| o-description-live | edge [live-change, rapid] | `description` (option) | Opened again five times under the same key with another value | one notice, with the last value | ok |
| o-actions | edge [empty, only-spaces, long-text, no-spaces, rtl] | `actions` (option) | Every text, a snippet, an empty one, a picture, numbers | they wrap on the screen, the close button keeps its place | ok |
| o-actions-more | edge [emoji, zero, negative, huge, long-item, no-items] | `actions` (option) | Every text, a snippet, an empty one, a picture, numbers (the rest) | they wrap on the screen, the close button keeps its place | ok |
| o-actions-live | edge [live-change, rapid] | `actions` (option) | Opened again five times under the same key with another value | one notice, with the last value | ok |
| o-icon | edge [empty, only-spaces, rtl, long-item, no-items] | `icon` (option) | An empty text, spaces, Hebrew, an empty snippet, a picture, none | the text keeps room | ok |
| o-icon-more | edge [wrong-value] | `icon` (option) | An empty text, spaces, Hebrew, an empty snippet, a picture, none (the rest) | the text keeps room | ok |
| o-icon-live | edge [live-change, rapid] | `icon` (option) | Opened again five times under the same key with another value | one notice, with the last value | ok |
| o-role | edge [wrong-value, empty] | `role` (option) | The values `'x'`, `''` | they wrap on the screen, the close button keeps its place | ok |
| o-role-live | edge [live-change, rapid] | `role` (option) | Opened again five times under the same key with another value | one notice, with the last value | ok |
| o-duration | edge [zero, negative, huge, wrong-value] | `duration` (option) | The values `0`, `-5`, `1000000`, `NaN`, `0.2` | they wrap on the screen, the close button keeps its place | ok |
| o-duration-live | edge [live-change, rapid] | `duration` (option) | Opened again five times under the same key with another value | one notice, with the last value | ok |
| o-key | edge [empty, only-spaces, long-text, rtl, zero] | `key` (option) | The values `''`, `'   '`, `LONG`, `'עוד'`, `0`, `-1`, `1000000` | they wrap on the screen, the close button keeps its place | ok |
| o-key-more | edge [negative, huge] | `key` (option) | The values `-1`, `1000000` | they wrap on the screen, the close button keeps its place | ok |
| o-key-live | edge [live-change, rapid] | `key` (option) | Opened again five times under the same key with another value | one notice, with the last value | ok |
| o-pauseonhover | edge [mid-animation] | `pauseOnHover` (option) | The values `true`, `false` | they wrap on the screen, the close button keeps its place | ok |
| o-pauseonhover-live | edge [live-change, rapid] | `pauseOnHover` (option) | Opened again five times under the same key with another value | one notice, with the last value | ok |
| o-closable | edge [wrong-value] | `closable` (option) | The values `true`, `false`, `null` | they wrap on the screen, the close button keeps its place | ok |
| o-closable-live | edge [live-change, rapid] | `closable` (option) | Opened again five times under the same key with another value | one notice, with the last value | ok |
| o-placement | edge [wrong-value] | `placement` (option) | The values `'x'`, `'top'`, `'bottomLeft'` | they wrap on the screen, the close button keeps its place | ok |
| o-placement-live | edge [live-change, rapid] | `placement` (option) | Opened again five times under the same key with another value | one notice, with the last value | ok |
| o-closeicon | edge [empty, only-spaces, rtl, long-item, no-items] | `closeIcon` (option) | An empty text, spaces, Hebrew, an empty snippet, a picture, none | they wrap on the screen, the close button keeps its place | ok |
| o-closeicon-more | edge [wrong-value] | `closeIcon` (option) | An empty text, spaces, Hebrew, an empty snippet, a picture, none (the rest) | they wrap on the screen, the close button keeps its place | ok |
| o-closeicon-live | edge [live-change, rapid] | `closeIcon` (option) | Opened again five times under the same key with another value | one notice, with the last value | ok |
| o-showprogress | edge [zero] | `showProgress` (option) | The values `true`, `false` | they wrap on the screen, the close button keeps its place | ok |
| o-showprogress-live | edge [live-change, rapid] | `showProgress` (option) | Opened again five times under the same key with another value | one notice, with the last value | ok |
| o-props | edge [empty, no-items] | `props` (option) | The values `{}`, `{ 'data-x': '' }`, `undefined` | they wrap on the screen, the close button keeps its place | ok |
| o-props-live | edge [live-change, rapid] | `props` (option) | Opened again five times under the same key with another value | one notice, with the last value | ok |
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
| s-bottom-zero | edge [zero] | `bottom` (setting) | `0` with 3 open | they can be read and closed, no error | ok |
| s-bottom-negative | edge [negative] | `bottom` (setting) | `-5` with 3 open | they can be read and closed, no error | ok |
| s-bottom-huge | edge [huge] | `bottom` (setting) | `1000000` with 3 open | they can be read and closed, no error | ok |
| s-bottom-nan | edge [wrong-value] | `bottom` (setting) | `NaN` with 3 open | they can be read and closed, no error | ok |
| s-bottom-empty | edge [empty] | `bottom` (setting) | `''` with 3 open | they can be read and closed, no error | ok |
| s-bottom-spaces | edge [only-spaces] | `bottom` (setting) | `'  '` with 3 open | they can be read and closed, no error | ok |
| s-bottom-long | edge [long-text] | `bottom` (setting) | `LONG` with 3 open | they can be read and closed, no error | ok |
| s-bottom-hebrew | edge [rtl] | `bottom` (setting) | `'rtl'` with 3 open | they can be read and closed, no error | ok |
| s-bottom-live | edge [live-change, rapid] | `bottom` (setting) | Changed five times while they are open | the last value, no error | ok |
| s-placement-x | edge [wrong-value] | `placement` (setting) | `'x'` with 3 open | they can be read and closed, no error | ok |
| s-placement-empty | edge [empty] | `placement` (setting) | `''` with 3 open | they can be read and closed, no error | ok |
| s-placement-live | edge [live-change, rapid] | `placement` (setting) | Changed five times while they are open | the last value, no error | ok |
| s-closeicon-empty | edge [empty] | `closeIcon` (setting) | `''` with 3 open | they can be read and closed, no error | ok |
| s-closeicon-spaces | edge [only-spaces] | `closeIcon` (setting) | `'  '` with 3 open | they can be read and closed, no error | ok |
| s-closeicon-hebrew | edge [rtl] | `closeIcon` (setting) | `'עוד'` with 3 open | they can be read and closed, no error | ok |
| s-closeicon-live | edge [live-change, rapid] | `closeIcon` (setting) | Changed five times while they are open | the last value, no error | ok |
| s-showprogress-zero | edge [zero] | `showProgress` (setting) | `true` with 3 open | they can be read and closed, no error | ok |
| s-showprogress-null | edge [wrong-value] | `showProgress` (setting) | `null` with 3 open | they can be read and closed, no error | ok |
| s-showprogress-live | edge [live-change, rapid] | `showProgress` (setting) | Changed five times while they are open | the last value, no error | ok |
| s-pauseonhover-null | edge [wrong-value] | `pauseOnHover` (setting) | `null` with 3 open | they can be read and closed, no error | ok |
| s-pauseonhover-off | edge [long-text] | `pauseOnHover` (setting) | `false` with 3 open | they can be read and closed, no error | ok |
| s-pauseonhover-live | edge [live-change, rapid] | `pauseOnHover` (setting) | Changed five times while they are open | the last value, no error | ok |
| m-0-wrong | edge [wrong-value, no-items] | `notification.open(options)` (method) | Called with nothing, with an unknown key or a second time | no error | ok |
| m-0-rapid | edge [rapid, many-items] | `notification.open(options)` (method) | Called many times at once | they can be read, no error | ok |
| m-1-wrong | edge [wrong-value, no-items] | `notification.info · success · error · warning(options)` (method) | Called with nothing, with an unknown key or a second time | no error | ok |
| m-1-rapid | edge [rapid, many-items] | `notification.info · success · error · warning(options)` (method) | Called many times at once | they can be read, no error | ok |
| m-2-wrong | edge [wrong-value, no-items] | `notification.destroy(key?)` (method) | Called with nothing, with an unknown key or a second time | no error | ok |
| m-2-rapid | edge [rapid, many-items] | `notification.destroy(key?)` (method) | Called many times at once | they can be read, no error | ok |
| m-3-wrong | edge [wrong-value, no-items] | `notification.config(options)` (method) | Called with nothing, with an unknown key or a second time | no error | ok |
| m-3-rapid | edge [rapid, many-items] | `notification.config(options)` (method) | Called many times at once | they can be read, no error | ok |
| o-role-usual | typical | `role` (option) | A notice with the role `alert` | the usual look | ok |
| s-usual | typical | `top` (setting) | The setting as it is meant | the notice stands 100 px from the top | ok |
| o-icon-long | edge [long-text] | `icon` (option) | A sentence where a drawing belongs | the notice comes and goes, no error (its look is left as it is) | ok |
| o-closeicon-long | edge [long-text] | `closeIcon` (option) | A sentence where a drawing belongs | the notice comes and goes, no error (its look is left as it is) | ok |
| s-closeicon-long | edge [long-text] | `closeIcon` (setting) | A sentence where a drawing belongs | the notice comes and goes, no error (its look is left as it is) | ok |
| s-stack-bottom | edge [many-items, long-text] | `stack` (setting) | Sixteen tall notices at the bottom, more than fit, the pointer on the pile | the pile opens at its end: the newest stays on the screen, under the pointer | ok |

<!-- three-views runs: basic-1=b1074dced100 basic-2=6810a378c0fe basic-3=9be46efcc733 basic-4=db3dfafd328c basic-5=dcd0f1ca71c1 basic-6=c877486f6af0 basic-7=e6481bb8ee09 types-1=5c861355dc70 types-2=16d04d1b7a9e types-3=77dab7f41b7c types-4=d0889fe03073 types-5=c00323f68e5a types-6=0f123fbd90db types-7=2273fc644abc placement-1=af4c9636be1b placement-2=0c45bd3de23b placement-3=3f7e9c16de77 placement-4=1899da5460d4 placement-5=19949f4ad465 placement-6=8b33e837c62e placement-7=85ea6ac0bd61 duration-1=df27f0e41701 duration-2=956dc2a84712 duration-3=65e0382e2a72 duration-4=1a037863ef36 duration-5=25fb257cb7de duration-6=0d0f6c677929 duration-7=e5c05ca7143d update-1=79bcf62c6e5a update-2=2cb27d2eacf8 update-3=92475eacc5b2 update-4=8a7ac64c2348 update-5=a8ee0df21156 update-6=31b219e2cdcf update-7=34a0a4a31ba2 actions-1=c10553a4fb96 actions-2=5cfda07aa294 actions-3=dcf94139f2fd actions-4=7fd7ded29b39 actions-5=bdc097090648 actions-6=f9bb57d00cc3 actions-7=df672d952381 icon-1=8c5f111ffef6 icon-2=20ee37231b84 icon-3=149e991ba1fb icon-4=55821a389d9c icon-5=b9b3489afe19 icon-6=d705131bb495 icon-7=bf187efaad39 close-1=5e835e75d786 close-2=03f023c8f36b close-3=3afa7b3d0902 close-4=398b45e664ad close-5=991bbe236006 close-6=5ce4107be506 close-7=231d4552bb49 progress-1=f53b5ba954b3 progress-2=18ebe253b200 progress-3=c0d94985a3c7 progress-4=98ff04de2677 progress-5=4992a8830485 progress-6=7447ed63f183 progress-7=667256b0fded pause-1=9c23cf6f34e7 pause-2=4b67f9ccd5a8 pause-3=bf450687f017 pause-4=65a2664f50b2 pause-5=f656738aa8af pause-6=990024f374eb pause-7=5c63c79bcf2d stack-1=7bbdfa36e5e0 stack-2=c29397612bcf stack-3=a8844ec34e53 stack-4=175bf738c799 stack-5=d05572413b98 stack-6=200b23636ec3 stack-7=b3c6c68603ca count-1=7d8a3fe58e31 count-2=cad5bfad0325 count-3=6f56ec174834 count-4=598ddd08cf73 count-5=c3024067beda count-6=85fba5a79ce0 count-7=5afa04dea812 styling-1=8b3ef310bba8 styling-2=dcbf58ff7905 styling-3=270351f7ee44 styling-4=d6c6c33b4b98 styling-5=7aa398f627d6 styling-6=d16fe6b7144a styling-7=069bd983aef6 events-1=06e12957c365 events-2=95238e29f19e events-3=136a7b081059 events-4=e9648e3880bb events-5=1ef4311763ad events-6=62302d54c5f3 events-7=b365446b1fca content-1=6d4169737885 content-2=18b40b511c84 content-3=c1fa6d244c4a content-4=c2f5094d231d content-5=436f691ae44b content-6=a71593c01f09 content-7=d099d75d08d7 host-1=15cbfa898f21 host-2=779872e9bdc8 host-3=54664e8b685d host-4=4f78d5214b59 host-5=c0b6ba9066ce host-6=62a36caf84cd host-7=6b2164bb165b destroy-1=ed5200acf506 destroy-2=3ba1345f6e5e destroy-3=a6cbb82e6eac destroy-4=502dc17b37d0 destroy-5=830e2d4a08b3 destroy-6=20112dd54822 destroy-7=2112088e23c9 container-1=bb193a37113b container-2=35d09803ba30 container-3=f87a04334c6e container-4=0596f2ec6003 container-5=2994bfb270d1 container-6=b9bc2e65e6cb container-7=ae0564ef6132 o-title=e0c8926348da o-title-more=63489508b80f o-title-live=24c3198910e1 o-description=85275dc54713 o-description-more=31d62a4faff0 o-description-live=52c524840dc0 o-actions=a691a98f6d89 o-actions-more=1330fd9c6c2c o-actions-live=052ab454afad o-icon=c0ace2a6de59 o-icon-more=1d7fbc43a41a o-icon-live=f7113a10cc13 o-role=5ffa2e105576 o-role-live=285043177046 o-duration=85b8afc2ea8c o-duration-live=9233170a939a o-key=8e017c8025d0 o-key-more=a52ad9af5234 o-key-live=93020d66a762 o-pauseonhover=2cbf528c9288 o-pauseonhover-live=36b2d033180b o-closable=fa4d9941e880 o-closable-live=39b5c6802b6b o-placement=f846067ea399 o-placement-live=95118a985ab5 o-closeicon=9e2c4bdc056b o-closeicon-more=3095571fcfeb o-closeicon-live=c3171c8d7e11 o-showprogress=1971890bdb33 o-showprogress-live=2afcda021c63 o-props=9bbe45063364 o-props-live=33fe179bf634 o-style=168d634104b0 o-style-live=ba3045d4b5bd o-classnames=2adff3848950 o-classnames-live=04244edf08b9 o-styles=d82ca14975da o-styles-live=9bd4a414845a s-top-zero=524f1a7f9908 s-top-negative=2d7bee1a5969 s-top-huge=de8c7969d3aa s-top-nan=2d8369d2a862 s-top-empty=d035f9e3f0b9 s-top-spaces=37abb023aeeb s-top-long=7c5459202dee s-top-hebrew=b81506052a32 s-top-live=0ce14aade90c s-duration-zero=7c9f1f94682a s-duration-negative=8cea1c3fbb6c s-duration-huge=1ad3d4017668 s-duration-nan=749ad9e2cb25 s-duration-live=687317d10ad9 s-maxcount-zero=ad863830d630 s-maxcount-negative=79195f47035d s-maxcount-huge=1cb71bffb886 s-maxcount-nan=cb461d3b3d4a s-maxcount-part=33d3fd542da6 s-maxcount-live=e265b8934a48 s-container-null=a28c1a74beac s-container-none=e1c1e820f250 s-container-live=944d13798a0f s-closable-null=55deae3c7b13 s-closable-long=0ee03d26a4e5 s-closable-live=d6e5aa7b3465 s-classnames-empty=30ae12b8cbdf s-classnames-unknown=6c3b79893895 s-classnames-live=0e74f23d32d3 s-styles-large=ad722be62dea s-styles-unknown=cfc4c0a16100 s-styles-live=db0d61d658f0 s-stack-empty=b094f141a006 s-stack-zero=47f4b3c86504 s-stack-negative=416881e256e8 s-stack-many=a90776907272 s-stack-live=d46394a95267 s-bottom-zero=52e7065d5031 s-bottom-negative=42742c09d0c8 s-bottom-huge=61e0192317eb s-bottom-nan=69ca4d3438e5 s-bottom-empty=38770536bbb4 s-bottom-spaces=0e1205d06f16 s-bottom-long=d494cdd1c2a5 s-bottom-hebrew=684f1f3d71c8 s-bottom-live=f1dd7c6cba4f s-placement-x=a2914bbfd62f s-placement-empty=555c4b30d31c s-placement-live=afa1dacdbfef s-closeicon-empty=81c01584af04 s-closeicon-spaces=f9632dc0d22f s-closeicon-hebrew=6facf29ebabe s-closeicon-live=c0698432d426 s-showprogress-zero=fd18f7283adc s-showprogress-null=ec5ea60b9f73 s-showprogress-live=dec228922818 s-pauseonhover-null=cb204bdfe6cb s-pauseonhover-off=0f762c498b42 s-pauseonhover-live=00c14477abd5 m-0-wrong=6862f344c403 m-0-rapid=ac70ae7960a4 m-1-wrong=d9950ba9cb6d m-1-rapid=9172cddb3a6f m-2-wrong=000c4d4083cd m-2-rapid=0be04fbd8cd6 m-3-wrong=4efc0c719790 m-3-rapid=c875424c5f9e o-role-usual=8c48df01907b s-usual=c56c4ae09d51 o-icon-long=b297d3bf3cad o-closeicon-long=3e228853d8e5 s-closeicon-long=80656829092c s-stack-bottom=b200498eb186 -->
