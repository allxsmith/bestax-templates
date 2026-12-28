# Sales analytics

The sales analytics of an invented payments company: bookings against target, the forecast call, the pipeline, deals, reps and territories, behind a sign-in.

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

- `/`: Overview
- `/sign-in`: Sign in
- `/sign-up`: Sign up
- `/app/pipeline`: Pipeline
- `/app/deals`: Deals
- `/app/forecast`: Forecast
- `/app/reps`: Reps
- `/app/reps/maya-lindqvist`: A rep
- `/app/territories`: Territories
- `/app/account/security`: Security

## Where things are

- `src/`: its own code. `src/main.tsx` starts it and `src/App.tsx` draws it.
- `src/blocks/activity-feed/`: What just happened, newest first, as a Timeline of events: an icon by kind, a line and its detail, a figure and when, announced as it grows.
- `src/blocks/app-shell/`: An admin's frame on AppFrame: a header with search, the bell and the account, and a nav column that folds to a rail.
- `src/blocks/auth-kit/`: Accounts on React Router 8: sign-up, passwords, passkeys, emailed links, SSO, two-factor, resets, recovery and error pages, on an MSW mock API.
- `src/blocks/chart-panel/`: A chart from bestax-charts in a section box, with a headline figure over it, and the sparkline a tile draws under its figure.
- `src/blocks/color-scheme/`: Light, dark or the system's scheme, kept between visits and tabs: a store, a navbar toggle and a footer switch for bestax's Theme.
- `src/blocks/data-table-panel/`: A DataTable in a section box, with view tabs and their counts, a search and filters, a bar for the selected rows and the range shown.
- `src/blocks/file-save/`: Hands the visitor a file the app made, such as an export, a calendar file or a set of recovery codes, through a link in the page.
- `src/blocks/kpi-tile/`: One key figure in a box: its label, the figure, its change and a note, an icon or a Live tag, and room for a sparkline.
- `src/blocks/leaderboard/`: A ranked list, best first: each entry's place, with a crown for the first, its avatar, name and a line under it, a figure, and a bar toward its goal.
- `src/blocks/live-data/`: Seeded numbers that tick on a timer, so a dashboard looks live in a demo, with the switch that pauses them.
- `src/blocks/lost-focus/`: Gives the keyboard's focus a place to go when a change takes away the button that had it, and leaves it alone when the visitor has moved on.
- `src/blocks/page-viewer/`: A button on the right edge that opens every page of the template, its demo accounts and the messages it would have sent.
- `src/blocks/pale-tones/`: A tag and a notice in a color's pale tint that turn to a dark tint on a dark page, where isLight alone stays pale.
- `src/blocks/period-bar/`: A dashboard page's heading with the dates it covers, a period to pick and filters such as a region, which fold into one Filters button on a phone.
- `src/blocks/scroll-memory/`: Back and Forward return to where each page was left, and a link to a section goes to it each time it's followed.
- `src/blocks/section-box/`: The box a dashboard's panels sit in: an icon, a title, a short note and controls in a heading, over padded or flush content.
- `src/scenes/city-skyline/`: A city skyline by the water: towers with lit windows and a light on each mast, a moon and stars above, and the city reflected in the water.
- `src/scenes/key-shield/`: A friendly shield with a smiling face holding a key in both hands, ringed by sparkles on a soft glow.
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

## Activity feed

In `src/blocks/activity-feed/`.

### What just happened: activity-feed

`src/blocks/activity-feed/` holds `ActivityFeed`, the events of a dashboard newest first: a deal
won, a demo booked, a grade posted, a payment that failed. It draws them two ways:

- `variant="timeline"`, the default, on bestax's `Timeline`: each event on the rail with its icon
  in the marker, for what one person or one record did.
- `variant="list"`, rows divided edge to edge for a flush section box: each with an avatar of its
  `subject`, the initials of who or what it's about (or its icon when it has none), and its figure
  over its time at the end, for a stream of the same kind of event, such as deals won. On a phone
  the avatar, or the icon, steps aside, so the event and its figure have the row and the figures
  share an edge.

- Each event has an `icon`, a `color` by the kind of event it is, a `title` saying what happened,
  a `detail` line, an optional `value` such as an amount, and a `time` written for people, with
  `dateTime` for machines.
- The titles are plain lines, not headings, so a busy feed doesn't crowd the page's outline.
- `live` is for a feed that grows on its own: each new event at the top is announced to screen
  readers, by its `announce` words or its title, and a list tints its newest row. Keep a way to
  pause anything that moves on its own, such as the live-data block's `LiveToggle`.
- `loading` shows skeleton events, and `empty` is what shows with no events, such as an
  `EmptyState`.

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

## Auth kit

In `src/blocks/auth-kit/`.

