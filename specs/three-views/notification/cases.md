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

<!-- three-views runs: basic-1=af6febbe15ad basic-2=2d9bff1e3ffd basic-3=a9bde3c3e4c0 basic-4=1f3e01c2cce5 basic-5=a3603135c92b basic-6=b946a9e8d393 basic-7=f0ea9d7c0c91 types-1=25b8c380406b types-2=87baa51b3bc3 types-3=5daf2431bfd5 types-4=a45f394097fa types-5=39373df330e6 types-6=148895837f57 types-7=30d2b6c9cda2 placement-1=ae7291b02f30 placement-2=9252511cc219 placement-3=5a0fa1f78ff4 placement-4=f9c865d7c187 placement-5=1811de569c32 placement-6=2e3ef4ef8825 placement-7=d979f21cac31 duration-1=2828b3c5e096 duration-2=71e66a1ac5d1 duration-3=48d6e2846b1f duration-4=650d5ae404ad duration-5=462ae28d397b duration-6=8453fc8b9a03 duration-7=e57ad0ff3d6c update-1=651550deee44 update-2=785e00be2d13 update-3=66adade855b0 update-4=3c5f06325d72 update-5=19acd91f6a14 update-6=95d6c2b84ced update-7=380b08d8e5bc actions-1=57ecb3cfe2a8 actions-2=1a5094dc67e6 actions-3=6525b6c50b26 actions-4=2010829a2dcc actions-5=429adfbedb64 actions-6=01dea79f9fca actions-7=d828ed0f8323 icon-1=d6bcc5641b30 icon-2=b69686fe4fa9 icon-3=64460c843c74 icon-4=7bf1ed216deb icon-5=8c6e621000ac icon-6=9b593667c7f6 icon-7=ac2a820ad95b close-1=ef7e0ceefd51 close-2=771f523b9227 close-3=00537c003745 close-4=d5f85b07acb9 close-5=585ee1c1329f close-6=c42203e903d2 close-7=daefa996c1b9 progress-1=789f0d8486d8 progress-2=b6dbc1b2a4d1 progress-3=3841308bc2b5 progress-4=816ecdcf9362 progress-5=2a7bf9849c6b progress-6=5e73bd95e4be progress-7=caa21183d37e pause-1=2acfd7fcc765 pause-2=36900fb3c5aa pause-3=0d4f9850d16c pause-4=361e6bb711f4 pause-5=2f07fa9c0071 pause-6=fdedc50ff570 pause-7=62e2e5d29017 stack-1=ef8b4595bdca stack-2=dbfcf71505ba stack-3=556e62fadc51 stack-4=17c3835b7c87 stack-5=568c16020bdf stack-6=26df3476d6b0 stack-7=3353f18aec21 count-1=3a259c84dd71 count-2=9adbde353e80 count-3=4af581aca3fb count-4=436f323e20f7 count-5=25df435e0b7d count-6=54d8edf99b5c count-7=7519b09b264a styling-1=3d69d748874e styling-2=771bbca2779c styling-3=5355f155895b styling-4=ec5fa0cb3783 styling-5=27cddc332c2b styling-6=585cee8e4f6a styling-7=750bafe58999 events-1=0a828f75dabb events-2=76740d9a29ea events-3=b78b7c8c662b events-4=f46c15ed1ce9 events-5=eb0314d28ba8 events-6=c282738e40cf events-7=594fc54ee84e content-1=4965d1b866ba content-2=932eafa88684 content-3=81dff06a7e57 content-4=253763acfe4a content-5=2c4afcd6b065 content-6=f2074287f599 content-7=85512ee8f125 host-1=5e8f43231dee host-2=64836a37f7e6 host-3=2528de3e0619 host-4=2600b030b02c host-5=6d79d58bc3ca host-6=ef5432ed364f host-7=c8e8b4ccab36 destroy-1=e46fbcfcf906 destroy-2=b4aa8ae6cdc2 destroy-3=70ce5f9a1504 destroy-4=7d7a9c8c6ca4 destroy-5=50c38d804d48 destroy-6=b422a2fc2f36 destroy-7=6d47bcd4f218 container-1=07e9e95a82ed container-2=10cf01bb9ef5 container-3=c6b6d19160d0 container-4=73d9051095db container-5=7b14f75f87da container-6=961846003658 container-7=4b40817dd21d o-title=7dfd26f90bfd o-title-more=40235efa855a o-title-live=23d61198c7a7 o-description=10b60bf84bc1 o-description-more=36a163465a90 o-description-live=94b4430fe69a o-actions=4cb382878896 o-actions-more=b267af2b0db2 o-actions-live=a2f845c11dec o-icon=972d6f6101ac o-icon-more=2f7278a67320 o-icon-live=48bfea8e1639 o-role=eeb5fbae3af1 o-role-live=779b1d7546f0 o-duration=888d316c4b9e o-duration-live=2265e4e59693 o-key=96b7cac3fc23 o-key-more=40acd0403d20 o-key-live=20cfce2f6d68 o-pauseonhover=05a2e7316a98 o-pauseonhover-live=4e15df2acacb o-closable=41f894a00773 o-closable-live=138531659531 o-placement=4733d2b1d4c3 o-placement-live=f237dc66789d o-closeicon=ebbd7a3db80b o-closeicon-more=136a7bb2b876 o-closeicon-live=23019712fa09 o-showprogress=07cd35fd454c o-showprogress-live=e7575a0bc40e o-props=ec0c29d92d94 o-props-live=00e7fdcfc3d1 o-style=ad389430709a o-style-live=1b826ce7317b o-classnames=ac6650ef472a o-classnames-live=342cb03cda34 o-styles=6e1b40cc8158 o-styles-live=52bed5901176 s-top-zero=30cf4bb3b38e s-top-negative=e7daf65d128e s-top-huge=fb8b560853cf s-top-nan=de6a57b9f5a8 s-top-empty=7251296c5031 s-top-spaces=99218bf06c45 s-top-long=66265a69e138 s-top-hebrew=044a9d6aa5b4 s-top-live=3601d867a4d9 s-duration-zero=6e3fb3a4a2f1 s-duration-negative=c050ab487242 s-duration-huge=3e4d80f8ed6c s-duration-nan=dd23334203fa s-duration-live=33a100a56302 s-maxcount-zero=7c7561406201 s-maxcount-negative=508b99a109e0 s-maxcount-huge=c54b85e0b307 s-maxcount-nan=c0db2c79c01c s-maxcount-part=607b4b57be49 s-maxcount-live=62cdd0a10233 s-container-null=1d11f5800fad s-container-none=7a7deee505e2 s-container-live=fbd3eaa1397e s-closable-null=e8d02f34d06a s-closable-long=13442218ddaf s-closable-live=82aaefedbeeb s-classnames-empty=1b9ccd31a17e s-classnames-unknown=3d5d3ca465c1 s-classnames-live=2247b872f298 s-styles-large=803aece67d02 s-styles-unknown=ef598ea1de0b s-styles-live=e2e35e039bed s-stack-empty=082207155811 s-stack-zero=5ebaa99036b0 s-stack-negative=49240e1b331d s-stack-many=346982017a55 s-stack-live=a60d79f5fb47 s-bottom-zero=8e8058410db9 s-bottom-negative=58dbb436fbc2 s-bottom-huge=faccf089a67a s-bottom-nan=032dc44d533a s-bottom-empty=f4a6663f2e86 s-bottom-spaces=05ae19777c1a s-bottom-long=4cb029a345eb s-bottom-hebrew=ca4a038956f3 s-bottom-live=cb68da2115ff s-placement-x=346b31008917 s-placement-empty=0464035a6bb7 s-placement-live=4b41dcf310ea s-closeicon-empty=792f03559ff7 s-closeicon-spaces=ad227e1617c5 s-closeicon-hebrew=dd2be37ef949 s-closeicon-live=9314cca38bda s-showprogress-zero=cf91352c1af2 s-showprogress-null=ea33ca9ea174 s-showprogress-live=595777293b1b s-pauseonhover-null=630970cc95fb s-pauseonhover-off=729d1b5435ad s-pauseonhover-live=0042ea7ee58d m-0-wrong=5d4d0c591098 m-0-rapid=0177e9477839 m-1-wrong=e4f47d7b775a m-1-rapid=bda52741a184 m-2-wrong=1da9242e93d6 m-2-rapid=9933ca7375d7 m-3-wrong=bbe43209a279 m-3-rapid=a8652e6dc16f o-role-usual=9e63b2cc0014 s-usual=8e5ce6514f16 o-icon-long=31a61b38fb92 o-closeicon-long=b9d46d4992a6 s-closeicon-long=c14008cc356d s-stack-bottom=10ea119753a9 -->
