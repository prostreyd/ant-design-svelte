# Documentation site

The site of **svelte-ant-design**, published on GitHub Pages: <https://prostreyd.github.io/ant-design-svelte/>.
It is a SvelteKit app (an npm workspace of this repository) that is prerendered to static files. It imports the
library from `../src/lib`, so every example runs the code that is in the repository.

```sh
npm run dev          # from the repository root: the site with live reload
npm run check:docs   # type check
BASE_PATH=/ant-design-svelte npm run build   # static site in docs/build (leave BASE_PATH unset to serve from /)
BASE_PATH=/ant-design-svelte npm run test:docs   # link/SEO check of the build, then browser tests
```

`npm run serve -w docs` serves `docs/build` the way GitHub Pages does (base path, redirect to a trailing slash, `404.html`).

## Layout

| Path | What it holds |
|------|---------------|
| `src/routes/[[lang=lang]]/` | The pages. English is served from the root, Russian and Chinese under `/ru/` and `/zh/`. |
| `src/docs/pages.ts` | The page registry and the component list with its roadmap phase. Menus, search, the sitemap and the prerender list are built from it. |
| `src/docs/i18n/strings.ts` | Every text of the site in `en`, `ru` and `zh`. |
| `src/docs/data/` | API and design-token tables of a component. |
| `src/docs/examples/<component>/` | One runnable `.svelte` file per example. The code shown on the page is this file. |
| `src/docs/components/` | Site components (header, sidebar, code blocks, ...). |
| `src/docs/styles/site.css` | Site styles. They use the library tokens plus a few `--s-*` variables. |
| `scripts/` | `verify-build.mjs` (checks the build), `serve-build.mjs`, `make-og-image.mjs`, `build-playground.mjs` (the runtime of the playground in `static/playground/`, made by `dev` and `build`; its modules are listed in `playground-modules.mjs`). |
| `e2e/` | Playwright tests of the built site. |

The tests in `../tests/docs/` keep the content honest: the API table must match `Button.svelte`, the token table must
match `tokens.css`, every example must render, all texts must exist in three languages, and every route must be in the
registry.

## Language

The header saves an explicit language choice in `localStorage` under `ads-docs-lang`. Opening any unprefixed link
uses that choice, including in a new tab. Links with `/ru/` or `/zh/` keep their language. Without a saved choice,
unprefixed links open in English. Switching languages preserves the query and fragment,
including playground links. The open language menu adds a temporary `ads-lang=en` query parameter to the English
link for browser actions that bypass the click handler. The new tab keeps English in session storage
across section links, page changes and reloads. An ordinary menu selection clears this tab's override
and saves the choice in local storage for future visits.

Each `article.bin` contains just the requested language. Its optional `translations.bin` loads at low priority
once the whole article has arrived, so it does not slow the article down. After a language selection in this tab,
both requests start together so a second switch can display translated text sooner.
The translations reference unchanged parts of the HTML.
The build verifies both translations and the client checks the revision before applying them.
If translations are slow or unavailable, the example module can still start and render the selected language.
Readers can change the language while the examples are still loading. A hydrated article updates its text in place
so the examples retain their state.

## Loading pages

The client build puts translations used by a single page in that page's module. Keep the keys in the page
literal when possible. The shell needs titles, introductions, search entries and navigation in every language.
The server still renders the complete dictionary.

The article build uses Vite's client manifest to keep the styles needed by each route and its static previews.
The compressed article includes every stylesheet except those shared by all pages, since search can open it
from any section. The head parser preserves the original markup outside the removed links.
Run the full docs build when changing these imports. Check both a direct visit and navigation from the catalogue.
The list in `src/docs/article-loading.ts` controls which pages defer examples. Large articles give the browser
a chance to paint before importing the examples so a reader who already left can skip the download.
On Table, Form and ConfigProvider the article includes the first three examples.
Once those previews connect, all remaining imports start together. The page connects up to two loaded examples
per frame, prioritizing linked and visible blocks. Button and Select ship their examples with the article.
A disabled fieldset keeps each preview readable and searchable while its controls are unavailable.
Clicks during loading are ignored. Each block shows its own spinner after 300 ms and unlocks on connection.
Failed imports offer a retry. A stalled request offers a page reload after 30 seconds, even if the application
never starts. A rendering error affects only its own preview.
Form's height-changing examples load with the article to keep scroll positions stable. The Icon gallery starts from
its prerendered drawings and loads the full set separately. Its controls remain disabled until the grid connects.
A failed or stalled import offers a page reload because the browser can cache failed module imports.

The browser tests exercise two different states. Site tests check that controls are blocked until ready.
The library hydration tests temporarily unlock the server-rendered examples in the test browser, edit them
while the scripts are blocked, then release the scripts and check that the edits survive.

## Playground

The Playground link between Components and Changelog opens `/playground/` in the current language.
At 960 px and below, open the main menu to find the link. The editor opens without breadcrumbs.
The toolbar shows the active file and a green check mark when the draft is saved in this tab. When editing a component
example, use the arrow next to the component name to return to the example in its guide.
On the first visit, the Focus timer opens with `App.svelte`, `nested.svelte` and `my-component.svelte`.
Open `/playground/?example=starter/focus` to return to it. At every resolution the preview background follows the
preview theme, with light gray (`#f2f3f5`) in light mode and charcoal (`#24272d`) in dark mode.
With a fixed resolution, the area around the device uses the opposite color.
The editor keeps drafts, the active file and preview settings for each example in `sessionStorage`. Reloading or returning
to the playground in the same tab restores the last project. A fresh tab starts with Focus. A link with
`?example=component/slug` opens the requested example, using only a draft from that tab. The editor shows a warning if
storage is unavailable. Download a ZIP before closing the tab to keep the sources. Reset restores the original example
after confirmation.

