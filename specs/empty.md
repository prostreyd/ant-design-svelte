# Empty specification

Status: **agreed with the maintainer on 2026-12-03 (workflow stage 2 done): Q1 D, Q2 A, Q3 A, Q4 B, Orca needed, P1 to P12
accepted as written** (see "Agreed decisions"). **Implemented, tested and documented (workflow stages 3 to 6, 2026-12-03)**; what
implementation found out is in "Implementation notes". Not committed: it waits for the maintainer's "запуш".

**Source.** The source code of Ant Design (React, Vue, Angular) was **not read** for this component. The comparison uses
documentation, changelogs, the issue trackers and black-box observation of the public demos (CLAUDE.md sections 2, 5.3 and 9.2).
**The two built-in pictures are not ours**: they are Ant Design's own drawing, copied with its notice (see "Third-party drawing").
One accident is recorded under "Исходник, консультации".

| Source | Page | Version / date checked |
|---|---|---|
| Ant Design (React) | <https://ant.design/components/empty> (the page's markdown and its `semantic.md`) | the published page, 2026-12-03 |
| Ant Design Vue | `components/empty/index.en-US.md` in the repository (docs text only; standing permission) | `main` branch, 2026-12-03 |
| NG-ZORRO (Angular) | `components/empty/doc/index.en-US.md` in the repository | `master` branch, 2026-12-03 |
| NG-ZORRO usage examples | `components/empty/demo/basic.ts`, `simple.ts`, `customize.ts` (the code the docs page shows to a user; not the component) | `master` branch, 2026-12-03 |
| Changelogs | React `CHANGELOG.en-US.md` (6.x line), Vue `next/CHANGELOG.en-US.md`, NG-ZORRO `CHANGELOG.md` | 2026-12-03 |
| Issue trackers | React 24276, 46047, 48124, 56510, 58148, 58152, 59101, 59128; NG-ZORRO 2768, 4921, 6905 (GitHub API, code removed) | 2026-12-03 |
| Black-box | the public Empty demos of ant.design, antdv.com and ng.ant.design, and the React ConfigProvider demo; Chromium under Playwright, 1280 px | 2026-12-03 |

## What it is

A placeholder for "there is nothing here": a picture, a line of text under it and, when needed, actions (a button "Create").
It is in all three libraries. It holds no data, has no focus, no keyboard behavior, no callbacks and no methods.

Exports: **`Empty`**. Files: `src/lib/Empty/Empty.svelte`, `EmptyDefaultImage.svelte`, `EmptySimpleImage.svelte`, `types.ts`.

## Black-box findings (2026-12-03)

1. **Parts.** A root with up to three children: the picture box, the description, the footer. The footer and the description are
   absent when there is nothing for them.
2. **Geometry.** Root: centered text, 14 px / 22 px, `margin-inline: 8px`. Picture box: **100 px** high for the default picture
   and for a custom one, **40 px** for the simple one; 8 px under it. The footer has 16 px above it.
3. **The simple picture changes the spacing in React and Vue:** a 40 px box and `margin-block: 32px` on the root. In Angular,
   `nzNotFoundImage="simple"` draws the small picture in the 100 px box with no block margin (NG-ZORRO 6905, open).
4. **A small look inside other components.** A Select with no matches draws Empty with a 35 px picture in **all three**; React
   does the same in TreeSelect, Cascader and Transfer (`margin-block: 8px`), and Table draws the simple 40 px one. It is not a public prop in any of the three. It comes from the default empty state of ConfigProvider, so the import
   analysis of 2026-11-17 did not see Select as a consumer.
5. **Text color.** React 6: `rgba(0,0,0,0.45)` for every picture. Vue: 0.88 with the default picture, 0.25 with the simple one.
   Angular: 0.85 and 0.25. The pictures differ in color too.
6. **ARIA.** No role and no ARIA on the root in any of the three. React's built-in pictures carry an SVG `<title>` "No data", so
   the accessibility tree holds **image "No data" and then the text "No data"**. Vue and Angular have an **image with no name**.
7. **A string `image`** is drawn as `<img>`. Its `alt` is "empty" in the three demos (not translated, says nothing).

