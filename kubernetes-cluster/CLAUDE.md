# Kubernetes cluster

A live Kubernetes dashboard: nodes, pods, deployments, restarts and volumes, narrowed to a namespace or a node, in rows that fold and panels you can rearrange.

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

- `/`: Kubernetes cluster

## Where things are

- `src/`: its own code. `src/main.tsx` starts it and `src/App.tsx` draws it.
- `src/blocks/app-shell/`: An admin's frame on AppFrame: a header with search, the bell and the account, and a nav column that folds to a rail.
- `src/blocks/chart-panel/`: A chart from bestax-charts in a section box, with a headline figure over it, and the sparkline a tile draws under its figure.
- `src/blocks/color-scheme/`: Light, dark or the system's scheme, kept between visits and tabs: a store, a navbar toggle and a footer switch for bestax's Theme.
- `src/blocks/dashboard-frame/`: The page a one-page dashboard sits in: a rail of its rows, a search over its panels, the alerts under a bell, and its variables kept in the address.
- `src/blocks/dashboard-panels/`: What a dashboard's panels hold: a figure with its trend, a gauge, a time series, bar gauges, a heat grid, logs and alerts, and their empty states.
- `src/blocks/dashboard-shell/`: A monitoring dashboard's bar, with its time range, refresh and variables, its rows that fold, and panels a visitor resizes, reorders and opens full screen.
- `src/blocks/file-save/`: Hands the visitor a file the app made, such as an export, a calendar file or a set of recovery codes, through a link in the page.
- `src/blocks/live-data/`: Seeded numbers that tick on a timer, so a dashboard looks live in a demo, with the switch that pauses them.
- `src/blocks/page-viewer/`: A button on the right edge that opens every page of the template, its demo accounts and the messages it would have sent.
- `src/blocks/pale-tones/`: A tag and a notice in a color's pale tint that turn to a dark tint on a dark page, where isLight alone stays pale.
- `src/blocks/section-box/`: The box a dashboard's panels sit in: an icon, a title, a short note and controls in a heading, over padded or flush content.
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

## App shell

In `src/blocks/app-shell/`.

### The frame: app-shell

`src/blocks/app-shell/` holds `AppShell`, the frame every signed-in page sits in, on bestax's
`AppFrame`: a header across the top, a nav column down the side, and the page on the scheme's
second shade. On a wide screen the burger folds the column to a rail of icons. On a phone the
column is a drawer.

- `nav` is the column's links in groups, each with an `icon`, which the rail keeps, and an
  optional `count`. The current item comes from the address, whatever the nav's order: the item
  whose path matches most closely, so `/orders/new` is current on its own page and `/orders` on
  `/orders/123`. `end` keeps a path from matching the paths under it, and `search` makes an item
  current only with that query, for a view of a list, which wins over the list's own item.
- The header takes the `brand`, a `search` and the `actions`. The block gives the usual ones:
  `SearchButton`, which opens a command palette (Ctrl or ⌘ K), `Notifications`, the bell with its
  list, and `AccountMenu`. The color-scheme block's `SchemeToggle` is the light and dark switch.
- The header's row gives way to fit the window. From a tablet up the search takes the room the
  brand and the actions leave, and its hint ends in an ellipsis, so the row fits while the brand
  and the actions do. On a phone the search is an icon beside the actions and the account is its
  avatar alone, which leaves the brand room for its mark and a short name: hide anything more
  there with `displayMobile="none"`, as a tag beside the name. A brand too long for what's left is
  cut at its end. `app-shell.css` holds the rules for this that no helper prop gives.
  A page's title in `search` keeps its own width on a phone, so one that may run long asks for
  none and grows: `flexGrow="1"` with a `width` and `minWidth` of 0, and its line clipped.
- A page renders its content straight into the frame, which pads it and centers it in a
  `Container`.
- An app that is one long page, such as a dashboard's rows of panels, gives `rows` in place of
  `nav`: a link per row, each with the `id` of the row's element, an `icon`, and a `count` or an
  `alert`. They're in-page links, so the browser scrolls the row under the header and the address
  keeps its `#id`. The current one is the row at the top of the window, marked
  `aria-current="location"`. An `alert`, such as "1 firing", shows in the danger color in place of
  the count and puts a dot on the row's icon, which the rail keeps. `rowsLabel` is the heading over
  them. The current row follows the document's scroll, through the library's `useScrollSpy`, so
  `rows` is for a page that scrolls as a whole and not for a `fill` page.
