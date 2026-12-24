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

<!-- three-views runs: horizontal-1=c682093842a6 horizontal-2=23d12bcc23b9 horizontal-3=a325c60422cc horizontal-4=f07d255683cc horizontal-5=c6ac98da4bce horizontal-6=83cd24e69076 horizontal-7=457c7dba9bf0 inline-1=eefc48aab89c inline-2=d6b6d03cfd92 inline-3=9e81d9b4066b inline-4=2940a9d9d91c inline-5=66e1e050c5f9 inline-6=cb0eaa2e0aa7 inline-7=19461b7c3958 collapsed-1=b299f6f67727 collapsed-2=80d4a464889b collapsed-3=df5c091007b5 collapsed-4=2badfc22b0c7 collapsed-5=a1811f492f01 collapsed-6=865b92d0f70b collapsed-7=a84f9505908f vertical-1=c3edd3405ad3 vertical-2=3d9f58c24b7c vertical-3=056c536ff21f vertical-4=ebeb53025804 vertical-5=2c6b2ef909a4 vertical-6=3bd0abce6f5f vertical-7=8b8a283d70cc theme-1=4f9aa4453d54 theme-2=31cdc9efa241 theme-3=3c0ae6b68b6f theme-4=08e0bb0e11d9 theme-5=79d51029ce55 theme-6=16123896d324 theme-7=1f723bc6f294 selection-1=7c2447d1c8d1 selection-2=24c2e4b46972 selection-3=f219862866c4 selection-4=690b5a6c6a97 selection-5=435b6ea8f19b selection-6=eeb6930a398a selection-7=9307f3df8585 control-1=7df140d4741e control-2=19669bd398cc control-3=172cd37ea154 control-4=a3aaa28625d5 control-5=22fb9f86acc2 control-6=ac744da97cc4 control-7=bb2f5a80ee2e items-1=49a9c1d8fd0c items-2=526ed065590f items-3=a494e07006d9 items-4=eb26d0173fc0 items-5=70bf87241767 items-6=78bd76e7a511 items-7=c4941029af37 content-1=b7492c91a688 content-2=a3894c32ec33 content-3=82e3c092f30c content-4=ebc782b93b2b content-5=ce2cd17a7b83 content-6=048281454969 content-7=e33dd1336946 switch-1=d59b263dec10 switch-2=4afe29892344 switch-3=ee8f0595401a switch-4=f01d024ccd5d switch-5=77c359a96714 switch-6=da525d714caf switch-7=200ad01996a5 force-1=ea956f21c675 force-2=8582d61bf901 force-3=4a5be10c2e1c force-4=ba4bf668780e force-5=a83bb2677170 force-6=3fbbc5613c14 force-7=2e0b259bd7e9 semantic-1=45641dbc3077 semantic-2=49c48b4ffb40 semantic-3=f9c04d717650 semantic-4=5bcab007d509 semantic-5=baf8a8c70d0b semantic-6=d77f5bec27b6 semantic-7=333f0de19bca keyboard-1=5c0fb1af4bb7 keyboard-2=826e61af7df7 keyboard-3=845988d38ce8 keyboard-4=4282ddbf78d4 keyboard-5=2d0e4c4ab39f keyboard-6=fde95374998f keyboard-7=42ab1812cf3a markup-1=e0fc8bffefc5 markup-2=a3072723ed81 markup-3=7585b1318957 markup-4=33dd2bc7c54f markup-5=611df3c62b30 markup-6=aa41b29a47c6 markup-7=8f053f532731 i-label-texts=916c5399a586 i-label-bar=2c9edcc07bfb i-icon-texts=5a3549ed94a3 i-icon-bar=f418650155f0 i-extra-texts=c5fa932c1c12 i-extra-bar=307ab2e2e8c3 i-title-texts=e2bc49816b54 i-title-live=313ef1f13fb6 i-disabled=12dacdb0c623 i-disabled-live=5e4d6e390c87 i-danger=6321d66c4c01 i-danger-live=7371a50c64b3 i-href=f1cd5b747fb3 i-href-long=64378e8149f3 s-label-texts=e98b8092a5d4 s-label-bar=7959faf7298f s-icon-texts=054f91a96fe4 s-icon-big=59cda65c1ced s-children-many=749eb57dd08e s-children-none=121bb3c850e7 s-children-deep=7350f5b1262d s-children-chain=a48f0c38239a s-disabled=5f14077d4e64 s-disabled-live=b77fce2d040c s-offset=a2210e7fb5af s-offset-wrong=e763b5006f2c s-theme=3350501fec9c s-theme-live=24cd6716b7e0 s-popup-render=53c0605aadf4 s-popup-render-none=9a93a5cb9831 g-label-texts=91d9d1b8ba8d g-label-bar=e2f55f0175d4 g-children=ddbda3187015 g-children-long=90c0d17c82cc d-dashed=e3ca5acc1351 d-dashed-live=553bbd3569cc v-items-none=01b7fab015b9 v-items-same=ba0a4497a4d4 v-items-many=df0e992cfd1a v-mode-wrong=791f21e33df8 v-mode-live=ac29cd2d56c6 v-mode-row=93fe71129ff4 v-theme-wrong=71bfe64cc574 v-theme-live=3390acfa4748 v-selected=778e5ec6ec54 v-selected-deep=36c6212bb21c v-open=e520438e0a0e v-open-live=c89072cece02 v-multiple=95cf9d130c58 v-multiple-live=843cbb664bf0 v-selectable=3da032273abe v-selectable-live=c36f367cbeac v-collapsed=73f480d69e7d v-collapsed-rapid=f151dc67f8c0 v-collapsed-mode=cc3e9cf6b8d7 v-indent=f1f750479489 v-indent-live=fe941f1e1846 v-force=468430d14543 v-force-live=ed5459ee97b8 v-indicator-texts=0d8a8a21aa1a v-indicator-live=e657235fe68c v-overflow-label=d384b15c7d15 v-overflow-label-live=23b49f74b1b5 v-open-delay=929887598de1 v-open-delay-wrong=f6c3e8bd759a v-close-delay=64f539cd34b4 v-close-delay-wrong=0df4a574b7c8 v-trigger=d29b76b9611f v-trigger-click=0db6f8f7e27f v-expand=fa40f9ccffac v-expand-none=b18e0685cfb9 v-tooltip=6c4e114eedfe v-tooltip-live=ca6538cc68af v-class-names=d78c63b254a2 v-class-names-live=eb584f6eb5f5 v-styles=9b6efe215a54 v-styles-live=67107179387b v-popup-render=a422bc0c9d04 v-popup-render-live=ad1d010ef2b1 w-item=395e6b00556f w-children=f0adb0eb4cf9 w-children-live=392270439f0a i-label-numbers=575ca1b30c7b i-extra-numbers=5b47df5f804d i-href-texts=9761d375ad04 s-label-numbers=375bce993be9 g-label-numbers=6c2c459f0210 s-disabled-typical=1f2ef669e8c2 w-item-live=402cd3441f05 w-sub=ed06716aff07 w-sub-live=7a6dc1b8eb29 w-group=d660d6e6ae54 w-group-live=fd14b418be4f w-divider=4b7379a4489b w-divider-live=2e08ed925185 m-focus=4507fe47bc46 m-focus-last=91e4129d0f18 -->
