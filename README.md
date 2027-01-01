# svelte-ant-design

An independent UI component library for **Svelte 5**, with an API inspired by
Ant Design.

**Documentation and live examples:** <https://prostreyd.github.io/ant-design-svelte/>
(English, Russian and Chinese).

> API вдохновлён Ant Design (MIT). Реализация оригинальная для Svelte, кроме двух картинок `Empty`: это рисунки Ant
> Design (MIT, см. [THIRD-PARTY-NOTICES.md](./THIRD-PARTY-NOTICES.md)).
>
> *(The API is inspired by Ant Design (MIT). The implementation is original for Svelte, except the two pictures of
> `Empty`, which are the drawings of Ant Design (MIT).)*

> В ходе разработки использовался ИИ для помощи в коде, тестах и документации.
> Весь код прошёл ручную проверку и тестирование.
>
> *(AI tools were used during development to help with code, tests, and documentation.
> All code was manually reviewed and tested.)*

## Status

Version `0.36.10`. Available components: `Alert` (with `AlertErrorBoundary`), `Badge` (with `BadgeRibbon`), `Button`, `Card` (with `CardMeta` and `CardGrid`), `Checkbox` (with `CheckboxGroup`), `DatePicker` (with `DateRangePicker`, languages from `svelte-ant-design/locales`), `Divider`, `Dropdown`, `Empty`, `Form` (with `FormItem`), `Grid` (`Row`, `Col` and `Breakpoints`), `Icon` (848 icons of the Ant Design set, from `svelte-ant-design/icons`), `Input` (with `InputTextArea`, `InputPassword`, `InputSearch` and `InputOTP`), `Menu` (with `MenuItem`, `MenuSubMenu`, `MenuItemGroup` and `MenuDivider`), `Pagination`, `Popconfirm`, `Popover`, `Radio` (with `RadioButton` and `RadioGroup`), `Select` (with `SelectOption` and `SelectOptGroup`), `Skeleton` (with `SkeletonAvatar`, `SkeletonButton`, `SkeletonImage`, `SkeletonInput` and `SkeletonNode`), `Space` (with `SpaceItem`, `SpaceCompact` and `SpaceAddon`), `Spin`, `Switch`, `Tabs` (with `TabPane`), `Table` (with `TableColumn`, `TableColumnGroup` and the `TableSummary` parts), `Tag` (with `CheckableTag` and `CheckableTagGroup`), `TimePicker` (with `TimeRangePicker`), `Tooltip`, `Tree` (with `DirectoryTree` and `TreeNode`), `Typography` (with `TypographyTitle`, `TypographyParagraph`, `TypographyText` and `TypographyLink`), `Message` (the `message` calls and `MessageHost`), `Modal` (the `Modal` component, the `modal` calls and `ModalHost`), `Drawer`, `Notification` (the `notification` calls and `NotificationHost`), `ConfigProvider` (the language, direction, size, theme and defaults of the components inside, and `getConfig`). More components are planned.

## Browser support

Chrome 89, Firefox 85 and Safari 15.4, and newer versions. The tests of every change run in the latest Chromium, Firefox
and WebKit. The lowest versions run in a smoke test of every change too, and a release waits for it (`npm run test:floor`:
Chromium 90, the nearest build to Chrome 89 that is available, Firefox 85 and WebKit 15.4). Not tested: a real Safari on macOS or iOS, and touch
devices. A newer feature that an older browser lacks falls back to the plain look: the high-contrast block (before
Firefox 89 and in Safari), `color-scheme` (before Firefox 96) and `overscroll-behavior` (before Safari 16). A
`Card` with cells shows its padding until the script runs where `:has()` is not known (before Chrome 105 and Firefox 121).

## Screen readers

Most components have automated tests with a real screen reader, Orca with Firefox on Linux (`screen-reader/`), and a
release waits for them. They cover the main cases, not every state. Not checked with any screen reader: `Alert`, `Badge`, the tabs of `Card`,
`Popconfirm`, `Popover`, `Tabs`, `Tag` and `Tree`. `Grid`, `Skeleton`, `Divider` and `ConfigProvider` add nothing to be read (a titled `Divider` is read as its title). Not checked at all: NVDA, JAWS, VoiceOver and the screen
readers of phones.

## Installation

```sh
npm install svelte-ant-design
```

