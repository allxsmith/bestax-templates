# Comettrail

An invented exchange for invented coins, on live mock prices: a public site, and an app with a candlestick chart, an order book and orders that fill.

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
- `/coins/BMTH`: A coin
- `/fees`: Fees
- `/card`: The card
- `/card/compare`: Compare the cards
- `/card/apply`: Apply for a card
- `/security`: Security
- `/help`: Help center
- `/help/market-and-limit-orders`: A help page
- `/legal/card`: Card terms
- `/sign-in`: Sign in
- `/sign-up`: Sign up
- `/app`: Dashboard
- `/app/markets`: Markets
- `/app/trade/BMTH`: Trade
- `/app/orders`: Orders
- `/app/wallets`: Wallets
- `/app/deposit`: Deposit
- `/app/withdraw`: Withdraw
- `/app/history`: History
- `/app/card`: Card
- `/app/account/security`: Account security

## Where things are

- `src/`: its own code. `src/main.tsx` starts it and `src/App.tsx` draws it.
- `src/blocks/app-shell/`: An admin's frame on AppFrame: a header with search, the bell and the account, and a nav column that folds to a rail.
- `src/blocks/auth-kit/`: Accounts on React Router 8: sign-up, passwords, passkeys, emailed links, SSO, two-factor, resets, recovery and error pages, on an MSW mock API.
- `src/blocks/call-to-action/`: A rounded band on primary with a heading, a line and the actions beside it, or centered over a form.
- `src/blocks/card-dialogs/`: Four dialogs for looking after a card: spending limits, a replacement for one that's lost or damaged, a travel notice, and its number, shown for a minute.
- `src/blocks/chart-panel/`: A chart from bestax-charts in a section box, with a headline figure over it, and the sparkline a tile draws under its figure.
- `src/blocks/color-scheme/`: Light, dark or the system's scheme, kept between visits and tabs: a store, a navbar toggle and a footer switch for bestax's Theme.
- `src/blocks/doc-parts/`: What a page of docs or help is made of: callouts, code in several languages, linked headings, tables, page feedback, and the links around it.
- `src/blocks/faq/`: Questions in Collapses that keep one open at a time, beside a head and a box for whatever the list leaves out.
- `src/blocks/feature-grid/`: Cards of features or services, each an icon on a soft tile, a heading, a line and an optional footer, three across.
- `src/blocks/file-save/`: Hands the visitor a file the app made, such as an export, a calendar file or a set of recovery codes, through a link in the page.
- `src/blocks/fintech-kit/`: What a money demo's pages share: the notices that say no money is real, a brand mark, money written out, a row for a payment, and a store for its made-up data.
- `src/blocks/hero/`: Two heroes: words beside a scene, stacked on a phone, or a dark one with a scene behind its words and the navbar in its head.
- `src/blocks/kpi-tile/`: One key figure in a box: its label, the figure, its change and a note, an icon or a Live tag, and room for a sparkline.
- `src/blocks/live-data/`: Seeded numbers that tick on a timer, so a dashboard looks live in a demo, with the switch that pauses them.
- `src/blocks/lost-focus/`: Gives the keyboard's focus a place to go when a change takes away the button that had it, and leaves it alone when the visitor has moved on.
- `src/blocks/market-data/`: An invented market from seeds: prices that tick with the live clock, the candles behind them, and an order book round the last price.
- `src/blocks/marketing-kit/`: What the marketing blocks are built with: a page band, the head each section opens with, its eyebrow tag and the icon tile.
- `src/blocks/order-book/`: An order book: asks over bids with the last price and the spread between them, each level's depth drawn as a bar behind its row.
- `src/blocks/order-ticket/`: A ticket that places an order: buy or sell, an order type, an amount with quick values and a slider, what it comes to, and a notice that no money moves.
- `src/blocks/page-viewer/`: A button on the right edge that opens every page of the template, its demo accounts and the messages it would have sent.
- `src/blocks/pale-tones/`: A tag and a notice in a color's pale tint that turn to a dark tint on a dark page, where isLight alone stays pale.
- `src/blocks/price-history/`: A price over time in a section box: candles with volume or a line, a switch between ranges, and the latest price with its change over the range.
- `src/blocks/scroll-memory/`: Back and Forward return to where each page was left, and a link to a section goes to it each time it's followed.
- `src/blocks/section-box/`: The box a dashboard's panels sit in: an icon, a title, a short note and controls in a heading, over padded or flush content.
- `src/blocks/site-footer/`: A site's footer: the brand and a line, columns of links and contact details, the copyright and the color scheme switch.
- `src/blocks/site-navbar/`: A marketing site's navbar: the brand, the pages as router links with the current one marked, and actions, folding into a burger menu.
- `src/blocks/site-search/`: A search over a site's own pages: a button with its shortcut, a dialog of grouped results with the match marked, and the search for a results page.
- `src/blocks/step-form/`: A form in steps: one step's fields at a time, a summary of what's wrong, an optional review of every answer, and a draft kept in the browser.
- `src/blocks/steps/`: How something works, in order: numbered cards in a row, each with a heading, a line and room for a small picture, stacked on a phone.
- `src/scenes/card-art/`: The face of an invented payment card: a chip, a contactless mark, its issuer's name, a sparkle mark of its own and the words that say it is a demo.
- `src/scenes/comet-coin/`: A glowing coin with a ring round it like a planet, trailing a long tail of sparks across a sky hung with curtains of light.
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