8. **The pictures are the same drawing in the three** (an inbox with a sheet and a speech bubble; the simple one is the
   inbox alone). Compared as pictures: the clones of the rendered SVG were drawn as outlines at one size and subtracted pixel by
   pixel, without reading their path data. Simple: Vue and Angular identical, React differs in 23 of about 9100 drawn pixels.
   Default: Vue and Angular identical, React 6 has one shape less (7 and 8), neutral grays and differs in 1911 of 14600 pixels.
   None of the three takes the drawings from a shared package (manifests of antd 6.7.2, ant-design-vue 4.2.6, ng-zorro-antd
   22.2.1): each ships its own copy, under MIT (React: "Copyright (c) 2015-present Ant UED").

## Public record (changelogs and trackers)

- React PR 59128 (open, 2026-08-27): the built-in picture and the description are both read ("No data" twice). It proposes to
  hide the picture while a description is shown. This confirms finding 6.
- React 58148, 58152 and NG-ZORRO 4921: the built-in picture looked wrong in a dark theme (colors written into the drawing). The
  colors have to be tokens.
- React 59101 and the changelog entry of 59117: `description={0}` must be drawn; it was lost to a truthiness check.
- NG-ZORRO 2768: `null` as the description means "no description".
- React 48124: choosing the simple picture changed the color of the text, which users did not expect.
- React 24276: the empty state looked different from one component to another.
- NG-ZORRO 6905 (open): the simple picture does not look like the simple empty state of Ant Design.
- React 46047: a table shows its empty state while loading (a concern of Table, not of Empty).

## Differences React / Vue / Angular (CLAUDE.md section 5.2)

| Level | React 6 | Vue (docs markdown) | Angular | Difference | Decision |
|---|---|---|---|---|---|
| **Presence** | `Empty` | `a-empty` | `nz-empty` | all three | Core |
| **Text** | `description` | `description` (prop or slot) | `nzNotFoundContent` | name in Angular | `description` |
| **Picture** | `image` | `image` (prop or slot) | `nzNotFoundImage` | name in Angular | `image` |
| **Built-in pictures** | `Empty.PRESENTED_IMAGE_DEFAULT`, `_SIMPLE` | the same two | the default one with no prop; `nzNotFoundImage="simple"`, a keyword | form of the choice | Q2 |
| **Actions** | children | default slot | `nzNotFoundFooter` | form | `children` |
| **Picture style** | `styles.image`; `imageStyle` is deprecated | `imageStyle` | none | React deprecated it | not taken, replacement `styles.image` |
| **Semantic parts** | `classNames`, `styles` (`root`, `image`, `description`, `footer`) | none | none | React only, cheap here | taken, objects only |
| **Element ref** | `nativeElement` | none | none | React only | not taken (as in Checkbox and Input: `id` or a wrapper) |
| **Events, methods** | none | none | none | none | none |
| **Simple picture** | 40 px, 32 px margins | 40 px, 32 px margins | 100 px box, no margins | Angular differs | React |
| **Empty list of Select** | small Empty | small Empty | small Empty | none | Q4 |
| **Global default** | ConfigProvider `renderEmpty` | ConfigProvider | `NZ_CONFIG` `nzDefaultEmptyContent` | all three | v1.1 (ConfigProvider) |
| **Behavior** | static | static | static | none | Core |
| **A11y** | picture named "No data", read twice | unnamed picture | unnamed picture | none of them is right | ours (A11y below) |

## Value forms per prop (rule 5.2, item 4)

| Prop | React | Vue | Angular | Svelte | Narrower? |
|---|---|---|---|---|---|
| `description` | node (string, number, element, `false`, `null`) | string, slot, `false` | string, template, `null` | `string \| number \| Snippet \| false \| null` | no |
| `image` | node; a string is a URL; preset constants | string (URL), slot | string (URL or the keyword `'simple'`), template | `'default' \| 'simple' \| string (URL) \| Snippet \| false \| null` (Q2) | no |
| footer | node (children) | slot | string, template | `children` snippet (a plain text between the tags is a snippet in Svelte) | no |
| `classNames`, `styles` | object or function | none | none | object | **yes**: the function form is not taken, as in every component of the library (a consumer computes the object in `$derived`) |

**Deprecated, not taken:** `imageStyle` (React; the chain is `imageStyle` → `styles.image`).

## API

