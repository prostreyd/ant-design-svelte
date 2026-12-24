# Skeleton specification

Status: **agreed, workflow stage 2 is done** (2026-12-17): the maintainer accepted Q1 to Q4 as proposed (option A where there are
options).

**Source.** The source code of Ant Design (React, Vue, Angular) was **not read** for this component. The comparison uses
documentation, change lists, issue trackers and black-box observation: the public React and Angular demos and the published
bundles of React and Vue drawn in Chromium.

| Source | Page | Checked |
|---|---|---|
| Ant Design (React) | <https://ant.design/components/skeleton>, bundles `antd` 4.24.16, 5.0.0, 5.10.0, 5.29.3, 6.7.4 | 2026-12-17 |
| Ant Design Vue | `components/skeleton/index.en-US.md` (docs text only), bundle `ant-design-vue` 4.2.6 | 2026-12-17 |
| NG-ZORRO (Angular) | `components/skeleton/doc/index.en-US.md` (docs text only), <https://ng.ant.design/components/skeleton/en> | 2026-12-17 |

## What it is

A gray outline of the content that is still loading: an avatar, a title and lines of text, or one separate shape (button,
field, avatar, picture, any box). It holds no data and is not interactive.

## Расхождения React / Vue / Angular

| Level | React 6.7 | Vue 4.2 | Angular | Difference | Proposal |
|---|---|---|---|---|---|
| Presence | `Skeleton` | `Skeleton` | `nz-skeleton` | none | **Core** |
| `active`, `avatar`, `title`, `paragraph` | yes | yes | yes | none | **Core** |
| `loading` | not set: the skeleton is shown | same | not set: not checked | none between React and Vue | **Core**, default `true` |
| `round` | yes | works, not documented | yes | Vue docs | **Core** |
| Shapes | Button, Avatar, Input, Image | the same four; Image is not documented | `nz-skeleton-element` with `nzType` | form | **Core**: one component per shape |
| Free box | `Skeleton.Node` | none | none | React-only | **Cheap React addition**: `SkeletonNode` |
| `size` of a shape | `large`, `medium`, `small`; avatar also a number | `large`, `default`, `small`; avatar also a number | as Vue | name of the middle size | **Core**: `medium`; `middle` and `default` are aliases, as in our Input and Select |
| Button `shape="square"` | same as the default shape since 5.0; a real square in 4.24 | same as the default shape | a real square | meaning | Q1 |
| `block` of button and input | yes; the input one is in the demo, not in the table | yes; the input one is not documented | not documented | | **Core** for both |
| Corners | button and input 4 px, square avatar 0 | same | 2, 0 and not measured | | Q3 |
| Semantic parts | `classNames`, `styles` (6.0): `root`, `header`, `section`, `avatar`, `title`, `paragraph`; shapes: `root`, `content` | none | none | React-only | **Cheap React addition** for `Skeleton`, objects only; shapes: Q4 |
| Global size | ConfigProvider `componentSize` | not checked | none | | v1.1, with ConfigProvider |
| a11y | an empty level 3 heading and a list of empty items are exposed | same elements | same elements | none is right | ours, Q2 |
| Reduced motion | the light keeps running | not checked | not checked | | ours, B9 |
| Forced colors | the bars are not visible | not checked | not checked | | ours, B10 |
| Events, methods | none | none | none | none | none |

## Value forms per prop (rule 5.2, item 4)

| Prop | React | Vue | Angular | Ours | Narrowing |
|---|---|---|---|---|---|
| `avatar` | boolean / object (`shape`, `size`) | same | same | `boolean \| SkeletonAvatarOptions` | none |
| `title` | boolean / object (`width`) | same | same | `boolean \| SkeletonTitleOptions` | none |
| `paragraph` | boolean / object (`rows`, `width`) | same | same | `boolean \| SkeletonParagraphOptions` | none |
| `width` of the title | number / string | same | same | `number \| string` | none |
| `width` of the paragraph | number / string / array of both | same | same | the same three | none |
| avatar `size` | number / keyword | same | same | `number \| SkeletonSize` | none |
| `children` | node | slot | content | `children` snippet | none |
| `classNames`, `styles` | object / function | none | none | object | **yes**, as in every component: no function form |

## Deprecation check (rule 5.3)

Nothing is struck through on the three pages. `size="default"` became `medium` in React 6; we take `medium` and keep the alias.

