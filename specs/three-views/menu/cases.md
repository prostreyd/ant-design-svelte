# Three views: Menu, scenarios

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

| Id | Level | Covers | Case | Expected | Result | Place |
| --- | --- | --- | --- | --- | --- | --- |
| horizontal-1 | typical | `horizontal`, `items` (api), `mode` (api), `selectedKeys` (api), `overflowLabel` (api), `label` (item), `icon` (item), `disabled` (item), `label` (submenu), `icon` (submenu), `children` (submenu), `label` (group), `children` (group) | Look at the example | 2 menu(s), nothing cut or overlapping | ok |
| horizontal-2 | typical | `horizontal`, `items` (api), `mode` (api), `selectedKeys` (api), `overflowLabel` (api), `label` (item), `icon` (item), `disabled` (item), `label` (submenu), `icon` (submenu), `children` (submenu), `label` (group), `children` (group) | Use the example as it is meant: press the rows, open what opens | the choice and what is open follow, everything is on the screen | ok |
| horizontal-3 | middle | `horizontal` | Change the theme of the site after the example was used | every part takes the colors of the other theme | ok |
| horizontal-4 | edge [rtl] | `horizontal`, `items` (api), `mode` (api), `selectedKeys` (api), `overflowLabel` (api), `label` (item), `icon` (item), `disabled` (item), `label` (submenu), `icon` (submenu), `children` (submenu), `label` (group), `children` (group) | The example in `dir="rtl"`, used | the popups open to the other side and stay on the screen | ok |
| horizontal-5 | edge [forced-colors, keyboard-only, tab-back] | `horizontal` | Tab through the example in forced colors, the arrow keys in each menu, then back | each menu is one stop with an outline, the arrows move, the way back ends where it began | ok |
| horizontal-6 | edge [zoom-200, large-font] | `horizontal` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut or overlapping | ok |
| horizontal-7 | edge [double-click, rapid] | `horizontal` | Every row of every menu pressed twice | no error, no row leaves its menu | ok |
| inline-1 | typical | `inline`, `openKeys` (api), `selectedKeys` (api), `inlineIndent` (api), `label` (submenu), `icon` (submenu), `children` (submenu) | Look at the example | 2 menu(s), nothing cut or overlapping | ok |
| inline-2 | typical | `inline`, `openKeys` (api), `selectedKeys` (api), `inlineIndent` (api), `label` (submenu), `icon` (submenu), `children` (submenu) | Use the example as it is meant: press the rows, open what opens | the choice and what is open follow, everything is on the screen | ok |
| inline-3 | middle | `inline` | Change the theme of the site after the example was used | every part takes the colors of the other theme | ok |
| inline-4 | edge [rtl] | `inline`, `openKeys` (api), `selectedKeys` (api), `inlineIndent` (api), `label` (submenu), `icon` (submenu), `children` (submenu) | The example in `dir="rtl"`, used | the popups open to the other side and stay on the screen | ok |
| inline-5 | edge [forced-colors, keyboard-only, tab-back] | `inline` | Tab through the example in forced colors, the arrow keys in each menu, then back | each menu is one stop with an outline, the arrows move, the way back ends where it began | ok |
| inline-6 | edge [zoom-200, large-font] | `inline` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut or overlapping | ok |
| inline-7 | edge [double-click, rapid] | `inline` | Every row of every menu pressed twice | no error, no row leaves its menu | ok |
| collapsed-1 | typical | `collapsed`, `inlineCollapsed` (api), `tooltip` (api), `title` (item) | Look at the example | 3 menu(s), nothing cut or overlapping | ok |
| collapsed-2 | typical | `collapsed`, `inlineCollapsed` (api), `tooltip` (api), `title` (item) | Use the example as it is meant: press the rows, open what opens | the choice and what is open follow, everything is on the screen | ok |
| collapsed-3 | middle | `collapsed` | Change the theme of the site after the example was used | every part takes the colors of the other theme | ok |
| collapsed-4 | edge [rtl] | `collapsed`, `inlineCollapsed` (api), `tooltip` (api), `title` (item) | The example in `dir="rtl"`, used | the popups open to the other side and stay on the screen | ok |
| collapsed-5 | edge [forced-colors, keyboard-only, tab-back] | `collapsed` | Tab through the example in forced colors, the arrow keys in each menu, then back | each menu is one stop with an outline, the arrows move, the way back ends where it began | ok |
| collapsed-6 | edge [zoom-200, large-font] | `collapsed` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut or overlapping | ok |
| collapsed-7 | edge [double-click, rapid] | `collapsed` | Every row of every menu pressed twice | no error, no row leaves its menu | ok |
| vertical-1 | typical | `vertical`, `subMenuOpenDelay` (api), `subMenuCloseDelay` (api), `triggerSubMenuAction` (api), `popupOffset` (submenu) | Look at the example | 2 menu(s), nothing cut or overlapping | ok |
| vertical-2 | typical | `vertical`, `subMenuOpenDelay` (api), `subMenuCloseDelay` (api), `triggerSubMenuAction` (api), `popupOffset` (submenu) | Use the example as it is meant: press the rows, open what opens | the choice and what is open follow, everything is on the screen | ok |
| vertical-3 | middle | `vertical` | Change the theme of the site after the example was used | every part takes the colors of the other theme | ok |
| vertical-4 | edge [rtl] | `vertical`, `subMenuOpenDelay` (api), `subMenuCloseDelay` (api), `triggerSubMenuAction` (api), `popupOffset` (submenu) | The example in `dir="rtl"`, used | the popups open to the other side and stay on the screen | ok |
| vertical-5 | edge [forced-colors, keyboard-only, tab-back] | `vertical` | Tab through the example in forced colors, the arrow keys in each menu, then back | each menu is one stop with an outline, the arrows move, the way back ends where it began | ok |
| vertical-6 | edge [zoom-200, large-font] | `vertical` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut or overlapping | ok |
| vertical-7 | edge [double-click, rapid] | `vertical` | Every row of every menu pressed twice | no error, no row leaves its menu | ok |
| theme-1 | typical | `theme`, `theme` (api), `theme` (submenu), `danger` (item), `disabled` (item) | Look at the example | 3 menu(s), nothing cut or overlapping | ok |
| theme-2 | typical | `theme`, `theme` (api), `theme` (submenu), `danger` (item), `disabled` (item) | Use the example as it is meant: press the rows, open what opens | the choice and what is open follow, everything is on the screen | ok |
| theme-3 | middle | `theme` | Change the theme of the site after the example was used | every part takes the colors of the other theme | ok |
| theme-4 | edge [rtl] | `theme`, `theme` (api), `theme` (submenu), `danger` (item), `disabled` (item) | The example in `dir="rtl"`, used | the popups open to the other side and stay on the screen | ok |
| theme-5 | edge [forced-colors, keyboard-only, tab-back] | `theme` | Tab through the example in forced colors, the arrow keys in each menu, then back | each menu is one stop with an outline, the arrows move, the way back ends where it began | ok |
| theme-6 | edge [zoom-200, large-font] | `theme` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut or overlapping | ok |
| theme-7 | edge [double-click, rapid] | `theme` | Every row of every menu pressed twice | no error, no row leaves its menu | ok |
| selection-1 | typical | `selection`, `multiple` (api), `selectable` (api), `selectedKeys` (api) | Look at the example | 3 menu(s), nothing cut or overlapping | ok |
| selection-2 | typical | `selection`, `multiple` (api), `selectable` (api), `selectedKeys` (api) | Use the example as it is meant: press the rows, open what opens | the choice and what is open follow, everything is on the screen | ok |
| selection-3 | middle | `selection` | Change the theme of the site after the example was used | every part takes the colors of the other theme | ok |
| selection-4 | edge [rtl] | `selection`, `multiple` (api), `selectable` (api), `selectedKeys` (api) | The example in `dir="rtl"`, used | the popups open to the other side and stay on the screen | ok |
| selection-5 | edge [forced-colors, keyboard-only, tab-back] | `selection` | Tab through the example in forced colors, the arrow keys in each menu, then back | each menu is one stop with an outline, the arrows move, the way back ends where it began | ok |
| selection-6 | edge [zoom-200, large-font] | `selection` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut or overlapping | ok |
| selection-7 | edge [double-click, rapid] | `selection` | Every row of every menu pressed twice | no error, no row leaves its menu | ok |
| control-1 | typical | `control`, `openKeys` (api) | Look at the example | 1 menu(s), nothing cut or overlapping | ok |
| control-2 | typical | `control`, `openKeys` (api) | Use the example as it is meant: press the rows, open what opens | the choice and what is open follow, everything is on the screen | ok |
| control-3 | middle | `control` | Change the theme of the site after the example was used | every part takes the colors of the other theme | ok |
| control-4 | edge [rtl] | `control`, `openKeys` (api) | The example in `dir="rtl"`, used | the popups open to the other side and stay on the screen | ok |
| control-5 | edge [forced-colors, keyboard-only, tab-back] | `control` | Tab through the example in forced colors, the arrow keys in each menu, then back | each menu is one stop with an outline, the arrows move, the way back ends where it began | ok |
| control-6 | edge [zoom-200, large-font] | `control` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut or overlapping | ok |
| control-7 | edge [double-click, rapid] | `control` | Every row of every menu pressed twice | no error, no row leaves its menu | ok |
| items-1 | typical | `items`, `label` (item), `icon` (item), `title` (item), `extra` (item), `disabled` (item), `danger` (item), `href` (item), `label` (group), `children` (group), `dashed` (divider) | Look at the example | 1 menu(s), nothing cut or overlapping | ok |
| items-2 | typical | `items`, `label` (item), `icon` (item), `title` (item), `extra` (item), `disabled` (item), `danger` (item), `href` (item), `label` (group), `children` (group), `dashed` (divider) | Use the example as it is meant: press the rows, open what opens | the choice and what is open follow, everything is on the screen | ok |
| items-3 | middle | `items` | Change the theme of the site after the example was used | every part takes the colors of the other theme | ok |
| items-4 | edge [rtl] | `items`, `label` (item), `icon` (item), `title` (item), `extra` (item), `disabled` (item), `danger` (item), `href` (item), `label` (group), `children` (group), `dashed` (divider) | The example in `dir="rtl"`, used | the popups open to the other side and stay on the screen | ok |
| items-5 | edge [forced-colors, keyboard-only, tab-back] | `items` | Tab through the example in forced colors, the arrow keys in each menu, then back | each menu is one stop with an outline, the arrows move, the way back ends where it began | ok |
| items-6 | edge [zoom-200, large-font] | `items` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut or overlapping | ok |
| items-7 | edge [double-click, rapid] | `items` | Every row of every menu pressed twice | no error, no row leaves its menu | ok |
| content-1 | typical | `content`, `expandIcon` (api), `overflowedIndicator` (api), `overflowLabel` (api), `label` (submenu), `icon` (item) | Look at the example | 2 menu(s), nothing cut or overlapping | ok |
| content-2 | typical | `content`, `expandIcon` (api), `overflowedIndicator` (api), `overflowLabel` (api), `label` (submenu), `icon` (item) | Use the example as it is meant: press the rows, open what opens | the choice and what is open follow, everything is on the screen | ok |
| content-3 | middle | `content` | Change the theme of the site after the example was used | every part takes the colors of the other theme | ok |
| content-4 | edge [rtl] | `content`, `expandIcon` (api), `overflowedIndicator` (api), `overflowLabel` (api), `label` (submenu), `icon` (item) | The example in `dir="rtl"`, used | the popups open to the other side and stay on the screen | ok |
| content-5 | edge [forced-colors, keyboard-only, tab-back] | `content` | Tab through the example in forced colors, the arrow keys in each menu, then back | each menu is one stop with an outline, the arrows move, the way back ends where it began | ok |
| content-6 | edge [zoom-200, large-font] | `content` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut or overlapping | ok |
| content-7 | edge [double-click, rapid] | `content` | Every row of every menu pressed twice | no error, no row leaves its menu | ok |
| switch-1 | typical | `switch`, `mode` (api), `theme` (api) | Look at the example | 1 menu(s), nothing cut or overlapping | ok |
| switch-2 | typical | `switch`, `mode` (api), `theme` (api) | Use the example as it is meant: press the rows, open what opens | the choice and what is open follow, everything is on the screen | ok |
| switch-3 | middle | `switch` | Change the theme of the site after the example was used | every part takes the colors of the other theme | ok |
| switch-4 | edge [rtl] | `switch`, `mode` (api), `theme` (api) | The example in `dir="rtl"`, used | the popups open to the other side and stay on the screen | ok |
| switch-5 | edge [forced-colors, keyboard-only, tab-back] | `switch` | Tab through the example in forced colors, the arrow keys in each menu, then back | each menu is one stop with an outline, the arrows move, the way back ends where it began | ok |
| switch-6 | edge [zoom-200, large-font] | `switch` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut or overlapping | ok |
| switch-7 | edge [double-click, rapid] | `switch` | Every row of every menu pressed twice | no error, no row leaves its menu | ok |
| force-1 | typical | `force`, `forceSubMenuRender` (api) | Look at the example | 2 menu(s), nothing cut or overlapping | ok |
| force-2 | typical | `force`, `forceSubMenuRender` (api) | Use the example as it is meant: press the rows, open what opens | the choice and what is open follow, everything is on the screen | ok |
| force-3 | middle | `force` | Change the theme of the site after the example was used | every part takes the colors of the other theme | ok |
| force-4 | edge [rtl] | `force`, `forceSubMenuRender` (api) | The example in `dir="rtl"`, used | the popups open to the other side and stay on the screen | ok |
| force-5 | edge [forced-colors, keyboard-only, tab-back] | `force` | Tab through the example in forced colors, the arrow keys in each menu, then back | each menu is one stop with an outline, the arrows move, the way back ends where it began | ok |
| force-6 | edge [zoom-200, large-font] | `force` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut or overlapping | ok |
| force-7 | edge [double-click, rapid] | `force` | Every row of every menu pressed twice | no error, no row leaves its menu | ok |
| semantic-1 | typical | `semantic`, `classNames` (api), `styles` (api), `popupRender` (api), `popupRender` (submenu) | Look at the example | 2 menu(s), nothing cut or overlapping | ok |
| semantic-2 | typical | `semantic`, `classNames` (api), `styles` (api), `popupRender` (api), `popupRender` (submenu) | Use the example as it is meant: press the rows, open what opens | the choice and what is open follow, everything is on the screen | ok |
| semantic-3 | middle | `semantic` | Change the theme of the site after the example was used | every part takes the colors of the other theme | ok |
| semantic-4 | edge [rtl] | `semantic`, `classNames` (api), `styles` (api), `popupRender` (api), `popupRender` (submenu) | The example in `dir="rtl"`, used | the popups open to the other side and stay on the screen | ok |
| semantic-5 | edge [forced-colors, keyboard-only, tab-back] | `semantic` | Tab through the example in forced colors, the arrow keys in each menu, then back | each menu is one stop with an outline, the arrows move, the way back ends where it began | ok |
| semantic-6 | edge [zoom-200, large-font] | `semantic` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut or overlapping | ok |
| semantic-7 | edge [double-click, rapid] | `semantic` | Every row of every menu pressed twice | no error, no row leaves its menu | ok |
| keyboard-1 | typical | `keyboard`, `selectedKeys` (api), `focus(options)` (methods) | Look at the example | 2 menu(s), nothing cut or overlapping | ok |
| keyboard-2 | typical | `keyboard`, `selectedKeys` (api), `focus(options)` (methods) | Use the example as it is meant: press the rows, open what opens | the choice and what is open follow, everything is on the screen | ok |
| keyboard-3 | middle | `keyboard` | Change the theme of the site after the example was used | every part takes the colors of the other theme | ok |
| keyboard-4 | edge [rtl] | `keyboard`, `selectedKeys` (api), `focus(options)` (methods) | The example in `dir="rtl"`, used | the popups open to the other side and stay on the screen | ok |
| keyboard-5 | edge [forced-colors, keyboard-only, tab-back] | `keyboard` | Tab through the example in forced colors, the arrow keys in each menu, then back | each menu is one stop with an outline, the arrows move, the way back ends where it began | ok |
| keyboard-6 | edge [zoom-200, large-font] | `keyboard` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut or overlapping | ok |
| keyboard-7 | edge [double-click, rapid] | `keyboard` | Every row of every menu pressed twice | no error, no row leaves its menu | ok |
| markup-1 | typical | `markup`, `MenuItem` (markup), `MenuSubMenu` (markup), `MenuItemGroup` (markup), `MenuDivider` (markup), `openKeys` (api), `children` (api) | Look at the example | 2 menu(s), nothing cut or overlapping | ok |
| markup-2 | typical | `markup`, `MenuItem` (markup), `MenuSubMenu` (markup), `MenuItemGroup` (markup), `MenuDivider` (markup), `openKeys` (api), `children` (api) | Use the example as it is meant: press the rows, open what opens | the choice and what is open follow, everything is on the screen | ok |
| markup-3 | middle | `markup` | Change the theme of the site after the example was used | every part takes the colors of the other theme | ok |
| markup-4 | edge [rtl] | `markup`, `MenuItem` (markup), `MenuSubMenu` (markup), `MenuItemGroup` (markup), `MenuDivider` (markup), `openKeys` (api), `children` (api) | The example in `dir="rtl"`, used | the popups open to the other side and stay on the screen | ok |
| markup-5 | edge [forced-colors, keyboard-only, tab-back] | `markup` | Tab through the example in forced colors, the arrow keys in each menu, then back | each menu is one stop with an outline, the arrows move, the way back ends where it began | ok |
| markup-6 | edge [zoom-200, large-font] | `markup` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut or overlapping | ok |
| markup-7 | edge [double-click, rapid] | `markup` | Every row of every menu pressed twice | no error, no row leaves its menu | ok |
| i-label-texts | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji] | `label` (item) | An empty text, spaces, a sentence, a word of 80 letters, Hebrew, an emoji, inline and vertical | the label ends with an ellipsis | ok |
| i-label-bar | edge [long-item, one-item] | `label` (item) | The long one alone in a bar | the bar shows it cut, or in the "…" item | ok |
| i-icon-texts | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji] | `icon` (item) | An empty text, spaces, a sentence, a word of 80 letters, Hebrew, an emoji, inline and vertical | the icon is cut and the label keeps room | ok |
| i-icon-bar | edge [long-item, one-item] | `icon` (item) | The long one alone in a bar | the bar shows it cut, or in the "…" item | ok |
| i-extra-texts | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji] | `extra` (item) | An empty text, spaces, a sentence, a word of 80 letters, Hebrew, an emoji, inline and vertical | the text at the end is cut and the label keeps room | ok |
| i-extra-bar | edge [long-item, one-item] | `extra` (item) | The long one alone in a bar | the bar shows it cut, or in the "…" item | ok |
| i-title-texts | edge [empty, only-spaces, long-text, no-spaces, rtl] | `title` (item) | The tips of a collapsed menu with an empty text, spaces, a sentence, a word and Hebrew | a long tip wraps on the screen, an empty one is not an empty bubble | ok |
| i-title-live | edge [live-change, change-while-open] | `title` (item) | The title changes while the tip is shown | no error | ok |
| i-disabled | edge [disabled-mix, keyboard-only] | `disabled` (item) | Every row disabled but one, the arrow keys | the press does nothing, no error | ok |
| i-disabled-live | edge [live-change] | `disabled` (item) | Switched on while the row has focus | the focus stays in the menu | ok |
| i-danger | edge [disabled-mix, wrong-value] | `danger` (item) | Danger with selected, disabled, a link, in the dark theme | each can be told apart | ok |
| i-danger-live | edge [live-change] | `danger` (item) | Switched | the color follows, the row does not move | ok |
| i-href | edge [empty, disabled-mix] | `href` (item) | An empty address, a disabled link, a selected one | the disabled one has no address | ok |
| i-href-long | edge [long-item, keyboard-only] | `href` (item) | Enter on a link with a long label | the address changes, the row is cut | ok |
| s-label-texts | edge [empty, only-spaces, long-text, no-spaces, rtl] | `label` (submenu) | An empty title, spaces, a sentence, a word, Hebrew, inline and vertical | the title is cut before its arrow | ok |
| s-label-bar | edge [long-item] | `label` (submenu) | A long title in a bar, and open | the popup stays on the screen | ok |
| s-icon-texts | edge [empty, only-spaces, long-text, rtl] | `icon` (submenu) | An empty icon, spaces, a sentence, Hebrew | the icon is cut and the title keeps room | ok |
| s-icon-big | edge [long-item] | `icon` (submenu) | A picture of 200 px as the icon | the row keeps its height, the label keeps room | ok |
| s-children-many | edge [many-items, long-item] | `children` (submenu) | Sixty rows in a popup, long ones among them | the popup scrolls on the screen | ok |
| s-children-none | edge [no-items] | `children` (submenu) | No rows | no error, inline and in a popup | ok |
| s-children-deep | edge [many-items, huge] | `children` (submenu) | Eight levels, all open, inline | the deepest label can be read or is cut | ok |
| s-children-chain | edge [many-items, long-item] | `children` (submenu) | Four popups one in another | each is on the screen | ok |
| s-disabled | edge [disabled-mix, keyboard-only] | `disabled` (submenu) | A disabled title, by a press and by keys | nothing opens | ok |
| s-disabled-live | edge [change-while-open, live-change] | `disabled` (submenu) | Disabled while its popup is open | no error | ok |
| s-offset | edge [negative, zero] | `popupOffset` (submenu) | Moved by 24 px and by -24 and -8 px | the popup can still be seen | ok |
| s-offset-wrong | edge [wrong-value, zero] | `popupOffset` (submenu) | Not a number, zero | the popup is beside its title | ok |
| s-theme | edge [wrong-value] | `theme` (submenu) | An unknown theme in the built site | the popup has readable colors | ok |
| s-theme-live | edge [change-while-open] | `theme` (submenu) | Switched while the popup is open | the colors follow | ok |
| s-popup-render | edge [long-text, long-item] | `popupRender` (submenu) | A wrapper with a long text and a field | it stays on the screen | ok |
| s-popup-render-none | edge [no-items] | `popupRender` (submenu) | A wrapper that draws nothing | no error | ok |
| g-label-texts | edge [empty, only-spaces, long-text, no-spaces, rtl] | `label` (group) | An empty title, spaces, a sentence, a word, Hebrew, inline and vertical | a long title is cut or wraps in the menu | ok |
| g-label-bar | edge [long-item] | `label` (group) | Groups in a bar | the bar stays one line, the rest is in "…" | ok |
| g-children | edge [no-items, one-item] | `children` (group) | An empty group beside one with a row | no error | ok |
| g-children-long | edge [many-items, long-item] | `children` (group) | Thirty long rows | each is cut | ok |
| d-dashed | edge [one-item, no-items] | `dashed` (divider) | Dividers alone, first, last and together | each is a line | ok |
| d-dashed-live | edge [live-change] | `dashed` (divider) | Switched | the row under it moves by a pixel at most | ok |
| v-items-none | edge [no-items] | `items` (api) | No rows, in the three modes | no error, no height of a broken row | ok |
| v-items-same | edge [wrong-value, live-change] | `items` (api) | The rows are replaced while one has focus and a popup is open | no error, the new rows are shown | ok |
| v-items-many | edge [many-items] | `items` (api) | Two hundred rows, a bar of them | the bar keeps to one line and "…" holds the rest | ok |
| v-mode-wrong | edge [wrong-value] | `mode` (api) | An unknown mode in the built site | the vertical one | ok |
| v-mode-live | edge [change-while-open, live-change] | `mode` (api) | From vertical to inline and back while a popup is open | no popup is left behind | ok |
| v-mode-row | edge [long-item] | `mode` (api) | A bar in a flex row beside a button, an inline menu in a column of 120 px | each keeps to its place | ok |
| v-theme-wrong | edge [wrong-value] | `theme` (api) | An unknown theme in the built site | the light one | ok |
| v-theme-live | edge [rapid, change-while-open] | `theme` (api) | Switched five times while a popup is open | the popup follows | ok |
| v-selected | edge [wrong-value, no-items] | `selectedKeys` (api) | Unknown keys, an empty list, two keys without `multiple` | no error | ok |
| v-selected-deep | edge [long-item, live-change] | `selectedKeys` (api) | A chosen row in a closed submenu, then another | its title shows it | ok |
| v-open | edge [wrong-value] | `openKeys` (api) | Unknown keys, the key of a row that is no submenu | no error | ok |
| v-open-live | edge [rapid, live-change, mid-animation] | `openKeys` (api) | Closed and opened again in the middle of the movement | it ends open | ok |
| v-multiple | edge [double-click, keyboard-only] | `multiple` (api) | Rows chosen by Space, one twice | two rows are chosen | ok |
| v-multiple-live | edge [live-change] | `multiple` (api) | Switched off with two rows chosen | the next press leaves one | ok |
| v-selectable | edge [rapid, keyboard-only] | `selectable` (api) | `false` with chosen keys, rows pressed quickly | nothing is chosen | ok |
| v-selectable-live | edge [live-change] | `selectable` (api) | Switched off with a chosen row | the mark goes and comes back | ok |
| v-collapsed | edge [long-item, no-items] | `inlineCollapsed` (api) | Rows without icons, a group, a divider, long labels | a column of 80 px, one letter each | ok |
| v-collapsed-rapid | edge [rapid, mid-animation] | `inlineCollapsed` (api) | Switched seven times with an open submenu | it ends collapsed and the submenu opens again with it | ok |
| v-collapsed-mode | edge [wrong-value] | `inlineCollapsed` (api) | With a vertical and a horizontal menu | nothing collapses | ok |
| v-indent | edge [zero, negative, huge] | `inlineIndent` (api) | 0, -50, 100000 and not a number | every label stays in the menu | ok |
| v-indent-live | edge [live-change] | `inlineIndent` (api) | Changed while a submenu is open | the rows follow | ok |
| v-force | edge [many-items, one-item] | `forceSubMenuRender` (api) | Twenty submenus built at once | nothing is seen, the page is not longer | ok |
| v-force-live | edge [live-change, change-while-open] | `forceSubMenuRender` (api) | Switched while a popup is open | it stays | ok |
| v-indicator-texts | edge [empty, only-spaces, long-text, rtl] | `overflowedIndicator` (api) | An empty text, spaces, a sentence, Hebrew | the button of the rest is seen and stays in the bar | ok |
| v-indicator-live | edge [live-change] | `overflowedIndicator` (api) | Changed from short to long | fewer rows are shown, the bar keeps its width | ok |
| v-overflow-label | edge [empty, only-spaces, long-text, rtl] | `overflowLabel` (api) | An empty name, spaces, a sentence, Hebrew | the button always has a name | ok |
| v-overflow-label-live | edge [live-change] | `overflowLabel` (api) | Changed | the new name | ok |
| v-open-delay | edge [zero, negative, huge] | `subMenuOpenDelay` (api) | 0, -1 and 100000 seconds, opened by a press | a press opens at once, no error | ok |
| v-open-delay-wrong | edge [wrong-value, rapid] | `subMenuOpenDelay` (api) | Not a number, the pointer in and out | no error, it opens and closes | ok |
| v-close-delay | edge [zero, negative, huge] | `subMenuCloseDelay` (api) | 0, -1 and 100000 seconds, opened by a press | a press opens at once, no error | ok |
| v-close-delay-wrong | edge [wrong-value, rapid] | `subMenuCloseDelay` (api) | Not a number, the pointer in and out | no error, it opens and closes | ok |
| v-trigger | edge [wrong-value] | `triggerSubMenuAction` (api) | An unknown word in the built site | as with `hover` | ok |
| v-trigger-click | edge [double-click, rapid] | `triggerSubMenuAction` (api) | `click`, the title pressed twice | open and closed again | ok |
| v-expand | edge [long-text, long-item] | `expandIcon` (api) | A long text as the arrow | it is cut and the title keeps room | ok |
| v-expand-none | edge [no-items, rapid] | `expandIcon` (api) | A snippet that draws nothing | the title still opens | ok |
| v-tooltip | edge [wrong-value, huge] | `tooltip` (api) | Every side, a delay of 100000 s, an unknown side | the tip is on the screen or not shown | ok |
| v-tooltip-live | edge [change-while-open] | `tooltip` (api) | `false` while the tip is shown | it goes | ok |
| v-class-names | edge [empty, wrong-value] | `classNames` (api) | Empty names, an unknown part | no error | ok |
| v-class-names-live | edge [live-change] | `classNames` (api) | A class on and off | it follows | ok |
| v-styles | edge [large-font, long-item] | `styles` (api) | Rows of 28 px letters, a padding of the root | nothing leaves the menu | ok |
| v-styles-live | edge [live-change] | `styles` (api) | Switched off | the look is the usual one again | ok |
| v-popup-render | edge [long-text, long-item] | `popupRender` (api) | A wrapper of 900 px with a long text | the popup stays on the screen | ok |
| v-popup-render-live | edge [change-while-open] | `popupRender` (api) | Taken away while the popup is open | the plain list is drawn | ok |
| w-item | edge [long-text, no-spaces, empty] | `MenuItem` (markup) | A sentence, a word, nothing inside | the long ones are cut | ok |
| w-children | edge [no-items, one-item] | `children` (api) | Nothing, one entry | no error | ok |
| w-children-live | edge [live-change, many-items] | `children` (api) | From one entry to sixty | each is drawn | ok |
| i-label-numbers | edge [zero, negative, huge] | `label` (item) | The numbers 0, -5 and 1000000 | each is written | ok |
| i-extra-numbers | edge [zero, negative, huge] | `extra` (item) | The numbers 0, -5 and 1000000 | each is at the end of its row | ok |
| i-href-texts | edge [only-spaces, long-text, rtl] | `href` (item) | Spaces, a sentence, Hebrew as the address | the rows look the same | ok |
| s-label-numbers | edge [zero, negative, huge] | `label` (submenu) | The numbers 0, -5 and 1000000 | each is written | ok |
| g-label-numbers | edge [zero, negative, huge] | `label` (group) | The numbers 0, -5 and 1000000 | each is written | ok |
| s-disabled-typical | typical | `disabled` (submenu) | A disabled title in a menu | it is gray and has its arrow | ok |
| w-item-live | edge [live-change, rapid] | `MenuItem` (markup) | Added and taken away at the start seven times | the order is that of the markup | ok |
| w-sub | edge [no-items, long-item] | `MenuSubMenu` (markup) | Empty, and with a long title | no error, the title is cut | ok |
| w-sub-live | edge [change-while-open] | `MenuSubMenu` (markup) | Taken away while its popup is open | the popup goes with it | ok |
| w-group | edge [no-items, long-text] | `MenuItemGroup` (markup) | Empty, and with a long title | the title keeps to the menu | ok |
| w-group-live | edge [live-change] | `MenuItemGroup` (markup) | The title changes | it follows | ok |
| w-divider | edge [one-item, no-items] | `MenuDivider` (markup) | Alone in a menu | one line | ok |
| w-divider-live | edge [live-change] | `MenuDivider` (markup) | Dashed and back | it follows | ok |
| m-focus | edge [no-items] | `focus(options)` (methods) | A menu without rows | no error | ok |
| m-focus-last | edge [many-items, disabled-mix] | `focus(options)` (methods) | The last of sixteen rows, the last one disabled | the row is on the screen with an outline | ok |
| selected-hover | typical | `inline`, `selectedKeys` (api) | The pointer over the selected item, and the same pressed | the item keeps its text color and its fill, the title of its submenu its text color | ok | B1 (H2 F1 S2 R1) |