| Prop | Svelte type | Default | Contract |
|---|---|---|---|
| `description` | `string \| number \| Snippet \| false \| null` | `'No data'` | The text under the picture. `false`, `null` and `''` draw no description. `0` is shown. A string is text, never HTML. |
| `image` | `'default' \| 'simple' \| (string & {}) \| Snippet \| false \| null` | `'default'` | The picture. Any other string is the URL of an `<img>`. A snippet replaces the picture. `false`, `null` and `''` draw no picture. |
| `imageAlt` | `string` | none | The text alternative of the built-in or URL picture (A1 to A3). |
| `children` | `Snippet` | none | The footer: actions under the text. |
| `classNames` | `Partial<Record<'root' \| 'image' \| 'description' \| 'footer', string>>` | none | Classes appended to the part. |
| `styles` | `Partial<Record<'root' \| 'image' \| 'description' \| 'footer', Record<string, string \| number>>>` | none | Inline styles of the part, the Switch contract. |
| `class`, `style` | `string` | none | On the root; `classNames.root` and `styles.root` are added to them. |
| Native attributes | `HTMLAttributes<HTMLDivElement>` | none | Forwarded to the root `<div>`. |

No events and no methods, so the page has no method table.

## Behavior

- **R1.** With no props: the default picture and the text "No data".
- **R2. Description.** As the API row. When there is none, no element is drawn for it.
- **R3. Picture.** As the API row. `'simple'` is 40 px high and gives the root `margin-block: 32px`; every other picture has a
  100 px box and no block margin.
- **R4. URL picture.** `<img>` with the box height and `max-width: 100%`. A picture that fails to load is left to the browser (its
  `alt` is shown).
- **R5. Snippet picture.** Drawn centered in the box (P3).
- **R6. Footer.** Drawn only when `children` is given; a footer that renders nothing takes no space.
- **R7. Reactivity.** Every prop may change while the component is shown.
- **R8. Server render.** The server markup is the client markup.
- **R9. Narrow containers.** The picture shrinks with the container; a long word in the text wraps.
- **R10. Direction.** Centered, nothing changes in a right-to-left page.

## A11y

The root has no role and is not a live region: an empty state is ordinary content. A result that changes (a search with no
matches) is announced by the page or by the component that owns the result, as our Select already does.

- **A1.** While a description is shown, the built-in and URL pictures are decorative (`aria-hidden="true"`, `alt=""`): the text is
  read once.
- **A2.** With no description, the built-in and URL pictures are an image named "No data", so the state is not silent.
- **A3.** `imageAlt` replaces the name in both cases; `imageAlt=""` hides the picture.
- **A4.** A snippet picture is left as the consumer wrote it.
- **A5.** axe finds nothing critical or serious in every form.

## Colors, tokens and sizes

| Token | Light | Dark | What it paints |
|---|---|---|---|
| `--ads-empty-image-strong` | `#bfbfbf` | `#4f4f4f` | default picture: the back of the box |
| `--ads-empty-image-line` | `#d9d9d9` | `#3e3e3e` | default: the front of the box and the bubble; simple: the lines |
| `--ads-empty-image-shadow` | `#f0f0f0` | `#303030` | default: the shadow |
| `--ads-empty-image-fill` | `#f5f5f5` | `#272727` | default: the sheet; simple: the shadow |
| `--ads-empty-image-fill-light` | `#fafafa` | `#1d1d1d` | simple: the front of the box |
| `--ads-empty-image-bg` | `#ffffff` | `#141414` | default: the marks in the bubble |
| `--ads-empty-description-color` | `rgba(0, 0, 0, 0.45)` | `rgba(255, 255, 255, 0.45)` | the text; the accessible set has `#6b6b6b` |
| `--ads-empty-image-height` | `100px` | | the picture box |
| `--ads-empty-image-height-simple` | `40px` | | the box of the simple picture |
| `--ads-empty-image-gap` | `8px` | | under the picture box |
| `--ads-empty-footer-gap` | `16px` | | above the footer |
| `--ads-empty-margin-inline` | `8px` | | on both sides of the root |
| `--ads-empty-margin-block-simple` | `32px` | | above and below, with the simple picture |

The color values are the ones the React 6 demo paints in its light and dark themes (computed styles, 2026-12-03). The drawings
are decorative or have a name, so their contrast is not a requirement. In **forced colors** the filled default picture keeps its
own fills (they stay visible on a light and on a dark canvas); the simple picture is an outline drawing, so its lines take
`CanvasText`, its box `Canvas` and its shadow is not painted.

## Scope v1.0 (CLAUDE.md section 5.4)