## API

### Skeleton

| Prop | Type | Default | Notes |
|---|---|---|---|
| `loading` | `boolean` | `true` | `false` shows `children` in place of the skeleton |
| `active` | `boolean` | `false` | a light runs over the shapes |
| `avatar` | `boolean \| { size?, shape? }` | `false` | `size` default `large`, as observed in React and Vue; `shape`: B4 |
| `title` | `boolean \| { width? }` | `true` | width: B3 |
| `paragraph` | `boolean \| { rows?, width? }` | `true` | rows and widths: B3 |
| `round` | `boolean` | `false` | fully rounded ends of the title and the lines |
| `children` | `Snippet` | — | the loaded content |
| `class`, `style`, `classNames`, `styles` | | | parts `root`, `header`, `section`, `avatar`, `title`, `paragraph` |
| rest | HTML attributes of the root | | the native `title` is taken by the prop |

### Shapes

| Component | Props | Size in the page |
|---|---|---|
| `SkeletonButton` | `active`, `size`, `shape` (`default`, `circle`, `round`, `square`: Q1), `block` | 80×40, 64×32, 48×24 |
| `SkeletonAvatar` | `active`, `size` (keyword or number), `shape` (`circle`, `square`) | 40, 32, 24 or the number |
| `SkeletonInput` | `active`, `size`, `block` | 200×40, 160×32, 120×24 |
| `SkeletonImage` | `active` | 96×96 with a 48 px drawing of a picture |
| `SkeletonNode` | `active`, `children` | 96×96, `children` in the middle |

All take `class`, `style` and the HTML attributes; `style` sets another width or height. The default `size` is `medium`.

## Behavior

- **B1.** `loading` true or not given: the skeleton, and `children` are not mounted. False: `children` only, without a wrapper
  of ours; with no `children`, nothing.
- **B2.** The skeleton takes the width of its container and never more (NG-ZORRO issue 6654). Title and lines are 16 px high,
  16 px between lines, 24 px under the title. It is as wide as its container, so space around it is a `padding` (or a box of
  the page): a `margin` is added to the width, as in Ant Design. A container that takes its width from its content (an
  `inline-block`, a cell of an automatic table) needs a width of its own. With an avatar: 16 px to the text, the title
  starts 12 px lower, 28 px under it.
- **B3.** Defaults, as observed in React and Vue. Title: 38 % of the width; 50 % beside an avatar; 100 % without a paragraph.
  Paragraph: 3 lines, or 2 with an avatar or without a title. The last line is 61 % wide, except beside an avatar with a
  title and at most 2 lines. A single `width` is of the last line; an array goes line by line, and the lines after its end
  keep the default. `rows` alone sets the number of lines: widths beyond it are not used.
- **B4.** The avatar is a circle, or a square when there is a title and no paragraph.
- **B5.** A number is pixels, a string is used as it is.
- **B6.** `title`, `paragraph` and `avatar` all false: an empty root.
- **B7.** A shape has the height of the real control of the same `size`, so the swap moves nothing (React issue 57114).
  `block` fills the width; a `circle` or a square button stays as wide as it is high. A shape is never wider than its container.
  In a crowded flex row or column it keeps its size (a circle stays a circle); a `block` shares the row. In a line of text it
  stands like the real Button and Input of its size, so the words do not move at the swap.
  What a `SkeletonNode` holds is cut by its box.
- **B8.** `active`: a light crosses every shape in 1.4 s, again and again, towards the end of the line (mirrored in RTL, unlike
  the React demo). Nothing changes size. The shapes keep their corners (React issue 36444).
- **B9.** `prefers-reduced-motion`: the light stops and the plain fill stays. Nothing is lost: it is the look without `active`.
- **B10.** Forced colors: every shape has an outline in a system color.
- **B11.** A wrong `size` or `shape`, and `rows` that is not a whole number from 0 up, throws outside production; in production
  the default is used.
- **B12.** Server markup equals the first client paint.

## A11y (Q2)

- A skeleton says nothing: no heading, no list, no role; the shapes are `aria-hidden`, what a `SkeletonNode` holds too.
- It is not focusable and is not a live region.
- The region that loads is marked by the page: `aria-busy="true"` on it, and one status message if the wait has to be spoken.
  The page of the component shows it.