## Card dialogs

In `src/blocks/card-dialogs/`.

### Looking after a card: card-dialogs

`src/blocks/card-dialogs/` holds the dialogs a page opens for a card: `LimitsDialog`, what it may
spend, `ReplaceDialog`, a new card for one that's lost, stolen or damaged, `TravelDialog`, where
its holder is going and when, and `NumberDialog`, its number to copy.

- The page renders a dialog while it's open, and takes it away in `onClose` and `onSaved`. All but
  `NumberDialog` need a React Router data router, since a save loads the page's figures again before `onSaved`
  runs. A new card's last four digits come to the page that way, from its own API.
- The API calls stay in the template: `onSave(limits)` and `onReplace({ reason, speed })` return
  its promise, and an `Error` it rejects with is what the dialog says went wrong.
- `LimitsDialog` asks for cash a day only when the saved `limits` have `cashDay`, and for kinds of
  shop to turn down only when `kinds` has any. A kind's `note` says what else holds for it now. `most` is the highest a month or a purchase may go,
  and `monthly`, `perPurchase` and `cashDay` give a field its own label, hint and range. A field with its own `min` takes any whole dollar
  unless you give its `step` too.
- Give `overMonthly` the words for a purchase limit that's over the month's, to say it under the
  field and hold the save. The API checks it either way.
- `ReplaceDialog` comes with a bank's three reasons and two speeds. Give `reasons` or `speeds` to
  change them, each with at least one. With one speed it doesn't ask how fast. `newNumber` says
  the old number stops, which shows the warning and `moves`, the line on what else follows.
- `TravelDialog` hands `onSave` the countries and the first and last day, as `YYYY-MM-DD`. A
  notice names 12 countries at most, each in 40 letters, and the field says so at the twelfth. Give it the saved `notice` to change that one, and `onRemove` to offer to take it back. `covers` is the
  line that says which cards it's for. The page's own row says what the notice does, and the API
  checks the days again, with `readNotice` in the mocks. `onRemoved` stands in for `onSaved` when a
  notice is taken back. `useToday` gives the visitor's day, for a row that goes once the trip is over.
- `NumberDialog` shows a number for a minute, each part with a copy button, and then calls
  `onClose`. Ask who it is first, as auth-kit's `withStepUp` does, and drop the number from the
  page's state in `onClose`, so it leaves the page with the dialog. Its children are the card's
  drawing. Use only a demo's own `0000` numbers.
- Every line has a bank's words to start with. The row that says a card is on its way is the
  page's own.
- They all render outside the page, at the end of the document, so put the project's colors on a
  `Theme` with `isRoot`, or the dialogs miss them.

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

## Fintech kit

In `src/blocks/fintech-kit/`.

### A money demo's shared pieces: fintech-kit

`src/blocks/fintech-kit/` holds what the pages of a bank, an exchange or a brokerage demo share.

- Nothing here is real money, and the pages say so: `DemoBand` across the top of each public page,
  `DemoTag` in the app's header, `DemoNote` at the foot of its sidebar with the reset button, and
  `NotReal` in the public footer. Keep all four while the data is made up.
- Keep every business, person, rate and figure invented: no real bank, exchange, broker or card
  network, by name, logo or card design.
