# Family portal

An elementary school's portal for families: two children's day, timetable, homework, progress, messages, calendar and forms, behind a sign-in.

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

- `/`: Today
- `/sign-in`: Sign in
- `/sign-up`: Sign up
- `/app/timetable`: Timetable
- `/app/homework`: Homework
- `/app/homework/diorama`: Assignment
- `/app/progress`: Progress
- `/app/messages`: Messages
- `/app/calendar`: Calendar
- `/app/forms`: Forms
- `/app/forms/science-center`: Permission slip
- `/app/account/security`: Security

## Where things are

- `src/`: its own code. `src/main.tsx` starts it and `src/App.tsx` draws it.
- `src/blocks/activity-feed/`: What just happened, newest first, as a Timeline of events: an icon by kind, a line and its detail, a figure and when, announced as it grows.
- `src/blocks/app-shell/`: An admin's frame on AppFrame: a header with search, the bell and the account, and a nav column that folds to a rail.
- `src/blocks/auth-kit/`: Accounts on React Router 8: sign-up, passwords, passkeys, emailed links, SSO, two-factor, resets, recovery and error pages, on an MSW mock API.
- `src/blocks/board/`: Columns of cards with a count and a figure each. A card moves by dragging or from its menu, and a phone shows one column at a time.
- `src/blocks/chart-panel/`: A chart from bestax-charts in a section box, with a headline figure over it, and the sparkline a tile draws under its figure.
- `src/blocks/color-scheme/`: Light, dark or the system's scheme, kept between visits and tabs: a store, a navbar toggle and a footer switch for bestax's Theme.
- `src/blocks/data-table-panel/`: A DataTable in a section box, with view tabs and their counts, a search and filters, a bar for the selected rows and the range shown.
- `src/blocks/event-list/`: Events by date as rows, cards or short lines, each with a date tile, a tag, the spots left and a sign-up, and the dialog the sign-up opens.
- `src/blocks/file-save/`: Hands the visitor a file the app made, such as an export, a calendar file or a set of recovery codes, through a link in the page.
- `src/blocks/kpi-tile/`: One key figure in a box: its label, the figure, its change and a note, an icon or a Live tag, and room for a sparkline.
- `src/blocks/lost-focus/`: Gives the keyboard's focus a place to go when a change takes away the button that had it, and leaves it alone when the visitor has moved on.
- `src/blocks/month-calendar/`: A month of events to read: a grid of days with a bar across the ones an event runs, chips that filter by kind, and dots over a list on a phone.
- `src/blocks/page-viewer/`: A button on the right edge that opens every page of the template, its demo accounts and the messages it would have sent.
- `src/blocks/pale-tones/`: A tag and a notice in a color's pale tint that turn to a dark tint on a dark page, where isLight alone stays pale.
- `src/blocks/scroll-memory/`: Back and Forward return to where each page was left, and a link to a section goes to it each time it's followed.
- `src/blocks/section-box/`: The box a dashboard's panels sit in: an icon, a title, a short note and controls in a heading, over padded or flush content.
- `src/blocks/timetable/`: Times down the side and a column for each room or day, with a template's own items in the cells, which folds into a list by time on a phone.
- `src/scenes/key-shield/`: A friendly shield with a smiling face holding a key in both hands, ringed by sparkles on a soft glow.
- `src/scenes/meadow-kit/`: What the scenes on a green hill share: a kite on its string and a berry bramble.
- `src/scenes/scene-kit/`: What every scene draws with: seeded scatters, smooth paths, palettes, gradient fills, a glow, the scene frame and the mascot button.
- `src/scenes/schoolhouse-hill/`: A schoolhouse with a bell tower on a hill under a sky of kites, with a berry bramble in front of it.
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

## Board

In `src/blocks/board/`.

### Columns of cards: board

`src/blocks/board/` holds `Board`, work in columns by where it stands: deals by stage, homework by
what's left to do.

- `columns` are the page's own state, each with its `items` in the order they show. `renderCard`
  returns what's on a card, and `Board` draws the card around it. Start it with a line of small
  text, such as a company's name, since the menu button sits at its end.
- `onMove(item, to)` moves a card. The page takes it out of its column and puts it in `to`, most
  often at the top. Without `onMove` nothing moves, and the cards have no "Move to" menu.
- Dragging and the menu do the same thing, and the menu is the way there by keyboard, by touch and
  with a screen reader. Keep it: don't leave a move that only a pointer can make. The board says
  each move aloud once the page has made it. Return `false` from `onMove`, or a promise of it, for a
  move the page turns down, so the board doesn't wait for it. A move that takes time, such as a
  save, returns its promise, so the board says nothing until it's done.