- The root itself is not hidden, so a consumer may give it `role="status"` and `aria-label`.

## Colors

| Token | Light | Dark | What it paints |
|---|---|---|---|
| `--ads-skeleton-color` | `rgba(0, 0, 0, 0.06)` | `rgba(255, 255, 255, 0.12)` | the fill |
| `--ads-skeleton-color-highlight` | `rgba(0, 0, 0, 0.1)` | `rgba(255, 255, 255, 0.07)` | the light of `active`, over the fill |
| `--ads-skeleton-image-color` | `rgba(0, 0, 0, 0.25)` | `rgba(255, 255, 255, 0.25)` | the drawing of `SkeletonImage`, our own |

The fill is the one of the React demos (computed styles, 2026-12-17); fill and light together are its brightest color (15 %
black, 18 % white). The shapes carry no information, so WCAG 1.4.11 asks
no contrast of them. Sizes get tokens too (`--ads-skeleton-*`); heights of the shapes are the `--ads-control-height*` tokens.

## Dependencies

- **Whole (public components):** none, as planned.
- **Part or primitive (`internal/`):** none. Helpers: `semantic.ts`, `options.ts`, `env.ts`.
- **Shared state:** none.
- Card and Statistic will take Skeleton whole; `loading` of Modal and Drawer can follow.
- **`internal/config`** (2026-12-18, with ConfigProvider): the `size` of SkeletonAvatar, SkeletonButton and SkeletonInput defaults to the `componentSize` of the providers above (`specs/config-provider.md`, C1, C7, C8).

## Scope v1.0 (section 5.4)

- **Core:** `Skeleton`, `SkeletonButton`, `SkeletonAvatar`, `SkeletonInput`, `SkeletonImage`.
- **Cheap React additions:** `SkeletonNode`, `classNames` and `styles` of `Skeleton`.
- **Reserved for v1.1:** the default `size` from ConfigProvider (the same name, read when the prop is not given).
- **Not taken:** the function form of `classNames` / `styles`; `active` inside `avatar` (React documents that it works only on
  its own); `Skeleton.Title` (in the Vue bundle, documented nowhere); `loading` of a shape (React issue 25039, an `{#if}` does
  it); a delay (NG-ZORRO issue 9798, refused there too); ready skeletons of a table or a card (React issue 20574).

## Quality matrix

| Row | Status | Where |
|---|---|---|
| WAI-ARIA | test | `tests/Skeleton.test.ts` |
| Forced colors | test | `e2e/forced-colors.spec.ts` |
| IME | n/a | a skeleton takes no text input |
| Touch | n/a | a skeleton has no control: it takes no press |
| Browsers | test | `e2e/skeleton.spec.ts` |
| Browser floor | test | `npm run test:floor`: the CSS audit only; a Skeleton has no behavior, and no check of its own runs there |
| Screen reader | n/a | a skeleton says nothing by design (Q2) |

## Решения владельца (2026-12-17)

- **Q1. `shape="square"` of the button.** A: a real square, for a button with only an icon (Angular, React 4, React issue
  36119). B: as React 6 and Vue, where it looks the same as the default shape. C: not taken. Accepted: A.
- **Q2. Screen reader.** A: the skeleton is silent, the page marks the region. B: every skeleton says "Loading", which a list
  of ten says ten times. Accepted: A, and the matrix row `n/a`.
- **Q3. Corners of the shapes.** A: the ones of our real Button and Input of the same size, and 6 px on a square avatar, so the
  corner does not change at the swap. B: as React: 4 px, and 0 on a square avatar. Accepted: A.
- **Q4. Scope.** The table as a whole. The shapes are one element, so they take `class` and `style` and not `classNames` /
  `styles` (a narrowing of React; can be added later without a break). Accepted as written.

## Список тестов

- `tests/Skeleton.test.ts`: B1, B3 to B6, B11, the parts, A11y, axe. `tests/SkeletonServer.test.ts`: B12.
- `tests/commonProps.test.ts`: the six components in the table.
- `e2e/skeleton.spec.ts` (three engines): the geometry of B2, B3 and B7 against the real Button and Input, B8 in both
  directions, B9, a narrow container.
- `e2e/forced-colors.spec.ts`: B10.
- `tests/docs/skeleton-page.test.ts`, `docs/e2e/site.spec.ts`: the page.
