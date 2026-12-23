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

<!-- three-views runs: horizontal-1=af669a96f25a horizontal-2=49ce28e589b8 horizontal-3=ab4d67a85bd5 horizontal-4=f6d829a66b19 horizontal-5=4b58cdeb6a0f horizontal-6=bfc9b18f8ac4 horizontal-7=970270723caf inline-1=d496d4d65a6c inline-2=bad5956c5859 inline-3=2f86cda23449 inline-4=48c979f684a9 inline-5=b719fd251245 inline-6=4964de201b5f inline-7=0d59c1860748 collapsed-1=a41d3857f917 collapsed-2=aa001da2cbcd collapsed-3=288f3921414a collapsed-4=9149950c6ce0 collapsed-5=1b8dd15986ad collapsed-6=f6cde8ad879c collapsed-7=d122615a8b28 vertical-1=f44c195db0cc vertical-2=5640670b08fb vertical-3=ba084e62da10 vertical-4=bbf47561ec8a vertical-5=8e6f81a9ea33 vertical-6=1d557fe8b3be vertical-7=ac8047cef562 theme-1=1110f1b01174 theme-2=a0da655c1759 theme-3=b4e346620f36 theme-4=7921f52a946e theme-5=b7c98865632f theme-6=83dd7494dba0 theme-7=40e574cc7044 selection-1=f656aeb6cfc6 selection-2=d4583c00db0f selection-3=984ddc388055 selection-4=95bd158ba3c7 selection-5=6d4bd3d04b0f selection-6=2464802832ca selection-7=1d0d298d8c66 control-1=e59658f94c37 control-2=ebf92b2b0de4 control-3=d00aab22ba9f control-4=76a1ba0a422a control-5=c4a18aecd01c control-6=9244b49f6497 control-7=2b58267af05b items-1=66be07f43f06 items-2=ae4a46a10a56 items-3=30437dda3262 items-4=8a032fbae638 items-5=b66940a9311b items-6=6808cf5cf23f items-7=e575ad125376 content-1=6cb1509ace35 content-2=4e5e8b2c3c8d content-3=61e24ee637fd content-4=220ff0c2d8ad content-5=e6fa4b68d141 content-6=6741d2193cbb content-7=e11f25c73196 switch-1=0601a9a5ac24 switch-2=1d9125f8e2ac switch-3=e36d2fe0f583 switch-4=bb09cf3ca47f switch-5=fc822b2db360 switch-6=0e147e473487 switch-7=804304d9bbcf force-1=5970cbbc8885 force-2=c919212764c3 force-3=18bbe79856e6 force-4=44887b514809 force-5=a4eca5bc1107 force-6=55c4c6de455e force-7=0b203489a524 semantic-1=5df374601e5a semantic-2=3fd5dc8de637 semantic-3=ffecd10212af semantic-4=ad77d8e20e6d semantic-5=6c8c34e142c5 semantic-6=bd25d052901c semantic-7=7b7ad1793a4b keyboard-1=e34619e4f57d keyboard-2=f67071a92a69 keyboard-3=f742bd382fde keyboard-4=8716ab94e563 keyboard-5=043435a431dc keyboard-6=4c8949d65dd2 keyboard-7=fcbcb8579c2f markup-1=3125b8045e00 markup-2=6acd7bfe118b markup-3=cbeb6aea44a1 markup-4=adbbb193bc59 markup-5=e85dac381138 markup-6=eb0cc9af26da markup-7=f9d1d294fbe5 i-label-texts=8a949221a13c i-label-bar=6df0acfaa581 i-icon-texts=4a4dad4c723e i-icon-bar=0fefb28a027f i-extra-texts=c8daf5727d46 i-extra-bar=9a7475933d14 i-title-texts=8440600f4886 i-title-live=88ff8fedf70a i-disabled=9422645bb2fc i-disabled-live=82aa5ae1c795 i-danger=d5f9e8568054 i-danger-live=05206ca1f331 i-href=29298cdcdbc5 i-href-long=39e00ebcf2d0 s-label-texts=ef631a1cd803 s-label-bar=a3b36a16a913 s-icon-texts=25890d437a35 s-icon-big=c17ef9792586 s-children-many=ad395e41f245 s-children-none=44e6f6943852 s-children-deep=105dd4960641 s-children-chain=62ae23e0a9af s-disabled=58be1f57b8b8 s-disabled-live=6eb9fe949349 s-offset=dcdaf64bbc5b s-offset-wrong=beb088d4da39 s-theme=865a21906385 s-theme-live=591003ff30c7 s-popup-render=53fcd24f0c9c s-popup-render-none=371639cdab0d g-label-texts=6549ac6534b3 g-label-bar=2d125eecbd59 g-children=74a81fbad42b g-children-long=e7fc98de1bad d-dashed=28570b10e9ba d-dashed-live=ebc3fa44d08f v-items-none=4547a0acdbb3 v-items-same=24eee7e35389 v-items-many=a81e2af1d3c8 v-mode-wrong=3e42441825c5 v-mode-live=c91f4dd3b7c7 v-mode-row=7715dc7e6f2b v-theme-wrong=ae256031c228 v-theme-live=95b16d2a01cb v-selected=748868dcc50b v-selected-deep=dd7ac48df1a6 v-open=1cf587a93e10 v-open-live=117a57cb0449 v-multiple=13763cb524b2 v-multiple-live=d8f0ed874d7e v-selectable=c9596060ebe1 v-selectable-live=8a7b53a1048d v-collapsed=e29ff1e4a84a v-collapsed-rapid=cdfdb488836e v-collapsed-mode=c4c387db936a v-indent=852e9748dd47 v-indent-live=d42bfc427b59 v-force=9613c19e9303 v-force-live=edbf86938c20 v-indicator-texts=2e22edfc074e v-indicator-live=ecef89d7711a v-overflow-label=6fe3cb34dea8 v-overflow-label-live=53eb74b7b2f0 v-open-delay=24f7a1a1568c v-open-delay-wrong=9547d623127e v-close-delay=ec3d8f39c309 v-close-delay-wrong=06519ed35309 v-trigger=d142c92c5226 v-trigger-click=45a03acdea3a v-expand=20981cf76f07 v-expand-none=d82bc24927c9 v-tooltip=42e12e0665ba v-tooltip-live=dd51154172a3 v-class-names=80878be9459f v-class-names-live=1134c411490f v-styles=c77d94d079d2 v-styles-live=b343c852632a v-popup-render=647843058e82 v-popup-render-live=fa046a6a2dda w-item=7cab303b9692 w-children=ce7839db84fd w-children-live=f137a578eb05 i-label-numbers=de4f7c726520 i-extra-numbers=568828fd97f2 i-href-texts=b06abcb8abff s-label-numbers=0befa2565bf2 g-label-numbers=b42b6e137a7b s-disabled-typical=4061d68c096f w-item-live=fb9636aec92c w-sub=1a7395fff8f2 w-sub-live=e9b2cd807931 w-group=4657d40b4e09 w-group-live=13d9a6201eec w-divider=46651bf760eb w-divider-live=901771eb6c25 m-focus=48e3f8fc7bbe m-focus-last=b0c4091267a7 -->