`src/blocks/auth-kit/` holds the accounts: React Router in data mode, the sign-up, sign-in and
error pages, and a mock API in `src/blocks/auth-kit/mocks/` that answers `fetch('/api/…')` in the
browser with MSW, keeping its data in IndexedDB. Its `README.md` lists the routes and the API, and
says how to move to a real backend.

- `src/main.tsx` calls `configureAuth` and `startApp`, which starts the mock before the router.
  Keep that order.
- The signed-out pages share `AuthLayout`, whose art is the key-shield scene in `src/scenes/`.
  Build a new account page inside it, from bestax components, and reuse `Brand`, `BrandMark`,
  `NightSky`, `OrDivider`, `IconTile`, `Callout`, `AccountRow` and `BackLink` rather than drawing
  those again. `AuthLayout` is the page's `<main>`, so never put it inside another one.
- To put the app's own scene beside those pages, pass it to `configureAuth` as `art`. A landscape
  scene takes `artFit: 'cover'` too, which fills the whole art panel with it, behind the brand and
  the pitch. Cover only a scene, not a button, and one whose top and bottom stay dark.
- A signed-in account page goes in `accountRoutes`, under a `PageHeading`, with its sections as
  bestax `Card`s titled by `CardTitle`. A change that adds or takes away a way in asks for a fresh
  check first, as the security center's does.
- For a fresh check before one of the app's own changes, guard its mock handler with
  `requireFreshCheck` from `mocks/freshCheck.ts`, wrap the route's action in `withStepUp`, and
  show `StepUpDialog` with the `stepUp` it answers. Never write a second "confirm it's you".
- On a long page whose changes are spread down it, say how one went with `PageResult`, not with a
  notice at the top, which is out of view further down.
- Say a change is made only once it shows. Give `startApp` `useTransitions: false`, and await
  `revalidate()` before setting the words. `PageResult` waits for an action's reload by itself.
- Roles live on the account (`owner`, `admin`, `member`), and the team is every account. Change
  one through `teamApi.setRole`, which keeps the team an owner. Take someone off the team with
  `RemoveButton`, `RemoveDialog` and `removeAction(form)`, which only an owner may do and which
  deletes their account, never by hiding them in the page. If the app has a team page, give
  its path to `configureAuth` as `teamPath`, so the security center sends the team's only owner
  there before deleting the account.
- People join the team by invitation: put `InviteButton`, `InviteDialog` and `PendingInvitations`
  on the team page and call `inviteAction(form)` first in its action. Don't add a second way to
  give a new account a chosen role, and don't let an invitation change the role of an account
  that exists. Name the team with `configureAuth({ teamName })`.
- An app whose accounts are personal, with no team (a bank, a shop), sets `personalAccounts: true`
  in `configureAuth`. Anyone may then delete their account, after the same fresh check, and the
  kit's pages don't speak of a team or a role. Give such an app no `teamPath` and no `requireRole`.
- Routes go in `src/App.tsx` under `authRoot`. Give every page route a `page(title, group)`
  handle, and guard signed-in routes with `requireSignedIn` or `requireRole`.
- Pages read the user with `useSession()` and call the API through `src/blocks/auth-kit/api/`,
  never the mock or its database directly.
- The idle timeout counts what a person does: navigations, keys, clicks and scrolls. Never send
  `/api/session/keep-alive`, or anything that touches the session, from a timer or a poll, or a
  session left open never times out.
- To add data endpoints for the app, write MSW handlers and pass them to `startApp` as
  `mockHandlers`.
- Test a passkey flow with a virtual authenticator (Chrome DevTools, WebAuthn panel), never a
  real one.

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

## Data table panel

In `src/blocks/data-table-panel/`.

### Lists: data-table-panel

`src/blocks/data-table-panel/` holds `DataTablePanel`, the list page of an admin: bestax's
`DataTable` in a section box, with a search field and `filters` over it, `views` as tabs above it
with their counts, a bar of `bulkActions` once rows are selected, and the range of rows shown
under it.

- Make the table with bestax's `useDataTable` (columns, rows, sort, selection, paging) and pass
  it as `table`. The panel reads its state, so a count, a filter or the selection can sit
  anywhere on the page too.
- A filter is a `Select` that calls `table.setFilter(columnId, value)`. A view is usually a
  filter too: kept in state, the tabs call `onViewChange`; kept in the address, each tab is a
  link (`renderViewLink`), such as a router's `Link` with `aria-current="page"` on the current
  one. A new view clears the selection, so a bulk action only reaches rows on show; a filter of
  the page's own that swaps the rows should call `table.setSelected([])` too.
- `empty` and `noResults` are what the table shows with no rows, and with none through the
  filters: an `EmptyState` with a way out, such as a button that clears the filters.
- `loading` shows skeleton rows while the rows are on their way.
- On a phone, keep fewer columns: pick the `columns` you pass `useDataTable` by the window's
  width. The pager there shows fewer page numbers round the current page, so they keep to one row.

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

## KPI tile

In `src/blocks/kpi-tile/`.

