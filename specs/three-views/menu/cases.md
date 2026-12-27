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

| Id | Level | Covers | Case | Expected | Result |
| --- | --- | --- | --- | --- | --- |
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

<!-- three-views runs: horizontal-1=891fe9eff8c4 horizontal-2=b15657070df8 horizontal-3=475b1cf88bfd horizontal-4=7690fcde94ce horizontal-5=b038cc32a60c horizontal-6=d1c8c898f409 horizontal-7=348e22d3d1fc inline-1=f32ea8a10572 inline-2=1e821219f750 inline-3=e575e3a562f8 inline-4=05914692dd52 inline-5=f2e9a742d831 inline-6=95fadf488893 inline-7=4b1b3360a04c collapsed-1=8b689496c251 collapsed-2=794c8301c11e collapsed-3=a713871980fb collapsed-4=baae4e915de3 collapsed-5=28234f68cd68 collapsed-6=4aa1eb227780 collapsed-7=5791c7e9e572 vertical-1=5899e6f89594 vertical-2=ad00cc552752 vertical-3=7a7256f5710a vertical-4=93633e474a2a vertical-5=5f93611b2f71 vertical-6=56563e435b15 vertical-7=95601aca251d theme-1=af7f34b2e0fc theme-2=a46adb3ed56e theme-3=32aa9a9af7c3 theme-4=e5898693968d theme-5=2e7ad803bbf0 theme-6=7c6cb281e814 theme-7=dfb58a2059de selection-1=75d7400f239f selection-2=ffa24b686f92 selection-3=ca20b2dd050f selection-4=132666cab66c selection-5=f3b7a864c95e selection-6=a6f1e637285a selection-7=fe3147e3ee0d control-1=6f0e99569234 control-2=48bd27256edd control-3=14295548e939 control-4=7331ad879280 control-5=05065700c664 control-6=bf402797410b control-7=77afd4976dc4 items-1=09b9534c748b items-2=3d363e0a04a6 items-3=0ab18d606fcb items-4=0d17697d4eb8 items-5=3460f56eddba items-6=11188f749ea8 items-7=29443a832db9 content-1=0d65c4e47550 content-2=8c76806ded9e content-3=b8d2b77b17e7 content-4=ab3bdf94025d content-5=98ee06f86295 content-6=f75f850f2122 content-7=d5261244d867 switch-1=5947a454c921 switch-2=68b95f3b0c93 switch-3=ebc4cac8bc23 switch-4=66579b2cd175 switch-5=57799dcf8542 switch-6=d91e5443fa62 switch-7=b7c057221e8a force-1=cb280b05b2b6 force-2=8689bc10fb1e force-3=5481fed9c266 force-4=1d47ce49573d force-5=8f44e20089a2 force-6=823e15ff8252 force-7=0a5d7397e3b8 semantic-1=8520a69c1fcd semantic-2=8865e645a9be semantic-3=3bd9a1c6dcfd semantic-4=c3c425510a88 semantic-5=babaf10fb5a2 semantic-6=0dc8cb2253ca semantic-7=422790ce25ab keyboard-1=c0e994be64f8 keyboard-2=8a4d649d222e keyboard-3=bfc5b187b84a keyboard-4=f78d62984386 keyboard-5=9162d7fd25e9 keyboard-6=339c1f5ce365 keyboard-7=4198612b4e24 markup-1=2ebceeaf38a2 markup-2=4f3e64fb7279 markup-3=17fe79e32a4e markup-4=d6ea8da37bfb markup-5=090bb1025fd4 markup-6=544820142070 markup-7=9ff9db8c3a62 i-label-texts=75621e72d01f i-label-bar=9942be90ea79 i-icon-texts=fcb5b9f4193b i-icon-bar=317fc8f54986 i-extra-texts=d38a90fc152b i-extra-bar=2ee24a971041 i-title-texts=fc6607d3667f i-title-live=23d407659f99 i-disabled=560b6773af0b i-disabled-live=d05a1ba8da79 i-danger=c431d2186e00 i-danger-live=725e9bea8ec9 i-href=794c3ab2bace i-href-long=fa7adc525fe2 s-label-texts=01f673f0bd66 s-label-bar=109ae9f57670 s-icon-texts=e2f66db9de10 s-icon-big=0da513780fd8 s-children-many=28d9e03ba130 s-children-none=58608ff9ab95 s-children-deep=b713d0ba64bb s-children-chain=a95c462c7e22 s-disabled=fff34d428882 s-disabled-live=9020d14d2561 s-offset=76efa7b8c365 s-offset-wrong=926bb777b279 s-theme=e55d2ed867fa s-theme-live=a569244f624f s-popup-render=3acdf18b5034 s-popup-render-none=5001e427d388 g-label-texts=1c441d240ffa g-label-bar=b4f33560a64e g-children=350ab990a70a g-children-long=53bbbb4d7d7f d-dashed=396f95495b33 d-dashed-live=160199564260 v-items-none=0c555b3aa43c v-items-same=41ffbb55ef14 v-items-many=69e603ec964f v-mode-wrong=cd56200400b1 v-mode-live=8a301b4e915d v-mode-row=db428d11f5a4 v-theme-wrong=58f65b9725fb v-theme-live=e980228f15d3 v-selected=b144cfe848c1 v-selected-deep=35a9de3c4c91 v-open=1630ac9f1ccd v-open-live=37a000fb6852 v-multiple=a6b35499ef3b v-multiple-live=a8470acec507 v-selectable=5b7e35a53260 v-selectable-live=3ff8d809f0d4 v-collapsed=63358c6aa9f3 v-collapsed-rapid=1b1036ac2d1f v-collapsed-mode=97758ca5f8a2 v-indent=3b298aa465e1 v-indent-live=11d4485d89cc v-force=83d9bcd66125 v-force-live=50b957f98c0b v-indicator-texts=8ff06a25e36b v-indicator-live=a46f81ecc053 v-overflow-label=158e1d9b4954 v-overflow-label-live=db45fa56bf19 v-open-delay=1512e2483128 v-open-delay-wrong=c74c45d422a4 v-close-delay=39f1410c341c v-close-delay-wrong=f191a3de0760 v-trigger=f99621a0e665 v-trigger-click=336a67490f53 v-expand=3d4f3b2311a6 v-expand-none=d8d292db5749 v-tooltip=cabae9a1961f v-tooltip-live=e9e893f1d5ed v-class-names=25943b8c63f6 v-class-names-live=52847ed87a79 v-styles=9db1c6b7e44f v-styles-live=180c7d277dd8 v-popup-render=e2496fa025d4 v-popup-render-live=6e49783fc230 w-item=fd391c3c8c39 w-children=87b955106ca4 w-children-live=d98ec637957b i-label-numbers=9eecb2249551 i-extra-numbers=03e80a0e7c1d i-href-texts=76708c4ac4c9 s-label-numbers=af40904a0afc g-label-numbers=e7bf4376cae8 s-disabled-typical=5ccb1cfa14e5 w-item-live=503999d64969 w-sub=11ac679d79e1 w-sub-live=2cb01bb97c7e w-group=46d4cb65bf23 w-group-live=83725e3daf59 w-divider=7bd9b7cd14b2 w-divider-live=ce32a51aa85a m-focus=7f9d33a478f8 m-focus-last=f8af4e786d64 -->