Requires `svelte` `^5.0.0` as a peer dependency. The package has four runtime dependencies (all MIT), each used in one place:
[`@rc-component/async-validator`](https://www.npmjs.com/package/@rc-component/async-validator) checks the rules of `Form`;
[`dayjs`](https://www.npmjs.com/package/dayjs) does the date math of the pickers, behind one file;
[`@ant-design/icons-svg`](https://www.npmjs.com/package/@ant-design/icons-svg) is the data of the drawings of `Icon`;
[`@ant-design/colors`](https://www.npmjs.com/package/@ant-design/colors) makes the palettes: the second color of the two-tone
icons and the shades of a `ConfigProvider` theme color. The
rest of the library is an original implementation, except the two pictures of `Empty`, which are the drawings of Ant Design
(MIT License, Copyright (c) 2015-present Ant UED; [THIRD-PARTY-NOTICES.md](./THIRD-PARTY-NOTICES.md)).

## Usage

Import the design tokens once in your application entry point. Without them, the
components render unstyled.

```ts
import 'svelte-ant-design/tokens.css';
```

```svelte
<script lang="ts">
  import { Button } from 'svelte-ant-design';
</script>

<Button type="primary" onclick={() => console.log('clicked')}>Save</Button>
```

Import components by name. The package is ESM and declares `sideEffects: ["**/*.css"]`, so a
bundler that supports tree shaking leaves out the components you do not use. This is checked with
Vite in `tests/packaging`; other bundlers are not covered.

See the [Button](https://prostreyd.github.io/ant-design-svelte/components/button/),
[Checkbox](https://prostreyd.github.io/ant-design-svelte/components/checkbox/),
[DatePicker](https://prostreyd.github.io/ant-design-svelte/components/date-picker/),
[Dropdown](https://prostreyd.github.io/ant-design-svelte/components/dropdown/),
[Form](https://prostreyd.github.io/ant-design-svelte/components/form/),
[Grid](https://prostreyd.github.io/ant-design-svelte/components/grid/),
[Icon](https://prostreyd.github.io/ant-design-svelte/components/icon/),
[Input](https://prostreyd.github.io/ant-design-svelte/components/input/),
[Menu](https://prostreyd.github.io/ant-design-svelte/components/menu/),
[Pagination](https://prostreyd.github.io/ant-design-svelte/components/pagination/),
[Radio](https://prostreyd.github.io/ant-design-svelte/components/radio/),
[Select](https://prostreyd.github.io/ant-design-svelte/components/select/),
[Space](https://prostreyd.github.io/ant-design-svelte/components/space/),
[Alert](https://prostreyd.github.io/ant-design-svelte/components/alert/),
[Divider](https://prostreyd.github.io/ant-design-svelte/components/divider/),
[Spin](https://prostreyd.github.io/ant-design-svelte/components/spin/),
[Switch](https://prostreyd.github.io/ant-design-svelte/components/switch/),
[TimePicker](https://prostreyd.github.io/ant-design-svelte/components/time-picker/),
[Tooltip](https://prostreyd.github.io/ant-design-svelte/components/tooltip/),
[Popover](https://prostreyd.github.io/ant-design-svelte/components/popover/),
[Popconfirm](https://prostreyd.github.io/ant-design-svelte/components/popconfirm/),
[Table](https://prostreyd.github.io/ant-design-svelte/components/table/),
[Tree](https://prostreyd.github.io/ant-design-svelte/components/tree/),
[Empty](https://prostreyd.github.io/ant-design-svelte/components/empty/),
[Tag](https://prostreyd.github.io/ant-design-svelte/components/tag/),
[Badge](https://prostreyd.github.io/ant-design-svelte/components/badge/),
[Tabs](https://prostreyd.github.io/ant-design-svelte/components/tabs/),
[Card](https://prostreyd.github.io/ant-design-svelte/components/card/),
[Skeleton](https://prostreyd.github.io/ant-design-svelte/components/skeleton/),
[Typography](https://prostreyd.github.io/ant-design-svelte/components/typography/),
[Message](https://prostreyd.github.io/ant-design-svelte/components/message/),
[Modal](https://prostreyd.github.io/ant-design-svelte/components/modal/),
[Drawer](https://prostreyd.github.io/ant-design-svelte/components/drawer/),
[Notification](https://prostreyd.github.io/ant-design-svelte/components/notification/) and
[ConfigProvider](https://prostreyd.github.io/ant-design-svelte/components/config-provider/) pages of the documentation site for
examples and the API tables, or [`src/lib/Button/README.md`](./src/lib/Button/README.md),
[`src/lib/Checkbox/README.md`](./src/lib/Checkbox/README.md),
[`src/lib/DatePicker/README.md`](./src/lib/DatePicker/README.md),
[`src/lib/Dropdown/README.md`](./src/lib/Dropdown/README.md),
[`src/lib/Form/README.md`](./src/lib/Form/README.md),
[`src/lib/Grid/README.md`](./src/lib/Grid/README.md),
[`src/lib/Icon/README.md`](./src/lib/Icon/README.md),
[`src/lib/Input/README.md`](./src/lib/Input/README.md),
[`src/lib/Menu/README.md`](./src/lib/Menu/README.md),
[`src/lib/Pagination/README.md`](./src/lib/Pagination/README.md),
[`src/lib/Radio/README.md`](./src/lib/Radio/README.md),
[`src/lib/Select/README.md`](./src/lib/Select/README.md),
[`src/lib/Space/README.md`](./src/lib/Space/README.md),
[`src/lib/Alert/README.md`](./src/lib/Alert/README.md),
[`src/lib/Divider/README.md`](./src/lib/Divider/README.md),
[`src/lib/ConfigProvider/README.md`](./src/lib/ConfigProvider/README.md),
[`src/lib/Spin/README.md`](./src/lib/Spin/README.md),
[`src/lib/Switch/README.md`](./src/lib/Switch/README.md),
[`src/lib/TimePicker/README.md`](./src/lib/TimePicker/README.md),
[`src/lib/Tooltip/README.md`](./src/lib/Tooltip/README.md),
[`src/lib/Popover/README.md`](./src/lib/Popover/README.md),
[`src/lib/Popconfirm/README.md`](./src/lib/Popconfirm/README.md),
[`src/lib/Table/README.md`](./src/lib/Table/README.md),
[`src/lib/Tree/README.md`](./src/lib/Tree/README.md),
[`src/lib/Empty/README.md`](./src/lib/Empty/README.md),
[`src/lib/Tag/README.md`](./src/lib/Tag/README.md),
[`src/lib/Badge/README.md`](./src/lib/Badge/README.md),
[`src/lib/Tabs/README.md`](./src/lib/Tabs/README.md),
[`src/lib/Card/README.md`](./src/lib/Card/README.md),
[`src/lib/Skeleton/README.md`](./src/lib/Skeleton/README.md),
[`src/lib/Typography/README.md`](./src/lib/Typography/README.md),
[`src/lib/Message/README.md`](./src/lib/Message/README.md),
[`src/lib/Modal/README.md`](./src/lib/Modal/README.md),
[`src/lib/Drawer/README.md`](./src/lib/Drawer/README.md) and
[`src/lib/Notification/README.md`](./src/lib/Notification/README.md) in the repository.

### Colors and contrast

In the light theme the colors are the values of the Ant Design token documentation, so the components look
like Ant Design. Those values do not reach WCAG AA for text: white on the primary fill is 4.10:1 and on the
danger fill 3.27:1 (4.5:1 is needed), the off track of a switch is 1.84:1 against a white page and the border of
an unchecked checkbox or the border of an input 1.41:1 (3:1 is needed). For a contrast guarantee import one more file after the tokens:

```ts
import 'svelte-ant-design/tokens.css';
import 'svelte-ant-design/tokens-accessible.css';
```

It darkens the fills, the link and text colors, the switch tracks, the checkbox border and the input border, placeholder and count, the selected item, the group title and the danger item of the menu, the green and amber icons of the `Message`, the `Notification` and the static dialogs of the `Modal`, the close button of the `Notification`, the ellipsis of the `Pagination`, the description of a spin and the fullscreen mask of a spin; every text pair is then at least 4.5:1.
It also darkens the typography: the type colors (secondary, success, warning, danger), links and the copy and edit buttons.
The dark theme needs no extra file. The contrast tests run with the accessible file.

### Narrow screens

On a screen narrower than 400 px `tokens.css` makes boxes, texts and paddings smaller, so that components fit a phone of
320 px: a medium control is 28 px high with a 13 px text, a large one 36 px, a small one stays 24 px. Some layouts change
too: a compact block with a date or time field and three controls or more takes a column, an `inline` form becomes
vertical, and the popups of a menu stay inside the screen. A variable that you declare in your own `:root` wins at every
width.

### Dark theme

`tokens.css` does not touch the rest of your page: it sets no `color-scheme` for the light
theme. For the dark palette set `data-theme="dark"` on the `<html>` element; that selector also
sets `color-scheme: dark`. For one part of a page, or for a brand color, radius or font, use a `ConfigProvider` with a
`theme` ([`src/lib/ConfigProvider/README.md`](./src/lib/ConfigProvider/README.md)).

## Development

```sh
npm install
npm run dev        # documentation site (SvelteKit, in docs/), with live reload
npm test           # unit and accessibility tests of the library and of the site content (Vitest)
npm run test:coverage
npm run test:e2e   # library tests in Chromium, Firefox and WebKit (Playwright)
npm run check      # svelte-check (type checking of the library)
npm run check:docs # svelte-check of the documentation site
npm run lint       # ESLint
npm run package    # build dist/ with svelte-package
```

The browser tests run in Chromium, Firefox and WebKit. Install them once, and again after Playwright is
updated (the builds belong to a version of Playwright):

```sh
npx playwright install chromium firefox webkit   # on Linux add --with-deps for the system packages
```

The documentation site lives in `docs/` and imports the library from `src/lib`, so its examples
always show the code in the repository. To build it the way GitHub Pages serves it and test the result:

```sh
BASE_PATH=/ant-design-svelte npm run build   # static site in docs/build
BASE_PATH=/ant-design-svelte npm run test:docs   # link and SEO check, then browser tests
```

(On Windows `cmd` set the variable first: `set BASE_PATH=/ant-design-svelte`.) Leave `BASE_PATH` unset to
build and test the site at the root of a local server.

## Contributing

Issues and pull requests are welcome. Please run `npm test`, `npm run check`, and
`npm run lint` before opening a pull request.

## License

[MIT](./LICENSE)