### Key figures: kpi-tile

`src/blocks/kpi-tile/` holds `KpiTile`, one figure in a box, built on bestax's `Stat`: its `label`,
the `value` (a number `format` writes, or text), the `change` since last time with an arrow and
the sign's color, a `description` such as "vs November", and an `icon` on a tint beside the label.

- A figure where up is bad news, such as churn, takes `changeColor="success"` for a fall.
- `live` puts a Live tag in the icon's place, for a figure the clock moves.
- `loading` shows a skeleton in place of the figure.
- The figure keeps to one line: where the tile is narrower than the figure at its size, as a
  phone's two tiles to a row or four beside a sidebar can be, it takes the size that fits rather
  than break mid-number, down to just over the label's size. A figure that would need smaller
  wraps, so keep figures short: a compact one (`notation: 'compact'` in `format`, so $10.6M rather
  than $10,620,000) keeps its size in more tiles.
- The icon or the Live tag shares the label's line alone, so the figure and the notes have the
  tile's width. Give every tile in a row an icon or a Live tag, or give none of them one, and
  their figures start level. Keep a label short enough to sit beside its icon in the narrowest
  tile the layout gives it: where it wraps, its figure starts a little below its neighbors'.
- The tile fills its cell, and children go at its foot: a sparkline from the chart panel block,
  or a `Progress`. So the tiles in a row are one height and their sparklines end on one line,
  whatever each tile says above them.
- Lay a row of tiles out with `Grid` or `Columns`, two to a row on a phone, where they read best
  with `size="small"`. There the icon steps aside and the Live tag takes a line of its own under
  the figure, so the label keeps to one line. Keep a note to a few words, or it wraps beside a
  neighbor that doesn't.

## Leaderboard

In `src/blocks/leaderboard/`.

### Rankings: leaderboard

`src/blocks/leaderboard/` holds `Leaderboard`, a ranked list, best first: sales reps by what
they've booked, students by their marks, teams by their points. It sits flush in a section box,
and its rows are divided edge to edge.

- Each of the `entries` has a `name`, which its avatar's initials come from, a `detail` line under
  it, an optional `value` (hidden on a phone, so put it in `detail` too if it matters there), and a
  `progress` in percent toward its goal, drawn as a bar with the figure beside it. Past 100 is
  past the goal, and the bar stays full.
- `label` names the list to a screen reader, and `goalLabel` says what the percentage is of, such
  as "of quota", so each bar reads as "Maya: 116% of quota".
- The bar is success at the goal, primary from 85%, warning from 70% and danger under that;
  `progressColor` sets your own steps.
- `renderName` makes each name a link, with a router's `Link`.
- `start` numbers a later page from where the first ended, and only place 1 wears the crown.
- `stacked` puts each bar under its name at every width, for a list in a narrow column such as
  a third of the page. On a phone it's always under it.
- `loading` shows skeleton rows, and `empty` is what shows with no entries, such as an
  `EmptyState`.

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

## Lost focus

In `src/blocks/lost-focus/`.

`focusIfLost(place)` moves the keyboard's focus to `place`, an element, when a change took away the
button that had it. It does nothing when the visitor is in a field, on a button or in a dialog.

- Call it once the page has changed, as from an effect that follows the new data, for a row that was
  removed, a dialog that closed or a view that took another's place.
- Use it in place of `document.activeElement === document.body`. Safari doesn't focus a button that
  is clicked. The focus goes to an element around it that only code can focus, such as `AppFrame`'s
  main, and that check then never holds.
- For the same reason `document.activeElement` isn't the button that was just clicked. To go back to
  it later, keep the click's `event.currentTarget`.
- `place` needs a `tabIndex={-1}` when it's no control, as a heading or a list isn't.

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

## Period bar

In `src/blocks/period-bar/`.

### A dashboard's heading: period-bar

`src/blocks/period-bar/` holds `PeriodBar`, the top of a dashboard page: the dates the page covers
over its title (`range`, with a `rangeTag` such as "Week 11 of 13"), the title as the page's `h1`,
a line under it, and the controls that set what every panel below shows.

- `periods` is a `SegmentedControl` of the spans a visitor can pick, such as a month, a quarter
  and a year, with `period` and `onPeriodChange`.
- `filters` are `Select`s, each with a `label` its select is named by, an `icon`, its `options`,
  and a `defaultValue`: the value that filters nothing, such as every region.
- `actions` go at the end, such as an Export button.
- On a phone the filters fold into one Filters button, which counts those set away from their
  default and opens them in a modal, with Reset to put them back. The period and the actions stay
  on the page.
- Reset calls each filter's `onChange` in turn. Filters kept together, in one state or the page's
  address, take `onReset`, which sets them all back in one update, since each `onChange` built
  from the same render's values would undo the one before.
- Keep the period and the filters in the page's state or its address, and read them where each
  panel loads its numbers, so every panel follows them.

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