- `money` writes dollars and cents with a true minus sign, `dollars` whole dollars, `shortDay` a
  date as "Dec 19" and `ending` the last four digits of an account as "••0003".
- `typedAmount` reads a typed amount: `1,500.25` is a number, and `1,5` is NaN rather than fifteen.
- `demoStore(database, key, seed)` keeps a piece of made-up data in IndexedDB: `read`, `update`
  with a function of the data, and `reset` back to the seed. Call it from the mock API's
  handlers, never from a page.
- `BrandMark` is the brand in a navbar (`compact` in an app's header), `PageHeader` a signed-in page's heading,
  `Callout` a soft box that says one thing, `Figure` a number under its label, and `PaymentRow`
  one payment in a list.
- `StatusTag` says how something stands in a tag that follows the color mode. Use it rather than
  Tag's `isLight`, which stays pale in dark mode.
- `useChange` runs a change to that data, loads the page's figures again and keeps what went
  wrong. Start the router with `useTransitions: false`, a `startApp` option, or what a page says
  after `run` can come before the figures do. `useSavedChoice` does the same for a choice that
  saves as it's picked, one save at a time, so the newest pick is what's kept. `SavedSwitch` is a
  switch built on it, and `FreezeSwitch` the one that freezes a card. `ResetButton` puts the seed
  back, and `ChoiceGrid` sets the radio cards of a `Radios` in even columns.
- `useAnswer` is React Router's `useActionData`, kept until the page calls `drop`. The router forgets
  an answer as the page loads again, which `useChange` or an order that fills makes any page do. Draw
  a dialog from this one, and it stays until it's closed.
- A form that takes a card uses the test-card-field block, which takes only the demo's own test
  numbers.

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

## Market data

In `src/blocks/market-data/`.

### The invented market: market-data

`src/blocks/market-data/` works out an invented market from seeds, moving with the live-data
block's clock: prices, the candles behind them and an order book round the last price.

- An `Instrument` is a symbol, a name, a `seed` of its own, its `price` as the page loads and the
  `decimals` its price is written to. Keep the names invented, never a real coin, share or company.
- `useQuote(instrument)` gives the price and the day so far (open, change in percent, high, low,
  volume), `useCandles(instrument, span)` a span's candles with the live price in the last one,
  and `useBook(instrument)` the asks and bids round the price. All three read the clock, so they
  need live-data's `LiveProvider` above them, and a `LiveToggle` on the page to stop it.
- Everything comes from the seed and the clock's tick, so two parts of a page that show one
  instrument agree, and a reload starts from the same market. Every span adds up the same steps
  of 15 minutes, so a candle's `minutes` is a multiple of 15. Never draw a price from
  `Math.random`.
- `candles`, `priceAt`, `quoteAt`, `candlesAt` and `bookAt` are the same sums without the clock,
  for a mock API or a list that doesn't move.
- `Change` writes a move in percent with an arrow, colored up or down, and a dash when it
  rounds to nothing. `formatPrice` writes a
  price to its instrument's decimals.
- `marketCalendar()` dates the market by the visitor's own today, where the candles end on an
  invented day: `marketDays`, `daysBack` and `dateBack` name the days it opened, and `onMarketDays`
  and `onMarketTimes` put days or clock times on candles. Give it `isOpen` for a market that shuts,
  such as at weekends, and it skips those days. Make one calendar for the project, in a file of its
  own, and call it as a page draws, so one left open past midnight moves on.
- `todaysDate`, `isToday` and `writeDate` are for dates kept as `2026-12-18`.
- With a real feed, keep the types and replace the hooks: the order-book, order-ticket and
  price-history blocks take plain levels, amounts and candles, wherever they come from.

## Order book

In `src/blocks/order-book/`.

### The order book: order-book

`src/blocks/order-book/` holds `OrderBook`, a table of asks over bids with the last price and the
spread between them.

- Give it `asks` with the best ask last and `bids` with the best bid first, each level a `price`,
  a `size` and a `total`, the size of that level and every better one. The bar behind a row draws
  its total against the deepest on either side.
- `formatPrice`, `formatSize` and `formatTotal` write the numbers, and `labels` and `sides` name
  the columns and the two sides, so the same book lists a coin's pair or a contract's Yes and No.
- `onPick` makes each price a button that hands its level back. Use it to fill the price of an
  order ticket beside the book, and leave it out where there's no ticket.
- The rest are the section box's props: `title`, `note`, `icon`, `actions`.
- The levels are the page's to keep. With the live-data block, redraw them on its tick and keep a
  `LiveToggle` on the page, since a book that moves needs a way to stop it.

## Order ticket

In `src/blocks/order-ticket/`.

### Placing an order: order-ticket

`src/blocks/order-ticket/` holds `OrderTicket`, the form that places an order: a side, an order
type, an amount and what it comes to.

- The ticket keeps no market. The page holds `side`, `type` and `amount`, works out the `summary`
  lines (price, fee, total) and words the `submit` button, so the sums live in one place.
- `amount` is the text as typed. Check it in the page and hand back `problem`, which the ticket
  shows under the field and ties to it.
- `quick` gives the buttons under the amount, each a label and the amount it sets. `share` and
  `onShare` add a slider for the share of the balance, 0 to 100. Leave them out for none.
- `sides` renames the two sides (Yes and No, say), `types` fills the order type select, and
  `prefix` and `suffix` put a unit either side of the amount.
- Children sit over the amount: a picker for what to trade, or a limit price.
- `onSubmit` places the order. While its promise is open the button waits and a second press does
  nothing.
- Every ticket ends "Demo, no real money." and `notice` says what the order really does. Keep it
  while the orders are made up.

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

## Price history

In `src/blocks/price-history/`.

### A price over time: price-history

`src/blocks/price-history/` holds `PriceHistory`, a chart of a price in a section box: candles with
volume, or a line.

- `points` are the range's candles, oldest first: a `time` as the axis writes it, `open`, `high`,
  `low`, `close` and, for the bars under them, `volume`. `type="line"` draws each point's close.
- `label` names the chart for a screen reader, which reads its points as a table.
- `ranges`, `range` and `onRange` add the switch between ranges. The page loads each range's
  points, so the block draws whatever it is handed.
- `figure` writes the latest close over the chart, with its change since the range's first open.
- `formatPrice` and `formatVolume` write the numbers, and `referenceLines` draws a line across
  the chart, such as an open order's price.
- The charts are bestax-charts' `CandlestickChart` and `AreaChart`, so they follow the theme's
  colors and the color scheme.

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

## Step form

In `src/blocks/step-form/`.

### A form in steps: step-form

`src/blocks/step-form/` holds `StepForm`: a row of steps, one step's fields at a time with Back and
Continue, and the answers handed back in `onSubmit`. It brings no section or container, so it drops
into any page.

- A step is an `id`, a `label` for the row of steps, a `title`, and `render`, which draws its
  fields from the step it's handed: `answers` holds every answer so far, earlier steps' included,
  `set(name, value)` changes one, and `field(name)` gives a bestax control its `id` and its
  problem. Spread it on the control itself (`<Input label="First name" {...field('firstName')} />`),
  never on a `Field` around it, and give a control that takes no message `field(name).id` as its
  `id`, so the summary's links reach it.
- `validate` returns a problem per answer, in words that say what to do ("Enter your first name"):
  the summary lists those words as links, and nothing else names the field.
- `onNext` runs when a valid step is left, for a step that asks a server. What it returns joins the
  answers. Changing an earlier answer sends the visitor back through that step's button, so its
  answer is never stale.
- `actions: false` is for a step that draws its own way on with `next()` and `back()`. `when`
  leaves a step out, and `next` and `nextIcon` word its button.
- `review` ends the form in a list of each step's `summary`, with a Change button back to it, and
  `acknowledgement` there is a box the visitor has to tick.
- `draft` keeps a half-filled form: `session` for this tab, `local` until it's sent. Name answers
  that must never be kept, such as a signature, in its `omit`, with any JSON can't hold, such as a
  file. A draft comes back at the step it was left on, or at the first step that has to be gone
  through again: one missing an answer, or one with `onNext`, whose answer may have changed.
  Sending clears it, and `clearDraft` does for a page that resets its data.
- `onSubmit` may be async. What it resolves to goes to `sent`, which draws what replaces the form,
  and what it throws is shown above the fields with the visitor's answers kept.
- For a page that puts the row of steps somewhere else, such as a band under its navbar, call
  `useStepForm` and place `StepFormSteps` and `StepFormBody` yourself. `step` and `onStepChange`
  let a router keep the current step in the address.