- `renderActions` adds to a card's menu, in `Dropdown.Item`s: a link to its page, or "Mark as lost".
- `count` is for a column that shows only some of its cards, with a button in `footer` for the rest.
- `minColumnWidth` is where the columns stop shrinking and the board scrolls sideways.
- On a phone the columns become tabs. Pass `phoneColumn` and `onPhoneColumnChange` to keep the one
  on show in the address, or `defaultPhoneColumn` to say where it starts.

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

## Event list

In `src/blocks/event-list/`.

### Events by date: event-list

`src/blocks/event-list/` lists what's coming up, and holds the dialog a sign-up opens.

- `EventList` takes `items`, or `groups` of them under headings, such as months, or the shifts of one
  event. A day is written `2026-12-17`, and an event that runs on takes an `end`.
- `layout` is `rows`, a Box each, `cards`, a grid, or `lines`, short ones for a sidebar. `boxed` puts
  each group of lines in a Box. `tile={false}` leaves the date tile out, for shifts of one day.
- `tag` is the kind of event, and its color is the date tile's too. `note` is a second mark, such as
  "Volunteers needed". Lines show neither.
- `spots` draws how many are left. `signUp` adds the button. A full event says Full, or offers what
  `whenFull` names, such as a waitlist. `for` says which events take a sign-up, for ones that count
  no spots. With a `signUp` and no `whenFull`, the list reads as shifts to fill, and a full one says
  All filled.
- `actions` returns buttons of the page's own for an event, such as one that adds it to a calendar.
  Name each after its event.
- `SignUpDialog` opens while it has an `event`. The page holds its fields as children, checks them in
  `onSubmit`, and hands back `error` or `sent`. The dialog moves focus to either.
- `to` links an event's title to its page, by the router.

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

## Month calendar

In `src/blocks/month-calendar/`.

### A month of events: month-calendar

`src/blocks/month-calendar/` shows a month to read. It picks no day and books nothing: for that, use
bestax's `Calendar` or `DateInput`.

- `MonthCalendar` takes `events` and `kinds`. A day is written `2026-12-17`, and an event that runs
  on takes an `end`, its last day, which draws one bar across them.
- `kinds` names each kind and gives it one of Bulma's colors. Each gets a chip that shows or hides
  its events. `legend={false}` drops the chips.
- `status` is `moved` or `canceled` for an event that changed. The grid and the list both say so. A moved
  event's `time` is the one it had.
- `to` links an event's title to its page, by the router. `onDayClick` makes each day's number a
  button, and `selectedDay` marks the one the page has open.
- On a phone the month is dots over a list of its events. `agenda={false}` leaves the list to the
  page, `renderAgenda` draws another, and `phoneView="list"` shows the list alone.
- The block holds the month unless the page gives `month` and `onMonthChange`, as it holds the kinds
  unless the page gives `selectedKinds` and `onKindsChange`.
- `today` marks a day of your own, for a demo set on a fixed one.
- The day names and the month come from a `LocaleProvider`'s locale, or the browser's. The
  provider's locale also says which day the week starts on, and `weekStart` sets it by hand.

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

## Timetable

In `src/blocks/timetable/`.

### Times by room or by day: timetable

`src/blocks/timetable/` holds `Timetable`: times down the side, a column for each room, day or
coach, and your own items in the cells. It places things and draws none of them: the tabs,
filters and booking around a timetable, and every state of an item, stay in the page.

- `columns` are `{ id, label, note }`, `rows` are `{ id, label }`, usually times, and each of
  `items` names its `column` and its `row`. Items that share both stack in one cell. Extend
  `TimetableItem` with what your items carry, and `renderItem(item, { fold, column })` draws one.
- `spans` are rows that say one thing across every column, such as a break: `{ row, label, icon }`.
- An item longer than a row takes `rowSpan`. It stops short of a span's row and of a slot that
  holds another item. `fill` makes a lone item cover its cell to the edges.
- A column with `current` is shaded from its header down and tagged with `currentLabel`, "Today"
  unless you say otherwise.
- From a tablet up it is a `Table`, with a header for each column and each time, so give it a
  `label`. On a phone it folds into a list by time, each time a heading (`listHeading`, an `h3`
  unless you say otherwise) over the items that start then, and `fold` is `'list'`.
  `listUpTo="tablet"` gives a tablet the list too, for items too wide for a narrow column.
- In the list each item sits under its column's label. `hideColumnInList` leaves that off for a
  `renderItem` that writes the column inside the item. `phoneColumn` lists one column alone, for
  a column to a day where the visitor picks the day, and skips a time that column has nothing at.
- `empty` shows in place of the rows while there are no items, such as when a filter matches
  none. Filter the `items` you pass, never the rows. With `phoneColumn` the list shows it too
  while that column has nothing, so give it words for an empty day when no filter is set.
- `ruled` draws a rule under each row and leaves the headers plain, `centered` centers them, and
  `stickyTop` is where the headers stick as the page scrolls, such as a fixed navbar's height.
- An item's card fills its cell's height, so a row's cards end level. Leave the card's own
  height alone.