- An app whose column holds something else, such as a chat's conversations, gives it as
  `navContent` in place of `nav`, with `navLabel` naming the column. That content draws its own
  rail: while the column is folded on a wide screen, it renders a `Menu` whose items each have an
  `icon`, and hides the rest.
- `fill` makes the page fill the frame under the header, with no Section or Container round it,
  for a page that lays itself out and scrolls its own parts, as a chat's thread does over its
  composer. `aside` puts an `AppFrame.Aside`, or a component that renders one, beside it.
- The fold is the shell's own unless you pass `collapsed` with `onCollapsedChange`, as an app
  that folds the column to make room for a side panel does.
- `resizable` puts a handle on the column's edge, which a drag moves, and the arrow keys, Home and
  End once it has focus. A double click puts the width back, and Enter, or a drag most of the way
  in, folds the column. The column takes at most 30% of the window, worked out again as the window's
  size changes, and the browser remembers the width a visitor picks. The rail and the drawer keep
  their own widths. It's off unless you ask for it, and `ResizableNav.tsx` holds the limits.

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

## Dashboard frame

In `src/blocks/dashboard-frame/`.

### The page round a dashboard: dashboard-frame

`src/blocks/dashboard-frame/` puts a one-page dashboard in the app shell. It sits inside the
page's `Dashboard`, since the rows' links follow the order a visitor has given the rows.

- `DashFrame` takes the app's `name` and `icon`, and its `rows`: each with the `id` of its
  `DashRow`, a `title`, an `icon` for the rail and the `panels` it holds, by id and title. The
  column counts them, and the search finds each by name and goes to it, opening its row.
- `alerts` fill the bell: `firing` ones count as new. `actions` adds to the search what the page
  does itself, such as switching to a host.
- `useVariables(defaults)` keeps the bar's variables in the page's address, so a copied link
  opens on the same choices. The address can hold anything, so check a value against its options.

## Dashboard panels

In `src/blocks/dashboard-panels/`.

### What the panels hold: dashboard-panels

`src/blocks/dashboard-panels/` is the content of a dashboard-shell `DashPanel`. Each piece
reads `usePanel()`, so it grows when its panel is full screen and hides its legend when the
panel's menu says so.

- `StatBody` is one figure with a unit, a note and a `trend` drawn under it. `GaugeBody` is a
  ring that fills to a value. Both take the tone their `thresholds` give: `toneOf(value,
thresholds)` is success, then warning, then danger, with `below` for figures where low is bad.
- `TimeSeries` draws series over time on bestax-charts' `ComposedChart`: lines, areas or bars,
  stacked by `stackId`, with a `threshold` line and `marks` such as a deploy, whose labels are left out where they'd overlap. Its rows keep
  the time under `time`. `height` is the least it takes: it fills a panel made taller by the one
  beside it. Under it sits a table of each series' mean, highest and latest value.
  `stacked(id, lines)` stacks lines as areas, and `mirrored` draws one below the zero line, as
  what goes out under what comes in, while its rows stay positive. `seriesData(data, series)` turns the same rows into a panel's `data`.
- `BarGauge` is a bar per row, `HeatGrid` a heatmap, and `CellBar` a value with a thin bar for
  a table's cell.
- `LogList` shows log lines that open to their fields, with `actions(line)` under them for what
  to do with one. `LevelTag` is the level, and `AlertList` shows alert rules, firing ones first. It writes the state before `since`, so give
  that as `6 min` and the list says `pending for 6 min`.
- `watch(figure, { limit, hold, at })` gives an alert rule its state, value and age from the
  figure it watches: pending once it's over `limit`, firing once it has stayed there for `hold`
  minutes. `firingIn(rules, row)` counts the ones firing in a row.
- `PanelLoading`, `PanelEmpty` and `PanelError` are a panel's three other states. Show one in
  place of the content, never a chart of zeros.
- Every chart needs a `label`, which names it for a screen reader, and takes its colors by
  Bulma name (`primary`, `danger`, `info-60`), so it follows the color scheme.

## Dashboard shell

In `src/blocks/dashboard-shell/`.

### A dashboard's working parts: dashboard-shell

`src/blocks/dashboard-shell/` is what a monitoring dashboard is made of, apart from what its
panels draw. A page wraps itself in `Dashboard`, then renders a `DashBar` and its `DashRows`.

- `Dashboard` holds the page's state, under an `id` that names it in the browser's storage: the
  time range, the refresh interval, which rows are folded and the layout a visitor has saved.
  `useDashboard()` reads it: `from` and `to` are the range's ends, and `live` says whether the
  clock is running. The clock is the live-data block's.