<!-- three-views runs: horizontal-1=ba95c2ee90d2 horizontal-2=bbb95830a869 horizontal-3=8e81ec5f24ab horizontal-4=f444f5944ecc horizontal-5=9a9df9d8a0ca horizontal-6=ea508fc822e9 horizontal-7=cde254881d1d inline-1=108d8da876b3 inline-2=1a5018f6ec4b inline-3=6c22cad4f9d4 inline-4=3939daaad576 inline-5=5b3b4901ac78 inline-6=e0232a2cbce8 inline-7=a694fdbfbeb3 collapsed-1=9cc0e04c8255 collapsed-2=e01a8de8d17e collapsed-3=0a795d00be7d collapsed-4=1587f7254f8a collapsed-5=0edb5209c454 collapsed-6=7fd4dcf8f568 collapsed-7=239cdf6f930c vertical-1=251319b5f7e9 vertical-2=90bf9be3352a vertical-3=a7a2410d61e8 vertical-4=7c27738f7da1 vertical-5=8e0abffd9c57 vertical-6=5b3f2fc2fd87 vertical-7=1a6999041a5c theme-1=7fb102b441f5 theme-2=da63f7654f84 theme-3=7f8784cf72f7 theme-4=3ec1e507aa95 theme-5=9602a96f5879 theme-6=520356a7d67c theme-7=3461f202ca13 selection-1=2da1b308bf88 selection-2=69057109ae1f selection-3=e427277bde62 selection-4=7faad76a6cd6 selection-5=3142a427e3fc selection-6=b9112293e52b selection-7=862a1aa77201 control-1=5ec4c4cecf79 control-2=0fa61b59977f control-3=b8d9b218ebcb control-4=ee65f1c0ceaf control-5=01250c028798 control-6=3b354409340b control-7=5a4e10362c40 items-1=13195ea95008 items-2=e04bc2fd111d items-3=d1e643a13934 items-4=2c1dca9a8a7e items-5=fd791bc626fc items-6=2523b5a0f811 items-7=f185d63fbdfe content-1=2b8f59928ac0 content-2=8be739cc79c6 content-3=50b181fa7d55 content-4=dfd987dd54bc content-5=86d09c183f19 content-6=2c48bdf2cfc3 content-7=11ba7f9c148a switch-1=6b16ca79732f switch-2=c196b627ce9e switch-3=12ead8260772 switch-4=85cbb1a8580e switch-5=b004700f55c7 switch-6=52967eaf77b7 switch-7=06527dedf515 force-1=fdb104f66e86 force-2=d38f67b5bdf3 force-3=df33e1e9b2bf force-4=b66e10087698 force-5=a37aa05c01da force-6=a8d04e92b6d7 force-7=e42f354884f1 semantic-1=f45942338d32 semantic-2=c8f26866c620 semantic-3=bcc039f73650 semantic-4=ff8658da12b4 semantic-5=42826c215501 semantic-6=e7431659279b semantic-7=daf5b666819f keyboard-1=72d34a740ee8 keyboard-2=f2b5966995fd keyboard-3=8eaac62e08bc keyboard-4=b87111724418 keyboard-5=bfc7db313b0d keyboard-6=a2d30d920ebd keyboard-7=e77572e64e6d markup-1=83ea33d84f54 markup-2=d32038272b31 markup-3=8922a1c77c6c markup-4=8f1cb2e8d9c8 markup-5=276953ad4a37 markup-6=fc639aa0145f markup-7=25d59785caaf i-label-texts=8b068b5f09fc i-label-bar=d6238cf4c49e i-icon-texts=d360af6cdec5 i-icon-bar=a92f8db20bff i-extra-texts=4a4e8286b2f1 i-extra-bar=a904d5df057f i-title-texts=42d12b2dabb1 i-title-live=48c4af20a260 i-disabled=45eec364cd03 i-disabled-live=c01bcb48016f i-danger=f19109a846aa i-danger-live=bb0ef4e3dfde i-href=34ca9d622fd4 i-href-long=312adf5cffff s-label-texts=b5d3a2bc5263 s-label-bar=24bdeb40e98d s-icon-texts=462791a641b3 s-icon-big=3aa56fa94b94 s-children-many=417c51ad6d2a s-children-none=c60de7b6070e s-children-deep=5b58f5f80c8c s-children-chain=760a6f20e681 s-disabled=473dbf8ddece s-disabled-live=1ede7a00e7e4 s-offset=3d79baba523d s-offset-wrong=f3d756fde515 s-theme=d1a17cc108f9 s-theme-live=e1d2c35ef5e5 s-popup-render=d210599685e1 s-popup-render-none=f990ba1c414f g-label-texts=293c5694f998 g-label-bar=aec13468a4c4 g-children=b83a444fd065 g-children-long=1295b5d55776 d-dashed=25410117f125 d-dashed-live=e0a50ee2194f v-items-none=925c34889f53 v-items-same=906ae5b630cf v-items-many=44162b170d83 v-mode-wrong=97f84a94cdb8 v-mode-live=a2f31dec6a38 v-mode-row=af1957988dbe v-theme-wrong=febdf09ffead v-theme-live=bcb3e1359b68 v-selected=abf9afcfe55d v-selected-deep=64558a2b4ac2 v-open=3a32ccccfa92 v-open-live=45caaa6b3ad2 v-multiple=d53c58aed551 v-multiple-live=c76eaa16aa84 v-selectable=923f1c5f3d85 v-selectable-live=d90506cd8f7a v-collapsed=b126aa332c5d v-collapsed-rapid=2e8687fa842b v-collapsed-mode=68d914656196 v-indent=eee5bbf80ecf v-indent-live=e8b55fc436f8 v-force=ec776c209d18 v-force-live=3e7a1853ae94 v-indicator-texts=70920a2493fe v-indicator-live=d86f69c510f0 v-overflow-label=e0f6a3ff6dbf v-overflow-label-live=1e4da3b8e3ca v-open-delay=2c12848c40fc v-open-delay-wrong=e0e21472e2b4 v-close-delay=7f4cba82f145 v-close-delay-wrong=a2891ab5494a v-trigger=ecd67e6a0172 v-trigger-click=7cf866c385b3 v-expand=401eac888a27 v-expand-none=de8e6d272cb6 v-tooltip=e73405382c64 v-tooltip-live=b223d6faf88e v-class-names=756a0432c9d7 v-class-names-live=66e50b9be8bb v-styles=c8c0f4b8e6d3 v-styles-live=54091fe50261 v-popup-render=fdd56b33c288 v-popup-render-live=8aa3d6dfaba5 w-item=9f48e2a2821a w-children=f61372499160 w-children-live=8db80650e969 i-label-numbers=b0a662d5a5d4 i-extra-numbers=c879a765e849 i-href-texts=a165cdef1b99 s-label-numbers=da7ebc48866d g-label-numbers=17a969130422 s-disabled-typical=d71c67f486ad w-item-live=96054fd75b98 w-sub=edc21e0cb697 w-sub-live=adef79d37253 w-group=bbf89386aa2b w-group-live=03494d474f6a w-divider=3a27611f2038 w-divider-live=4fd047672fbe m-focus=4d00bca1199f m-focus-last=bccca5dbd824 selected-hover=00fd7896ee63 -->
