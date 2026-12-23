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

<!-- three-views runs: basic-1=fb9cba2c6e3d basic-2=4465f687c364 basic-3=f17012c37bc2 basic-4=b04acc686231 basic-5=b4c8e46d6286 basic-6=d62c50e4a620 basic-7=54c76c626bc9 types-1=375edd4d499b types-2=8148fd8fa86f types-3=3a242dec7c5c types-4=8db41f31201f types-5=ba0876d89f77 types-6=24f860a9b8dc types-7=7ce41031b755 placement-1=48746f67035b placement-2=05513c62ddab placement-3=d9e38e04dc03 placement-4=417900dedde8 placement-5=bde57b1213d9 placement-6=cb8bd7a525d4 placement-7=6f8df533b4f4 duration-1=311080284eb8 duration-2=d0f810dc0252 duration-3=31285e675c12 duration-4=010ee040a01e duration-5=78279adbf7f8 duration-6=e9c534cf3f7c duration-7=f0e576261ba7 update-1=db3b5dbe8747 update-2=2365ec164e86 update-3=f800fda511c6 update-4=ed311f62dae2 update-5=5121491fbf7f update-6=3e384bc3ada0 update-7=279d110dfc7e actions-1=bddd979e8341 actions-2=5ab58a1ae339 actions-3=306bb69102d5 actions-4=03a6cacde314 actions-5=6a43bd9d0283 actions-6=e243330da1ed actions-7=031917d4e3b0 icon-1=69ec801d6bc5 icon-2=3996bdc37677 icon-3=2246f06c0774 icon-4=90dafce6d379 icon-5=705dc613ec91 icon-6=a54c0ad2767b icon-7=acf761410dd9 close-1=4f7e81de80a3 close-2=3d7080b1817c close-3=28b10ddcbcf3 close-4=c8a3bf71ad7d close-5=9e819355ab6a close-6=22a322c93890 close-7=e2186a882359 progress-1=e1de4fbed400 progress-2=1cdebfcd57fd progress-3=c97000bf34e9 progress-4=9d263981d657 progress-5=2b4053531127 progress-6=827516f0bafd progress-7=bb595cf1876c pause-1=11ff4ef33a56 pause-2=aa3fd220827f pause-3=e3718175acad pause-4=aaf9aa1e5e42 pause-5=cd1fda7032e9 pause-6=6329dd41d4b6 pause-7=0a113092c38f stack-1=11c87672f2d6 stack-2=afb2c3e54e5b stack-3=d83a8f603bd7 stack-4=2b2a1493c4c1 stack-5=9c379e252513 stack-6=73e358b35b69 stack-7=580099a6a26a count-1=2e8773515bdf count-2=2b5b851d45f8 count-3=f0c7fcaa756d count-4=a7be45efd812 count-5=86da5eb9cb1d count-6=8a09eadd8d08 count-7=a449d96a4c7b styling-1=e2e5cef9f287 styling-2=9b149563a712 styling-3=f6c441598045 styling-4=3da2a81ba72f styling-5=ab79db090c18 styling-6=0b8654b51d5d styling-7=4b16b8337f23 events-1=8f1f8ab7ea26 events-2=06723cbda93c events-3=048c18662f65 events-4=f8e8501f867d events-5=df2c286d5ee1 events-6=debe58c6027b events-7=2e2010e8fbfd content-1=1f9b09ba67b3 content-2=a28355194cdf content-3=16f75354467a content-4=be793adc85a6 content-5=44e0da068f09 content-6=b2d81891fe07 content-7=c889fac47998 host-1=87f68f560afd host-2=a5f0d8a6f69a host-3=cfed1e4c6cb2 host-4=11a4a57f88d0 host-5=93b0b9c35b53 host-6=363d9d821aa9 host-7=5fee9555bedc destroy-1=bd8caa672897 destroy-2=c552459a7589 destroy-3=cf6e4bffc5ce destroy-4=4d498b6d53fc destroy-5=477d0c5bacd5 destroy-6=6044d34c350b destroy-7=ed3337aa18bf container-1=1489a4f7c1e9 container-2=9de37f0b3696 container-3=2c816af85928 container-4=6f0e4d19cffe container-5=de0bf517d86c container-6=22021ba6367f container-7=55afc8c8cb84 o-title=7baaee9c22bc o-title-more=9ee1a9be26ff o-title-live=0d85aa435936 o-description=0f0b86654dcb o-description-more=5771078ca4d0 o-description-live=b314ca638809 o-actions=4cc583f22c51 o-actions-more=176369c0d85e o-actions-live=49635b22a165 o-icon=0795b620f464 o-icon-more=b22457ae4066 o-icon-live=ff116eeef091 o-role=38051ab43d6d o-role-live=e5b9fbb18ee8 o-duration=4dd05391698a o-duration-live=47d5ba951bf0 o-key=3104b4a78e6a o-key-more=cd233fc325a7 o-key-live=28e8b005aa9c o-pauseonhover=41ddd174584d o-pauseonhover-live=e9320035ebb3 o-closable=67130e2b34b3 o-closable-live=35fbb6aee91a o-placement=5655dc160991 o-placement-live=8cb930930e00 o-closeicon=cfbf97ae2b0c o-closeicon-more=3f0c30421db3 o-closeicon-live=a2e4e33852d6 o-showprogress=98780e08660d o-showprogress-live=780d2e251f2c o-props=2eae67adbeda o-props-live=b82c3299a030 o-style=d289737b9d76 o-style-live=68c2b34490aa o-classnames=0d08e4344d4e o-classnames-live=075fdbe24dd0 o-styles=6781f5bc2acf o-styles-live=68e7cbe2d321 s-top-zero=8e607f43a21e s-top-negative=b0a860c2e3d8 s-top-huge=e41fbd03629b s-top-nan=dc0bbea88124 s-top-empty=c133108b9f27 s-top-spaces=9f84420da64f s-top-long=3806d93e71d0 s-top-hebrew=c7003e5d64ce s-top-live=74e78fe0b973 s-duration-zero=8e9817ef20a0 s-duration-negative=55b903bdec15 s-duration-huge=7ebe8fe3e741 s-duration-nan=f8bdcbe1ca14 s-duration-live=dfbbdee957c4 s-maxcount-zero=ffbee7b67dab s-maxcount-negative=37112199c281 s-maxcount-huge=de7f96570eb9 s-maxcount-nan=77c90202703c s-maxcount-part=ea8a3da9fee6 s-maxcount-live=22e46bec3af8 s-container-null=325856dcc50a s-container-none=d2184aa9d962 s-container-live=ef0c7d9f4d34 s-closable-null=3b6e54e3f761 s-closable-long=4a2da7960c5b s-closable-live=d19f921cfaf8 s-classnames-empty=127f72e56868 s-classnames-unknown=d06e598d6389 s-classnames-live=4f9de059d04f s-styles-large=b8d85eed4c22 s-styles-unknown=bc723d9713ea s-styles-live=f2b09f783d93 s-stack-empty=dcdf9203e9bf s-stack-zero=58a0fa00c42a s-stack-negative=bdccf25a4ee5 s-stack-many=e190967a3991 s-stack-live=ff61e3cb2e01 s-bottom-zero=19b150baaa74 s-bottom-negative=cd5bee7f6316 s-bottom-huge=a21833d156d4 s-bottom-nan=b53f38d4ad9b s-bottom-empty=9519ac19d2ee s-bottom-spaces=3233624c2dad s-bottom-long=755f6060b24b s-bottom-hebrew=ec291739779d s-bottom-live=f0bbe92bc799 s-placement-x=26d2e9e7c9ac s-placement-empty=6a3aa01b7a7c s-placement-live=aa49ee411cc8 s-closeicon-empty=124dd50fe23b s-closeicon-spaces=0b24565d23d4 s-closeicon-hebrew=53329e4b9f01 s-closeicon-live=0dd003072c06 s-showprogress-zero=d49653ca858d s-showprogress-null=0949bbb3e089 s-showprogress-live=3d04cc95c73a s-pauseonhover-null=06619815e6ea s-pauseonhover-off=f1d302a17bc3 s-pauseonhover-live=831f44a96804 m-0-wrong=6e50c98b1f17 m-0-rapid=a4a09a38f64c m-1-wrong=98da31d75dce m-1-rapid=c720b88cb5d5 m-2-wrong=7ad9b8f136e6 m-2-rapid=82c678200384 m-3-wrong=84b970218a72 m-3-rapid=7a89b11755b0 o-role-usual=306dd898420f s-usual=ad0d0b532be9 o-icon-long=21ee4cd1a4b5 o-closeicon-long=7e95ccb441ea s-closeicon-long=3efcd25859ee -->