- `DashBar` is the bar: the title, the Live switch, the range picker, the refresh menu, the
  `variables` (each a label, a value, its options and an `onChange` the page owns), the Edit
  layout button and Copy link. On a phone the variables open in a modal.
- `signal(seed, options)` makes up a figure as a function of time, so every range shows the same
  past, and `useMoments()` gives the range's moments to draw it at, with their labels for a
  chart's x-axis. The last moment is the clock's latest tick, which is what moves on a live page.
- `percentile(spreads, share)` and `quickerThan(spreads, ms)` read made-up latencies: each spread
  is a rate, a median and how long its tail is, so a p95 and a heat map of buckets agree.
- Times are written in UTC by `formatClock`, `formatMoment` and `formatWindow`, and
  `windowTimes(from, to, points)` gives a chart its x-axis. A range that ends in the past stops
  the clock, and Resume brings it back to now.
- `DashRow` is a row that folds, with an `id` the app shell's row links go to. A link to a
  folded row opens it, and `#row/panel`, which the panel's menu copies, goes to a panel in it.
  Its panels render only while it's open. `useRowOrder(rows)` puts the shell's row links in the
  order a visitor has given the rows.
- `DashLine` is one line of panels, with each panel's share of the width in `sizes`. Below the
  desktop breakpoint the panels stack, or sit a few across with `tiles`, for a line of figures.
  Its `id`, and each panel's, name them in the saved layout, so keep them stable.
- `DashPanel` is the box: a title, an optional `info` tip, a `status` of `firing` or `pending`,
  and a menu. Pass `data` (columns and rows) and the menu shows it as a table and saves it as
  CSV, through the file-save block. `usePanel()` tells content whether it's full screen and
  whether its legend shows.
- Editing the layout: the bars between panels resize them, and the arrows on a panel and a row
  move it. Opening and closing the editor mounts a line's panels again, so keep what a panel's
  content must not lose, such as a filter, outside the `DashLine`. Save keeps the layout in `localStorage`, Cancel puts
  back the last saved one, and Reset goes back to the page's own.
- With a real backend, load each panel's figures for `from` and `to` when they change, and
  whenever `useLive().tick` moves.

## File save

In `src/blocks/file-save/`.

`saveFile(name, data, type)` hands the visitor a file the app made, such as an export, a calendar
file or a set of recovery codes: `data`, text or a `Blob`, as a file named `name` of the media type
`type`.

- `saveFile('orders.csv', csv, 'text/csv')` saves a CSV.
- Save every file the app makes through it, rather than with a link and `URL.createObjectURL` of
  your own. It puts the link in the page for the click, since some browsers download only from a
  link there, and keeps the file's address a minute after, since some read the file only once the
  click has returned.

## Live data

In `src/blocks/live-data/`.

### Live numbers: live-data

`src/blocks/live-data/` makes the demo's numbers move. Every figure starts from a seed, so the
first render is the same on every load, and a clock moves it on every few seconds.

- `LiveProvider` holds the clock, near the top of the app. `useLive()` reads its tick count and
  whether it's paused, `useLiveValue` keeps one figure moving and `useLiveSeries` a window of
  values for a chart.
- `useLive().advance()` ticks the clock once by hand, paused or not, as a Refresh button does.
- `LiveToggle` pauses and restarts the clock. Content that changes on its own needs a way to stop
  it, so keep one wherever live numbers show. The browser keeps a pause for the next load, and
  only the switch's: a pause made with `useLive().setPaused` lasts until the page reloads. The
  switch brings the pause back, so an app without one never opens paused because of it. An app
  with `defaultPaused` opens paused every time.
- `seeded(seed)` gives a stream of numbers, and `walk` and `series` turn it into a random walk.
  Take every made-up number from a seed rather than `Math.random`, so a screenshot or a test
  sees the same page twice.
- With a real backend, drop the provider's ticks and load fresh figures instead: the components
  that read `useLive()` keep working with the clock paused.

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

## Pale tones

In `src/blocks/pale-tones/`.

### Pale tags and notices: pale-tones

`src/blocks/pale-tones/` holds `PaleTag` and `PaleNotice`, bestax's `Tag` and `Notification` in a
color's pale tint. On a light page they look as `isLight` does. On a dark page `isLight` stays
pale, and these turn to a dark tint of the same color with light text.

- Use them in place of `<Tag isLight>` and `<Notification isLight>`. They take the same props,
  without `isLight`.
- `color` is `primary`, `link`, `info`, `success`, `warning` or `danger`. Without one they are
  Bulma's light grey.
- For a solid color, use `Tag` or `Notification` itself. A `Message` turns dark on its own.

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
