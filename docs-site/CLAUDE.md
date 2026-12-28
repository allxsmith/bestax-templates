# Docs site

The docs of a developer tool: guides and an API reference with a sidebar, search, code in several languages, page feedback, examples and release notes.

It's a React app on Vite and TypeScript, built with
[bestax](https://bestax.io), React components for Bulma v1. The code is yours:
change anything, and keep what you need.

## Run it

```bash
npm install
npm run dev
```

`npm run build` writes the site to `dist/`, and `npm run preview` serves that build.

## Pages

- `/`: Home
- `/guides/retries`: A guide
- `/api/queue-enqueue`: An API page
- `/cli`: Command line
- `/examples`: Examples
- `/releases`: Release notes
- `/help`: Get help

## Where things are

- `src/`: its own code. `src/main.tsx` starts it and `src/App.tsx` draws it.
- `src/blocks/chart-panel/`: A chart from bestax-charts in a section box, with a headline figure over it, and the sparkline a tile draws under its figure.
- `src/blocks/code-highlight/`: Syntax colors for every CodeBlock in an app: Prism tokenizes the code, and CodeBlock colors each token from Bulma's own colors.
- `src/blocks/color-scheme/`: Light, dark or the system's scheme, kept between visits and tabs: a store, a navbar toggle and a footer switch for bestax's Theme.
- `src/blocks/doc-parts/`: What a page of docs or help is made of: callouts, code in several languages, linked headings, tables, page feedback, and the links around it.
- `src/blocks/docs-sidebar/`: A docs site's pages down the side: sections of router links, folders that open and close, and the page on show filled.
- `src/blocks/hero/`: Two heroes: words beside a scene, stacked on a phone, or a dark one with a scene behind its words and the navbar in its head.
- `src/blocks/marketing-kit/`: What the marketing blocks are built with: a page band, the head each section opens with, its eyebrow tag and the icon tile.
- `src/blocks/page-viewer/`: A button on the right edge that opens every page of the template, its demo accounts and the messages it would have sent.
- `src/blocks/scroll-memory/`: Back and Forward return to where each page was left, and a link to a section goes to it each time it's followed.
- `src/blocks/section-box/`: The box a dashboard's panels sit in: an icon, a title, a short note and controls in a heading, over padded or flush content.
- `src/blocks/site-search/`: A search over a site's own pages: a button with its shortcut, a dialog of grouped results with the match marked, and the search for a results page.
- `src/scenes/ferry-crossing/`: A small ferry crossing a harbor between two piers, a lantern at its bow and glowing parcels stacked on deck, their light trailing on the water.
- `src/scenes/scene-kit/`: What every scene draws with: seeded scatters, smooth paths, palettes, gradient fills, a glow, the scene frame and the mascot button.
- `public/`: its images, each drawn for it, and how in `image-provenance.json`.

To put the app in a folder of a site, `example.com/portal/`, build it with
`npm run build -- --base=/portal/`, or set `base` in `vite.config.ts`. The code
takes the folder from `import.meta.env.BASE_URL`, so write a path without it for
the router (`Link`, `redirect`, `navigate`), and with it, through `useHref`,
wherever the browser opens an address by itself.

## Working with bestax

Reach for a bestax component before a raw Bulma class: each one renders
Bulma's markup and takes its options as props. Every component has a page under
https://bestax.io/docs/api, and https://bestax.io/llms.txt indexes the docs for
an agent. The bestax plugin (https://github.com/allxsmith/bestax-skills) adds
skills and an MCP server that answer questions about components, props and
examples.

The project is built from bestax components alone, with no Tailwind CSS and no
shadcn, so keep it that way: compose bestax components and use their helper
props before writing any CSS, and don't add Tailwind, shadcn, their class names
or code copied from them. Write CSS only where no component or helper prop does
the job, with colors from Bulma's variables (`var(--bulma-text)` and the rest),
which follow light and dark mode, never a hard-coded color.

## Chart panel

In `src/blocks/chart-panel/`.

### Charts: chart-panel

`src/blocks/chart-panel/` puts charts from `@allxsmith/bestax-charts` on the page.

- `ChartPanel` is a section box with the chart as its child, and an optional `figure` over it with
  its `figureLabel`, such as the latest value of what the chart draws. The figure keeps whole, and
  its label goes under it in a card too narrow for both. Every chart takes a
  `label`, which a screen reader announces, and keeps a data table for it.
- `Sparkline` draws a line with no axes, for a KPI tile or a panel's figure: give it a `label`
  and the `values`, oldest first.
- The charts take Bulma's colors by name (`primary`, `link`, `info`), so they follow light and
  dark mode. The Charts guide (https://bestax.io/docs/guides/library/charts) and its gallery show
  every chart.
- `react-is` must stay on the same major as `react`, since Recharts reads elements through it.

## Code highlight

In `src/blocks/code-highlight/`.

`src/blocks/code-highlight/` holds `prismHighlighter`, the syntax highlighter for every CodeBlock
in the app. Set it once, at the app's root:

```tsx
<ConfigProvider codeHighlighter={prismHighlighter}>{app}</ConfigProvider>
```

- Prism tokenizes the code, and the adapter maps its token names to CodeBlock's token types. The
  colors are CodeBlock's own, from Bulma's colors in both schemes, so there is no theme
  stylesheet. Change one through CodeBlock's `--bulma-code-block-token-<type>-color` variables.
- The block loads a fixed set of languages: markup, css, clike, javascript, jsx, typescript, tsx,
  json, bash, sql, python, go, yaml and diff. A fence's short names (`ts`, `js`, `sh`, `py`,
  `yml`, `html`) map to those. For another, import its component from `prismjs/components/` in
  your own code; the highlighter reads Prism's languages as it tokenizes. Some components build
  on another and throw when it isn't loaded yet, so import those first, in order: `prism-c`
  before `prism-cpp`, for one. Prism's `components.json` lists what each one requires.
- A language Prism doesn't know renders plain, with its label still showing.
- Code always renders as text, highlighted or not, never as HTML.
- Prism also highlights by itself once the page loads: any `code` with a `language-` or `lang-`
  class, or inside an element with one. CodeBlock and bestax-ai's Markdown render no such class,
  so it touches nothing of theirs. Give no element React renders such a class, or Prism rewrites
  it under React.

## Color scheme

In `src/blocks/color-scheme/`.

### Color scheme

`src/blocks/color-scheme/` keeps the visitor's light, dark or system choice between visits, and
keeps every control and every open tab in step.

- `store.ts` holds the mode with no React: `getMode()`, `getScheme()` (the scheme on screen),
  `setMode(mode)` and `subscribe(listener)`. It saves the mode in `localStorage` under `theme`
  (`SCHEME_KEY`), follows the `storage` event from other tabs and the OS's own scheme, and
  writes Bulma's `data-theme` on `<html>` the way `Theme colorMode` does with no class prefix:
  `light` or `dark`, and no attribute for `system`, so Bulma follows the OS. Its first
  subscriber writes a saved `light` or `dark` too, so a page with no `Theme` gets it after a
  reload, and leaves the attribute alone when nothing is saved, so a page that pins one scheme
  in its `index.html` keeps it. `getScheme()` reads the scheme on screen the way Bulma does:
  the attribute when the page has one, else the OS's.
- `useColorMode()` is the hook on that store. Hand its `mode` to the root `Theme`:
  `<Theme isRoot colorMode={mode}>`, and keep that `Theme` mounted for the life of the app: a
  `Theme` that unmounts puts back the attribute it found. A template that pins one scheme
  leaves `colorMode` off its `Theme` and shows neither control, since `Theme colorMode="system"`
  takes the pin away.
- `SchemeToggle` is the navbar's one button (a moon, or a sun in dark mode), and `SchemeSwitch`
  the footer's light, dark and system segments. Both read and write the same store.
- The script in `index.html`'s `<head>` writes the saved mode on `<html>` before the first paint,
  so the page never flashes the other scheme. It reads the same key, so keep the two in step,
  and keep it a plain inline script, never `type="module"`:

  ```html
  <script>
    // Bulma's scheme before the first paint: the saved mode, or no
    // attribute, so Bulma follows the OS.
    (() => {
      let saved = null;
      try {
        saved = localStorage.getItem('theme');
      } catch {
        // Storage is blocked, so Bulma follows the OS.
      }
      if (saved === 'light' || saved === 'dark') {
        document.documentElement.setAttribute('data-theme', saved);
      }
    })();
  </script>
  ```

## Doc parts

In `src/blocks/doc-parts/`.

### A page of docs: doc-parts

`src/blocks/doc-parts/` holds the parts a page of docs, help or release notes is made of. Each is on
its own, and a page takes the ones it needs.

- `Callout` is something to know before going on: `kind` is `note`, `tip`, `warning` or `danger`,
  and `title` replaces the kind's own word.
- `CodeTabs` is one piece of code in each language it comes in, over bestax's `CodeBlock`. The
  language a reader picks is kept and used by every `CodeTabs` on the site. Set the highlighter
  once, on `ConfigProvider`.
- `DocHeading` is an `h2`, or an `h3` with `level={3}`, with an `id` and a link to itself. Pass the
  same ids to `OnThisPage`, which lists them beside the page and marks the one being read.
- `DocTable` is a small table in a panel, and `FieldList` a function's parameters or an object's
  fields, each with its type.
- `Feedback` asks whether the page helped, and what was missing when it didn't. It sends nothing:
  `onAnswer` gets the answer. Give it the page's address as its `key`.
- `PageNav` is the previous and next pages. `previousLabel` and `nextLabel` word it for a
  changelog.
- `doc-parts.css` holds what no component sets: the hairline panel (`doc-panel`), the heading's
  link, and the sticky column.

## Docs sidebar

In `src/blocks/docs-sidebar/`.

### A docs site's pages: docs-sidebar

`src/blocks/docs-sidebar/` holds `DocsSidebar`, the site's pages as a bestax `Menu` of router
links, and the helpers that read the same list.

- `sections` is the whole site in order: each section has a `label` and `items`, and an item is a
  page (`{ to, label }`) or a folder of pages (`{ label, pages }`). A page takes a `tag` after its
  label, such as "New".
- The page whose `to` is the address is filled and marked as the current page. A folder opens
  when the reader arrives at one of its pages.
- `pagesAround(sections, path)` gives the previous and next pages, and `trailTo(sections, path)`
  the labels a page sits under, for a breadcrumb. Write the order once, in `sections`.
- The sidebar isn't a landmark of its own. Put it in one with a name, such as `AppFrame.Nav`,
  which also makes it a drawer on a phone.
- On a column with `bgColor="scheme-main-bis"`, pass `onMuted` so the items take that shade.

## Page viewer

In `src/blocks/page-viewer/`.

The button on the right edge of every page, a slim tab on a phone. It opens a panel listing every page, with a
search box, the demo accounts and the messages the app would have sent. It is a demo tool from the
bestax template gallery, not part of the app's design.

- `src/main.tsx` starts it with one line, once the app has started:

  ```tsx
  void import('./blocks/page-viewer').then(viewer => viewer.showPageViewer());
  ```

  An app on React Router hands it the router, `viewer.showPageViewer({ router })`, and the viewer
  lists the router's pages. Delete the line to turn the viewer off. The folder can go too once
  nothing imports `page()` from it, so take the routes' `page()` spreads and their import out
  first.

- It loads as a chunk of its own after the app has rendered, and mounts in a root of its own, so it
  never sits in the app's tree.
- Give every page's route a handle with `page(title, group)` from `./blocks/page-viewer`:
  `{ path: 'team', Component: Team, ...page('Team', 'App') }`. The groups are `Public`, `App`,
  `Account` and `Errors`. A third argument says who may open it, `'signed-in'` or
  `{ role: ['owner'] }`, and a route that guards the pages under it can say so once in its own
  `handle: { access }`. A route with no title in its handle isn't listed, and nor is one whose
  path has an optional segment (`:lang?`) or a splat inside it (`files/*`).
- A route whose path takes a parameter (`customers/:id`) names no one page, so the viewer lists
  it at each of the template's pages in `template.ts` that fits it
  (`/app/customers/cedar-analytics`), under the route's title. Where none fits, it isn't listed,
  and the viewer says so in the browser's console, naming the route: add a page at a real
  address of it to fix that.
- "Built with bestax", at the foot of the panel, links to the template's page on bestax.io and to
  bestax's repository. The gallery's live demos show it under the button too, as a slim tab. A copy
  of the project never does, wherever you deploy it (`onLiveDemo` in `src/credit.ts`).
- `template.ts` beside it is written from the template when the project is made: its name, its page
  on bestax.io, where its source opens in StackBlitz, its color schemes, its pages (the list for a template without a
  router, and the addresses of the routes that take a parameter for one with), whether its mock
  API answers the demo paths, and whether the viewer may switch the scheme. It offers a switch
  only where the template keeps its scheme in `./blocks/color-scheme`'s store, so it never falls
  out of step with a switch of the template's own.
- It reads the demo accounts and the messages from `/api/demo/*` with `fetch`, and shows them only
  when a mock answers there, so a real backend needs none of those paths. A mock with
  messages and no accounts, whose `/api/demo/accounts` answers an empty list, gets the inbox
  alone.

## Scroll memory

In `src/blocks/scroll-memory/`.

### Back, Forward and links to a section: scroll-memory

`src/blocks/scroll-memory/` holds `ScrollMemory`, which draws nothing. It takes the place of React
Router's `ScrollRestoration`, which mixes up the page a tab opened at with the ones a plain
`<a href="#pricing">` leads to, so Back could open a page at another one's place.

- A new page opens at its top, and Back and Forward return to where each one was left.
- A link to a section goes there each time it's followed, whether it's a plain `#pricing` or a
  router `Link` to `/plans#pricing`. The browser follows a plain one itself, so a link that skips
  to the page's content still moves the keyboard's focus.
- Render it once, in the layout every page shares, and don't render `ScrollRestoration` as well.
  In a layout that some pages leave, it forgets every place when it goes.
- It keeps the window's place. A page that scrolls in an element of its own, as one that fills an
  app's frame does, also takes `useScrollPlace()`: give the ref it returns to that element (a
  `Stack`, `Flex` or `ScrollArea` takes one, a `Block` or `Box` doesn't) or to a `ChatThread`. A
  chat still opens at its end, and only Back, Forward and a reload return to where it was read. Use
  it once on a page. Any other panel keeps its place only while it stays on the page.
- That element must be there from the page's first render, holding what the page opens with: put a
  loading state inside it, and load what the page needs before showing it where you can. The place
  is returned to once, as the page shows.
- Give a `ChatThread` and this hook a component of their own, drawn once the chat's messages are
  there, with any loading state in its place. A thread follows messages that arrive later to their
  end, and that end is then the place kept.
- Give a `ChatThread` its chat's id as its `key`, so each chat opens at its own end. In any other
  element that stays while its page changes, a new page opens at its top. A link that changes only
  the search part of the address leaves it where it is, so keep a filter there: `preventScrollReset`
  is for the window, and a new path still starts such an element at its top.
- To stay put when a choice on the page changes its address, such as a filter, use the router's own
  `preventScrollReset` on that link or navigation.
- A link to the top is `#top`. A bare `#` isn't a section, and may open the page at an old place.
- A plain link's page is kept by its address, so one address reached twice that way has one
  place: the last.
- In Firefox, typing another section into the address bar loses the place on the page before it,
  so Back stays where the page is. Following a link to the section keeps it.

## Section box

In `src/blocks/section-box/`.

### Panels: section-box

`src/blocks/section-box/` holds `SectionBox`, the box each panel of a page sits in: a `Box` with a
heading (an `icon`, a `title`, a one-line `note` and `actions` at the end) over its content.

- The title is an `h2` under the page's `h1`. Pass `level="h3"` for a box inside a section that
  has its own `h2`.
- Content is padded to the box's edges. A table or a list that runs edge to edge takes `flush`,
  and pads its own first and last columns.
- Every other `Box` prop and helper passes through, so a tinted box is `bgColor` with
  `backgroundColorShade="soft"` and `hasShadow={false}`.

## Site search

In `src/blocks/site-search/`.

### Searching the site: site-search

`src/blocks/site-search/` holds `SiteSearch`, a search over the site's own pages in a dialog, the
`SearchButton` that opens it, and the search itself.

- Wrap the site in `SiteSearch` once, inside the router, with its `entries`: each has `to`, `title`
  and `group`, and may have a `text` line, the page's `body`, `keywords` it is found by, an `icon`
  and a `hint`. An address may end in a heading's `#id`.
- ⌘K and Ctrl K open it from anywhere but a field. `useSiteSearch().open('retries')` opens it with
  a search in place, for a link such as "Popular".
- `suggested` lists the addresses it shows before anything is typed. `tries` are the searches it
  offers when nothing matches, and `help` goes under them.
- `SearchButton` is drawn as a field, with `size="medium"` for a page's main search, and `compact`
  is an icon for a phone.
- For a page of results, call `searchEntries(entries, query)` and mark each line with
  `<Marked text={...} query={...} />`. To use a search service, replace `searchEntries`.
- A search can be a question. It leaves out the small words in `SMALL_WORDS` in `search.ts`, which
  are English, and where no entry has every other word, those with the most come first.
- `site-search.css` sets the highlighted result to primary and draws the match's mark.