Share copies a link containing a compressed snapshot of every file and the active file name. The browser stores the
snapshot in the URL fragment. Anyone with the link can read and edit a copy, so leave secrets out of the code.
Edits to a shared copy survive a reload in the same tab and keep the original link and your regular draft unchanged.
Share again to send an updated copy. Use the public site to share with others, since localhost links point to the
recipient's own computer. For projects over 100 files, 512 KiB of snapshot data or 16,384 URL characters, use ZIP.

The New file dialog shows the import and markup for the name you enter. For example, write
`import Greeting from './Greeting.svelte';` inside the script, then use `<Greeting />` in the markup.
Right-click a file or its tab to rename or delete it. On a phone, use the actions menu in Files.
Renaming updates local imports in files that parse successfully and preserves component aliases.
The × button also asks for confirmation before deleting a file. Remove references to deleted files in your code.
The entry point `App.svelte` cannot be renamed or deleted.
The playground supports flat Svelte files and the modules in `scripts/playground-modules.mjs`.
The production build compiles each unmodified starter ahead of time. Edited projects, shared examples and
component examples compile in a worker. A sandboxed iframe runs the compiled code and reports errors and console output.
When serving the build outside GitHub Pages, allow cross-origin reads of the public playground JavaScript modules
for the sandbox. The development and local build servers configure this for the playground.

Preview presets change the actual iframe viewport. Fit and zoom scale that viewport on the page.
On small screens use the Files, Code, Result and Console tabs. Select or add a file in Files to open it in Code.
Copy the current file with the button to the right of Editor help. A message shows whether the copy succeeded.
Format code runs Prettier on the active Svelte file in the browser. The compiler worker loads Prettier and its
Svelte plugin on first use. Undo restores the previous formatting in one step.

## Adding a component page

1. Write the data (`src/docs/data/<component>.ts`: demos, API rows, token rows) and one example file per demo in
   `src/docs/examples/<component>/` (`01-name.svelte`, ...). Copy the Button files as a starting point.
   A tag inside another tag or block has a line of its own (`tests/docs/example-code.test.ts`); a link in a sentence
   stays in its line.
2. Add the route `src/routes/[[lang=lang]]/components/<component>/+page.svelte` and an entry in `componentPages` of
   `pages.ts`; in `componentGroups` set the component's `phase` to `'now'` and give it a `path`.
   Any link to a component, from any page, loads the prerendered article inside the shell of the components
   (`[[lang=lang]]/+layout.svelte` takes the navigation over from the router, so a link needs nothing special). The shared layout discovers the route,
   and the build generates compressed `article.bin` and `translations.bin` files for each language. Use matching `<prefix>.title` and
   `<prefix>.lead` translation keys so that the first screen agrees with the full page. Keep the numbered examples
   and their `?raw` imports in `src/docs/<component>-examples.ts`. Direct visits use the full HTML.
3. Add the texts to `strings.ts` in all three languages.
   The card of the component on the overview page shows its name and a silhouette. A silhouette is drawn in
   `components/Wireframe.svelte` and the name is in `WIREFRAMES` in `src/docs/overview.ts`; a test fails until the list
   matches the roadmap. Nothing is written on the card but the name: the state (ready or planned) is the colour of the
   silhouette, the border and the arrow, and a hidden word for screen readers.
4. Add `tests/docs/<component>-page.test.ts` (compare the tables with the sources, as the Button test does) and run
   `npm test`, `npm run check:docs`, the build and `npm run test:docs`.

Texts may contain `<code>` only (they are rendered as HTML). Use `useT()` and `<T k="..." />` in components.

## Search engines and link previews

- `Seo.svelte` writes the title, description, canonical URL, hreflang links, Open Graph tags and JSON-LD of every
  page. The title and the description come from the page registry (`pages.ts` -> `strings.ts`, the `seo.*` texts), so
  a new page only needs its registry entry. Keep titles within 65 and descriptions within 70 to 160 characters
  (Chinese characters count double); `tests/docs/content.test.ts` and `scripts/verify-build.mjs` enforce it.
- The home page carries `WebSite` and `SoftwareSourceCode` data, every other page a `BreadcrumbList`.
- `robots.txt` and `sitemap.xml` are generated from the registry. Crawlers read `robots.txt` only at the root of the host,
  and `prostreyd.github.io` has no root site, so the sitemap has to be submitted in Google Search Console and Bing
  Webmaster Tools; it is not discovered on its own.
- `npm run indexnow -w docs` tells Bing, Yandex and the other IndexNow search engines about every URL of the live
  sitemap (run it after a deploy that changed pages; `-- --dry-run` shows what would be sent). It needs no account:
  the key file `static/<key>.txt` proves that the site is ours and is public on purpose. Google ignores IndexNow;
  for Google use Search Console.