- **Core (all three):** `description`, `image` with the two built-in pictures, the footer.
- **Cheap React additions:** `classNames`, `styles` (four static parts).
- **Our addition:** `imageAlt`.
- **Postponed to v1.1:** the global empty state of ConfigProvider. Reserved: `renderEmpty`, a snippet that receives the name of the
  component asking for it.
- **Not taken:** `imageStyle` (deprecated); the function form of `classNames` / `styles`; `rootClassName` and `prefixCls` (React: the
  root is the element `class` already names); the static properties `Empty.PRESENTED_IMAGE_*` (keywords instead); the small look as a public prop
  (none of the three has one); the injection tokens of Angular.

## Dependencies

Rule 5.5: what this component uses besides its own files.

**None**, as in `ai/dependencies.md` (Empty is a leaf). It draws its own pictures; `internal/semantic` (class and style helpers) is a
small shared helper, not a part of a feature. No new package.

**Used by `Select` (Q4 B, decided 2026-12-03):** the empty list of the released Select is an `Empty` with the simple picture, taken
whole. This is a **deviation from the plan**: its row for Select said it has no component dependency, because the import analysis
of 2026-11-17 did not see the empty state that comes through ConfigProvider. The row is corrected, and
`scripts/check-architecture.mjs` lists `Select` to `Empty`. Later consumers by the plan: Table and ConfigProvider.
- **`internal/config`** (2026-12-18, with ConfigProvider): the `empty` key of the providers above gives `class`, `style`,
  `classNames`, `styles` and the defaults of the table of keys (`specs/config-provider.md`, Q10, C13).

## Select: the empty list (Q4 B)

- **S1.** Without `notFoundContent`, a list with no option shows `Empty` with `image="simple"` and the text "No data".
- **S2.** It is the small look of the three libraries: a 35 px picture, 8 px above and below (tokens
  `--ads-select-empty-image-height`, `--ads-select-empty-margin-block`). The text keeps the color of `--ads-select-empty-color`.
- **S3.** `notFoundContent` replaces the whole `Empty` with the consumer's text or snippet, as before.
- **S4.** The picture is decorative; what a searchable field announces with no match stays "No data".

## Third-party drawing

Q1 D, decided by the maintainer on 2026-12-03 as an exception to section 3 of the project rules (the transfer of code allowed by
rule 4): **the two built-in pictures are Ant Design's**. Nothing else is taken.

- **What:** the SVG of the default and of the simple picture, as the public React demos render them (`ant.design/~demos/
  empty-demo-basic` and `-simple`, 2026-12-03). The component code of Ant Design was not read.
- **Changed by us:** the colors are CSS tokens of this library; the `<title>` is removed (A1, A2).
- **License:** MIT, "Copyright (c) 2015-present Ant UED, https://xtech.antfin.com/". The two files say so in their headers, and
  `THIRD-PARTY-NOTICES.md` with the full text is part of the npm package.
- **Claims:** "the implementation is original" is not true of these two drawings; the README, the site footer, the introduction
  page and the Empty page say so.

## Agreed decisions (2026-12-03)

| # | Question | Decision |
|---|---|---|
| Q1 | The drawings: A folder, B sheet and lens, C dashed card (ours), D Ant Design's | **D** |
| Q2 | `image="simple"` or exported constants | **A**, `image="simple"` |
| Q3 | A prop for the name of the picture | **A**, `imageAlt` |
| Q4 | The empty list of the released Select | **B**, `Empty` now, in this release |
| Orca | | **needed**: the text is read once; with no description the name of the picture is read |

**Proposals accepted as written.**

