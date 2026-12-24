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

<!-- three-views runs: horizontal-1=aa85fe6d31ab horizontal-2=e4ae58e25f02 horizontal-3=a1d07c673572 horizontal-4=0b077815f4ec horizontal-5=cb779806d36a horizontal-6=912fe802bd71 horizontal-7=ab8055cd3b01 inline-1=12b11984a8f9 inline-2=c778fdd52135 inline-3=72cce9102413 inline-4=0f70e091a2cc inline-5=142d6928c43c inline-6=83a3aae5f8e5 inline-7=e28cd6339a01 collapsed-1=fc9d0a763f65 collapsed-2=5d31fb5dc5d5 collapsed-3=ab4eabe19c37 collapsed-4=8439b5d269f2 collapsed-5=181061e230e2 collapsed-6=a6a65a912c0e collapsed-7=aa5edc639fea vertical-1=a0fc1dc1b9db vertical-2=e51fd4252187 vertical-3=b0f70dc18c02 vertical-4=8e0b7c18dec3 vertical-5=5c50b0e50d90 vertical-6=bc12d625bfac vertical-7=fb23b83b3b74 theme-1=99f220655b53 theme-2=89fe2a60c032 theme-3=c81eea273184 theme-4=b358fdacbb36 theme-5=7b30f82aaa44 theme-6=c5a949dc10c5 theme-7=1410ac105a1a selection-1=eef408f094c7 selection-2=9d0a8c35e4b2 selection-3=270c36808f81 selection-4=7e4635b8611b selection-5=594255437dce selection-6=f42b33585049 selection-7=5de96835aa1c control-1=731cfec9e7fb control-2=7f1bd6e90f51 control-3=ba3a944379c7 control-4=587e41d107e4 control-5=d6c6334b8e80 control-6=ff3d903dfa39 control-7=3748d93d47da items-1=7023a74ee886 items-2=f3ccd8eeb368 items-3=60a924e66d52 items-4=fbc61f11d69a items-5=30f302700830 items-6=8e13d07c2904 items-7=59855877d9d4 content-1=c36804d02e83 content-2=8f73e18c69a7 content-3=2c29933a1276 content-4=266423836195 content-5=754701bbd73d content-6=1f1058cfa895 content-7=1d36fedf2c18 switch-1=79f0f7e9d77f switch-2=b97c8f16ba44 switch-3=ee40d749e7c8 switch-4=03865c9458ca switch-5=c2f772de202c switch-6=3394e4325c61 switch-7=44f09ef3c0d8 force-1=6ad9081beb2b force-2=79f1dc0e98da force-3=4cfb9725ccac force-4=9af5579042a9 force-5=b698d93659c5 force-6=c5814a3c6b7c force-7=8fae2b7ba06b semantic-1=3d0641ded182 semantic-2=1e7ed90d9839 semantic-3=9cdcccf81983 semantic-4=80fd54c734ce semantic-5=33303c48426c semantic-6=0c2fe6b44c49 semantic-7=4622baf67fe0 keyboard-1=33b31f77ce76 keyboard-2=1c9b0062527b keyboard-3=e8922ef471d5 keyboard-4=4fed01031044 keyboard-5=0ffe3c4dd711 keyboard-6=6dae6768cf18 keyboard-7=0f221ccee348 markup-1=e2e69e3e34c9 markup-2=5cecdca266f0 markup-3=cdc356f859a4 markup-4=1470b15aa243 markup-5=7a7c3c2fc403 markup-6=bcaf9205ae87 markup-7=2a68ae5dbf80 i-label-texts=44b6b7018030 i-label-bar=4c6311ac6414 i-icon-texts=e3faaa70aedf i-icon-bar=1bac43970d7f i-extra-texts=813116079a5c i-extra-bar=398621265ee3 i-title-texts=19ecd24bfc74 i-title-live=c18a1dd72606 i-disabled=1a3c073c33ce i-disabled-live=34ba20df0d90 i-danger=875e8f587369 i-danger-live=45694cba1ddf i-href=1e44ac1e4e52 i-href-long=fb10c4147f43 s-label-texts=e3e8de683f34 s-label-bar=61117965a8f9 s-icon-texts=fe9226ac53a6 s-icon-big=d93de920e781 s-children-many=c0293872e8d7 s-children-none=6a443dc47751 s-children-deep=00bc676e3c04 s-children-chain=f5f95524b348 s-disabled=d3ede05a2ee3 s-disabled-live=967377c775f9 s-offset=156927c0dc13 s-offset-wrong=74c4dd9e0c18 s-theme=a666f5da7843 s-theme-live=53b2fc25ac16 s-popup-render=466c958976aa s-popup-render-none=e6e6771ed9e1 g-label-texts=e1182c3f9347 g-label-bar=eb766299276b g-children=d6cb0422ec7d g-children-long=0f939e10c1ee d-dashed=d23e0dbb8dc4 d-dashed-live=0f030f6bc593 v-items-none=60a40e168ee5 v-items-same=c6744753f228 v-items-many=a40a82e2abb3 v-mode-wrong=76b854c81eaf v-mode-live=c91ba7a672be v-mode-row=edb97a4f19f5 v-theme-wrong=e46a28baf53b v-theme-live=b888f5e5fc37 v-selected=b19184afd90f v-selected-deep=10753ebf693a v-open=21f88283edd3 v-open-live=4be4f09e12d1 v-multiple=d3db126eda8f v-multiple-live=a2eb1dbe3c3c v-selectable=40eafd59b86d v-selectable-live=bfe8c9fd9577 v-collapsed=4a966b8fd465 v-collapsed-rapid=cd3871954abf v-collapsed-mode=db7ac0d0d083 v-indent=0cf4b6983cff v-indent-live=3df3aad356cc v-force=73b4db32aa01 v-force-live=b28ddd3e278d v-indicator-texts=ab198f0fab59 v-indicator-live=729ff490f65a v-overflow-label=9f2c0bda0baf v-overflow-label-live=129ad27755bb v-open-delay=1984b1d923e3 v-open-delay-wrong=ee72991bca33 v-close-delay=0e548ab1d68a v-close-delay-wrong=976d1081fca7 v-trigger=2f75045ac17c v-trigger-click=90ea366bc863 v-expand=99d8ffec555d v-expand-none=7d827e507866 v-tooltip=fcd1f09ed5a0 v-tooltip-live=aab662b5b6da v-class-names=af22cb5999fe v-class-names-live=5d81c89bf181 v-styles=370190d70434 v-styles-live=1f343c6bd2dc v-popup-render=a3ce59857b45 v-popup-render-live=644a56752394 w-item=b008a301d7a9 w-children=7cb2d63b84a7 w-children-live=73eabfa2d955 i-label-numbers=5ec7ad4386b9 i-extra-numbers=98c886798c63 i-href-texts=58ccf33e9205 s-label-numbers=395d9b178123 g-label-numbers=1746b663db48 s-disabled-typical=a3965c775c26 w-item-live=e29d2cfa3faa w-sub=9b0b51e60358 w-sub-live=0ea3e147fe40 w-group=eced82cb21c2 w-group-live=88174a85a6c7 w-divider=ff37137a9505 w-divider-live=9e4bdaf4f2a3 m-focus=f81c50ffcab5 m-focus-last=9c0999956c70 -->
