# Clovermead Cornhole

A cornhole league's site, with standings, a schedule, matches frame by frame, player stats, a playoff bracket, team sign-up, and score entry for its admin.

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
- `/standings`: Standings
- `/schedule`: Schedule
- `/schedule/week-10-bag-dads-slide-rules`: A match, frame by frame
- `/teams`: Teams
- `/teams/bag-dads`: A team
- `/players`: Players
- `/players/dana-whitlock`: A player
- `/playoffs`: Playoffs
- `/leaders`: Leaders
- `/join`: Sign up a team
- `/join/check`: Sign-up with things to fix
- `/join/done`: Signed up
- `/rules`: League rules
- `/sign-in`: Sign in
- `/admin`: Score entry
- `/admin/account/security`: Security

## Where things are

- `src/`: its own code. `src/main.tsx` starts it and `src/App.tsx` draws it.
- `src/blocks/auth-kit/`: Accounts on React Router 8: sign-up, passwords, passkeys, emailed links, SSO, two-factor, resets, recovery and error pages, on an MSW mock API.
- `src/blocks/bracket/`: A single-elimination bracket: rounds joined by lines, each match a card of two teams with seeds and scores, and tabs for the rounds on a phone.
- `src/blocks/call-to-action/`: A rounded band on primary with a heading, a line and the actions beside it, or centered over a form.
- `src/blocks/chart-panel/`: A chart from bestax-charts in a section box, with a headline figure over it, and the sparkline a tile draws under its figure.
- `src/blocks/color-scheme/`: Light, dark or the system's scheme, kept between visits and tabs: a store, a navbar toggle and a footer switch for bestax's Theme.
- `src/blocks/data-table-panel/`: A DataTable in a section box, with view tabs and their counts, a search and filters, a bar for the selected rows and the range shown.
- `src/blocks/faq/`: Questions in Collapses that keep one open at a time, beside a head and a box for whatever the list leaves out.
- `src/blocks/file-save/`: Hands the visitor a file the app made, such as an export, a calendar file or a set of recovery codes, through a link in the page.
- `src/blocks/fixtures/`: One day's games: each with its time, the two teams round the score or a status, and where it is played.
- `src/blocks/hero/`: Two heroes: words beside a scene, stacked on a phone, or a dark one with a scene behind its words and the navbar in its head.
- `src/blocks/kpi-tile/`: One key figure in a box: its label, the figure, its change and a note, an icon or a Live tag, and room for a sparkline.
- `src/blocks/leaderboard/`: A ranked list, best first: each entry's place, with a crown for the first, its avatar, name and a line under it, a figure, and a bar toward its goal.
- `src/blocks/league-kit/`: What the league blocks are built with: a team's mark and name, its last results as chips, and the look a league sets once.
- `src/blocks/logo-row/`: Customers' names as wordmarks beside icons, under a line saying who they are, six across on a wide screen.
- `src/blocks/lost-focus/`: Gives the keyboard's focus a place to go when a change takes away the button that had it, and leaves it alone when the visitor has moved on.
- `src/blocks/marketing-kit/`: What the marketing blocks are built with: a page band, the head each section opens with, its eyebrow tag and the icon tile.
- `src/blocks/page-viewer/`: A button on the right edge that opens every page of the template, its demo accounts and the messages it would have sent.
- `src/blocks/pale-tones/`: A tag and a notice in a color's pale tint that turn to a dark tint on a dark page, where isLight alone stays pale.
- `src/blocks/scoreboard/`: A game's head: the two teams round a big score, a row of facts such as its date and venue, and the line score in a table.
- `src/blocks/scroll-memory/`: Back and Forward return to where each page was left, and a link to a section goes to it each time it's followed.
- `src/blocks/section-box/`: The box a dashboard's panels sit in: an icon, a title, a short note and controls in a heading, over padded or flush content.
- `src/blocks/site-footer/`: A site's footer: the brand and a line, columns of links and contact details, the copyright and the color scheme switch.
- `src/blocks/site-navbar/`: A marketing site's navbar: the brand, the pages as router links with the current one marked, and actions, folding into a burger menu.
- `src/blocks/standings/`: A league table: each team's place, mark and name, the columns its sport counts, its last results, and a line under the places that go on.
- `src/blocks/stats-band/`: A band of big figures, each under its icon, on primary or on its soft shade.
- `src/blocks/team-header/`: The head of a team's page: its mark, its name as the page's heading, tags and facts, actions, and its next game, in a box or on a band of its color.
- `src/scenes/backyard-cornhole/`: Two cornhole boards on a lawn under a sagging string of lights, a bag in the air headed for the near board's hole, by a fence and a house, with fireflies about.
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