- **P1.** The texts "No data" are English; another language is given with `description` and `imageAlt` (a global locale is v1.1).
- **P2.** `image={false}` removes the picture (React and Angular do not document it).
- **P3.** A snippet picture is centered in the 100 px box (React puts a small icon at the top of the box).
- **P4.** One description color, whatever the picture is (React; Vue and Angular differ, React 48124).
- **P5.** `description=""` draws no description, as `false` and `null`.
- **P6.** `imageAlt` does not touch a snippet picture.
- **P7.** No role on the root and no live region.
- **P8.** The root keeps the 8 px inline margin of the three.
- **P9.** The footer that renders nothing is hidden.
- **P10.** The documentation page uses a picture of our own for the URL example (not the one on the Ant Design server).
- **P11.** The two drawings are inline SVG in the component, colored by tokens; no new package.
- **P12.** Release: a new component, so +0.1.0 (0.22.0 from today's `main`).

## Quality matrix

| Row | Status | Where |
|---|---|---|
| WAI-ARIA | test | `tests/Empty.test.ts` (the pictures checked as WAI-ARIA 1.2 images or decorative content, axe in every form and a negative check for an unnamed image) |
| Forced colors | test | `e2e/forced-colors.spec.ts` (Empty block, light and dark canvas, three engines) |
| IME | n/a | no text input, so there is no composition to test |
| Touch | n/a | not interactive; the actions in the footer are the consumer's own controls |
| Browsers | test | `e2e/empty.spec.ts` and `tests/EmptyServer.test.ts` |
| Browser floor | test | `npm run test:floor` (the CSS audit and three Empty checks of the smoke; run by CI, not locally) |
| Screen reader | test | `screen-reader/empty.spec.ts`: Orca with Firefox through Guidepup, run in Docker on 2026-12-03 (passed): with a text "No data" is read once and nothing from the picture; the simple picture the same with a text of one's own; with `description={false}` "No data, image"; `imageAlt` is the name; the action is read as a button. S4: `screen-reader/select.spec.ts` (run on 2026-12-04, passed) types a text that matches nothing and hears "No data" once, with no image. **Not shown:** NVDA, JAWS, VoiceOver, a phone; an Empty that appears while the person watches (it has no live region) |

## Список тестов

| Item | Test |
|---|---|
| R1 to R7, A1 to A5, P6, P7, the API table | `tests/Empty.test.ts` |
| R8 | `tests/EmptyServer.test.ts` |
| R3, R5, R6, R9, R10, geometry, colors in both themes, React 58148 | `e2e/empty.spec.ts` |
| Forced colors | `e2e/forced-colors.spec.ts` |
| Contrast of the description (accessible set, dark theme) | `tests/tokens.test.ts` |
| S1, S3, S4 | `tests/Select.test.ts` (and the announcement in `tests/SelectSearch.test.ts`) |
| S2 | `e2e/empty.spec.ts`, `scripts/floor/smoke.cjs` |
| The page, the tables and the notice of the drawings | `tests/docs/empty-page.test.ts`, `docs/e2e/site.spec.ts` ("Empty page") |
| Speech | `screen-reader/empty.spec.ts`; S4 in `screen-reader/select.spec.ts` |

## Implementation notes (2026-12-03)

- The two drawings are separate files, so each carries its own notice. `svelte-package` keeps the header comment in `dist/`,
  and `THIRD-PARTY-NOTICES.md` is in the packed files (`npm pack --dry-run`).
- A picture box with `display: flex` centers a snippet picture; the drawings and the `<img>` take `min-width: 0`, or a flex item
  would not shrink below its own width in a narrow container.
- The server render helper of the tests is a dev server with HMR, which puts a scoping class of Svelte on every element; the
  server test compares the markup without those classes.
- The Select hands its small look to the Empty as tokens set on its own empty element (no `:global`, no style on the Empty).
- Mutation testing of `Empty.svelte` (2026-12-04): 35 of 37 mutants killed; the two left change the word `false` inside
  doc comments.

## Страница на сайте (done)

`components/empty/`, eight demos: basic; the simple picture; own picture (URL, snippet, none); text and actions; no description
with `imageAlt`; a list that becomes empty (with the page's own live region); inside a Select; classes and styles. Tables of the
props, parts and tokens, a block about the drawings, accessibility; en, ru, zh. Looked at on 2026-12-03 in Chromium at 320,
390, 768, 1024, 1100 and 1440 px (the phone and desktop widths 320, 390, 1100 and 1440 in both themes), every control pressed.
Not checked: a real phone or tablet, a real Safari.

## Исходник, консультации

The component code of Ant Design (React, Vue, Angular) was not read.

**The drawings (2026-12-03, decision Q1 D):** the rendered SVG of the two pictures was taken from the public React demos and read by
the main session in order to copy it (see "Third-party drawing"). This is a copy by decision, not an independent implementation.

**Accident (2026-12-03, before the decision):** the `semantic.md` file of the React documentation contains an abstract DOM sample
with the full SVG markup of their simple picture, and it was printed while the documentation was being read. Our own candidates
(A, B, C) were drawn without it.