## Bracket

In `src/blocks/bracket/`.

### The playoff bracket: bracket

`src/blocks/bracket/` holds `Bracket`, a single-elimination bracket built on the league kit: each
round a column of matches joined by lines to the match its winners meet in, and the champion's
place after the last.

- `rounds` run first to last. Each has an `id`, a `name` ("Semifinals"), an optional `when` under
  it, and its `matches` top to bottom. A round has half the matches of the one before, and each
  pair of matches feeds one match of the next round, in order: eight teams are rounds of four,
  two and one match, four teams two and one, two teams a single match.
- A match has an `id`, a `top` and a `bottom` side, an optional `note` over its card (when and
  where it's played), and `live` for one being played, which puts a dot before the note.
- A side has its `team` (the kit's `LeagueTeam`), a `seed`, a `score` and `won`: `true` draws it
  bold on a soft green row with a caret, which a screen reader hears as "Winner", and `false`
  draws it grey with a faint mark. Leave `won` out of both sides until the match is decided. A
  side with no team yet shows its `placeholder` in italics, such as "Winner of semifinal 1".
- `champion` is any node for the last column, such as a `Box` with a trophy `Icon` and the
  winner's name, under the heading `championLabel`. Left out, the bracket ends at the final.
- On a phone the rounds are `Tabs`, one round at a time, with `champion` under them,
  its heading over it.
  `defaultRound` is the `id` of the round a phone opens on, such as the one being played.
- `label` names the bracket to a screen reader: the box it scrolls sideways in when a tablet
  can't fit every round, and the tabs on a phone.
- `level` is the heading level of the rounds' names, `h3` unless you say.
- Team names link the way the league's `LeagueProvider` says. `renderScore` makes a score a link
  to its game. Left out, a score is plain text.
- The joining lines, the cards' edges and the cut-short names are the rules in `bracket.css`.
  The lines rely on each round halving the one before, so don't hand it a round that doesn't.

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

## Fixtures

In `src/blocks/fixtures/`.

### A day's games: fixtures

`src/blocks/fixtures/` holds `Fixtures`, one day's games in a box, built on the league kit: a
tinted head, then each game with its time, the two teams round the score or a status, and where
it is played. A schedule page is one `Fixtures` per day, and so is a results page.

- `title` is the day or the round, a heading at `level`. `tag` goes after it (a Tag saying
  "Tomorrow") and `note` at the head's other end (the venue and the first start).
- `fixtures` are the games in order. Each has an `id`, its `time` as it's shown, an optional
  `label` beside it ("Semifinal 1", "Board 3"), the `home` and `away` teams (the kit's
  `LeagueTeam`), its `venue`, and optionally a `venueDetail` line ("Sheet A") and a `warning` line
  under that (a snow delay).
- A game with a `homeScore` and an `awayScore` is played: the score shows in a tinted pill with
  `status` under it ("Final", "OT"), the winner's name is semibold and says "won" to a screen
  reader, and the loser's is grey. A tie marks nobody, so say it in `status`.
- A game without a score shows `versus` between the teams ("vs", or "at" for a league that lists
  the visitors first), or its `status` in that place, such as a Tag saying "Postponed".
- Names link the way the `LeagueProvider` says. A `Link` there takes `textColor="inherit"`, so a
  loser's name stays grey. `renderScore(fixture, score)` makes a score a link to its game, and
  `renderVenue(fixture, name)` a venue a link. Left out, both are plain text.
- In a list about as wide as a desktop's page a fixture is one row. In a narrower one, on a phone,
  a tablet or in a column, it stacks, and `stacked` stacks it at every width.
- `empty` shows under the head on a day with no games. With neither, the head stands alone, for a
  day off whose `note` says why.
- The block takes a `Box`'s other props, so `mt="5"` spaces one day from the next.
- The grid a fixture is laid out on, the one-line names and the lined-up digits are the rules in
  `fixtures.css`.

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

## League kit

In `src/blocks/league-kit/`.

### League pieces: league-kit

`src/blocks/league-kit/` holds what the league blocks (the standings, the fixtures, the
scoreboard, the bracket and a team's header) are built with. Nothing in it is a section of a page
on its own.

- `LeagueTeam` is a team as every league block takes it: an `id`, a `name`, the two or three
  letters of its mark (`short`), its mark's color (`tone`, one of Bulma's colors or its soft
  shade, such as `warning-soft`), and an optional `detail` line.
- `LeagueProvider` goes round the app once and sets the look for every league block inside it:
  `shape`, a `patch` (a soft square with a stitched edge) or a `disc` (a circle with a ring), and
  `renderTeam`, which makes each team's name a link with the router's `Link`.
- `TeamMark` draws a team's letters on its color, at `small`, `normal`, `large` or `huge`. A
  screen reader skips it, so the team's name always goes beside it. `TeamName` is the two
  together, with an optional line under the name. `isClipped` keeps both to one line each, cut
  short with an ellipsis, for a table's cell.
- `FormChips` draws the last results, oldest first, from letters (`"WLWWW"`) or a list. A screen
  reader hears one line, "Last 5: won, lost, won, won, won". With no results it draws nothing.
- The stitched edge, the ring, the square chips and the clipped lines are the rules in `league-kit.css`: an Avatar's
  and a Tag's props draw the rest.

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

## Scoreboard

In `src/blocks/scoreboard/`.

### A game's head: scoreboard

`src/blocks/scoreboard/` holds `Scoreboard`, the box at the top of a game's page, built on the
league kit: the two teams with large marks round a big score, a tinted row of facts, and the line
score in a table.

- `home` and `away` are the kit's `LeagueTeam`s, the home team on the left. `homeNote` and
  `awayNote` are the line under each name: a record, the bags a pair throws, "Visitors".
- With a `homeScore` and an `awayScore` the score shows, and the higher side wears a "Won" tag
  with a trophy (`wonLabel` changes the word). `isLive` is a game still on: the score shows and
  nobody has won. Without a score the board shows `versus` ("vs") in its place.
- `scoreLabel` is a small word under the score saying what it counts ("Games"), and `status` goes
  under that, such as a Tag saying "Final". Keep it short: on a phone it sits between the two
  teams, and a long one takes the names' room.
- `facts` are the row under the head, each an `icon` (a Font Awesome name) and its `text`, which
  can be a link: the date, the venue, the board or the sheet.
- `lineHeads` are the line score's headings with the total last ("1st", "2nd", "3rd", "T"), and
  `lineRows` a row for each team: its `team`, a figure in `cells` for each heading, and `won` for
  the row drawn semibold. The last column is bold on a tint. Left out, there is no table. `label`
  names the table to a screen reader.
- The names and the score are `Title`s, so the template's title font reaches them: set it once on
  `.title` in the template's stylesheet. The block names no font.
- `title` is a heading only a screen reader gets, at `level`, for a page the scoreboard heads:
  give it `level="h1"` there, such as "Bag Dads against Slide Rules".
- Names link the way the `LeagueProvider` says. A `Link` there takes `textColor="inherit"`, so a
  name keeps the title's color.
- On a phone each mark stands over its name, and the line score shows the marks alone, with the
  names kept for a screen reader.
- The block takes a `Box`'s other props, such as `mt="5"`.
- The head's three columns and its turn at a tablet, the total's tint and the lined-up digits are
  the rules in `scoreboard.css`.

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

## Standings

In `src/blocks/standings/`.

### The league table: standings

`src/blocks/standings/` holds `Standings`, a league table built on the league kit: each team's
place, its mark and name, the columns its sport counts, and its last results. It sits flush in a
section box.

- `columns` are the sport's own: each has a `key`, a short `label` ("W", "Pct") and a `title`
  saying what it stands for, which a screen reader reads in place of the label. `ColumnHead` draws
  the pair, for a table of your own. A column with `onPhone` stays on a
  phone, and the rest show from a tablet up, so mark the three or four that matter most.
- `rows` are the teams in order. Each has its `team` (the kit's `LeagueTeam`, whose `detail` is
  the line under the name), its `values` by column key, any node, so a difference can be colored,
  its `form` as letters, oldest first ("WLWWW"), which shows on a desktop once a team has some, and an optional `badge`
  after the name, such as a seed's Tag, which shows from a tablet up.
- `sortedBy` names the column the order comes from, drawn bold, most first unless `sortDirection` is
  `ascending`, as games behind is. The block doesn't sort: hand it the rows in order.
- `cutAfter` draws a line under that many of the rows, saying `cutLabel` ("Playoff line").
- `label` names the table to a screen reader, and names the box it scrolls in when a narrow
  screen can't fit it.
- `start` numbers a table that carries on from another, and `empty` is what shows with no rows.
- On a phone a team's name wraps, so it is always whole, and only the line under it is cut short.
  From a tablet up a name too long for its cell ends in an ellipsis. That, the closer columns on a
  phone, the lined-up digits and the dashed cut line are the rules in `standings.css`.

## Team header

In `src/blocks/team-header/`.

### The head of a team's page: team-header

`src/blocks/team-header/` holds `TeamHeader`, the top of a team's own page, built on the league
kit: the team's mark at its largest, its name as the page's `h1`, and what a visitor wants first.

- `team` is the kit's `LeagueTeam`. The heading is its name unless `title` says otherwise, as when
  the town goes in `eyebrow`, the line over the heading ("Kettle Bend · U12"), and the heading is
  the nickname alone. It is a `Title`, so the template's title font reaches it. Give a page one
  `TeamHeader`, since it holds the page's `h1`.
- `tags` are `Tag`s under the heading (division, seed, record). `facts` are a line of words behind
  Font Awesome icons, `{ icon: 'location-dot', text: 'Kettle Bend Community Rink' }`, and the
  block's children are a few words about the team under them.
- `actions` are `Button`s at the right, over the panel. `next` fills the panel with the team's
  next game: a `label` ("Next game"), the words before the opponent (`lead`: "at", "vs"), the
  `opponent` as a `LeagueTeam`, `when`, and a `venue` that `renderVenue` can make a link. `aside`
  puts any node in the panel's place.
- Left as it is, the header is a `Box` for the page's column. `banded` makes it a band of the
  team's `tone` across the window, so put it outside the page's `Container`: it brings its own.
  A filled tone (`info`) takes that color's own text color on both schemes, and a soft one
  (`info-soft`) follows the scheme. `crumbs` puts a `Breadcrumb` inside the band, over the rest.
- On a band the mark takes another shade of the team's color so it stands off it: the color
  itself on a soft band, its soft shade on a filled one. `markTone` picks a color instead.
- A link's own color doesn't follow a filled band. Give a `Link` in `crumbs` the band's text
  color, `textColor="info" colorShade="invert"` on an `info` band. The panel is a box in the
  page's own colors, so links inside it need nothing.
- The block has no stylesheet: every piece is a bestax component and its helper props.
