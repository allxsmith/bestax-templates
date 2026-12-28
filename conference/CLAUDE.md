# Conference

A web conference's site, with a schedule by room that folds to a list on a phone, speakers, tickets with a demo checkout, and a call for proposals.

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
- `/schedule`: Schedule
- `/schedule/tokens-all-the-way-down`: A session
- `/speakers`: Speakers
- `/speakers/amara-okafor`: A speaker
- `/tickets`: Tickets
- `/tickets/checkout`: Checkout
- `/tickets/confirmed`: You’re coming
- `/venue`: Venue and travel
- `/speak`: Call for proposals
- `/conduct`: Code of conduct

## Where things are

- `src/`: its own code. `src/main.tsx` starts it and `src/App.tsx` draws it.
- `src/blocks/call-to-action/`: A rounded band on primary with a heading, a line and the actions beside it, or centered over a form.
- `src/blocks/chart-panel/`: A chart from bestax-charts in a section box, with a headline figure over it, and the sparkline a tile draws under its figure.
- `src/blocks/color-scheme/`: Light, dark or the system's scheme, kept between visits and tabs: a store, a navbar toggle and a footer switch for bestax's Theme.
- `src/blocks/countdown/`: The time left until a moment, in tiles of days, hours, minutes and seconds, with what to show once it has passed.
- `src/blocks/faq/`: Questions in Collapses that keep one open at a time, beside a head and a box for whatever the list leaves out.
- `src/blocks/file-save/`: Hands the visitor a file the app made, such as an export, a calendar file or a set of recovery codes, through a link in the page.
- `src/blocks/hero/`: Two heroes: words beside a scene, stacked on a phone, or a dark one with a scene behind its words and the navbar in its head.
- `src/blocks/logo-row/`: Customers' names as wordmarks beside icons, under a line saying who they are, six across on a wide screen.
- `src/blocks/marketing-kit/`: What the marketing blocks are built with: a page band, the head each section opens with, its eyebrow tag and the icon tile.
- `src/blocks/page-viewer/`: A button on the right edge that opens every page of the template, its demo accounts and the messages it would have sent.
- `src/blocks/pale-tones/`: A tag and a notice in a color's pale tint that turn to a dark tint on a dark page, where isLight alone stays pale.
- `src/blocks/pricing/`: Plans side by side with the popular one on primary, priced by the month with a monthly or yearly switch or by any other unit, and a table comparing every plan.
- `src/blocks/saved-items/`: A save button for a listing, the store that remembers what was saved, a count for the navbar, and a list of saved searches with alerts.
- `src/blocks/scroll-memory/`: Back and Forward return to where each page was left, and a link to a section goes to it each time it's followed.
- `src/blocks/section-box/`: The box a dashboard's panels sit in: an icon, a title, a short note and controls in a heading, over padded or flush content.
- `src/blocks/site-footer/`: A site's footer: the brand and a line, columns of links and contact details, the copyright and the color scheme switch.
- `src/blocks/site-navbar/`: A marketing site's navbar: the brand, the pages as router links with the current one marked, and actions, folding into a burger menu.
- `src/blocks/stats-band/`: A band of big figures, each under its icon, on primary or on its soft shade.
- `src/blocks/team-grid/`: A group of people as initials Avatars with names and roles, in full cards, stacked tiles or one compact box, with optional tags, bio and actions.
- `src/blocks/test-card-field/`: A card form for a demo: it takes only made-up test numbers that start 0000, refuses a real number at its first digit, and lists the numbers to use.
- `src/blocks/testimonials/`: Customers' quotes, three across: five stars, the quote, and who said it beside an Avatar of their initials.
- `src/blocks/timetable/`: Times down the side and a column for each room or day, with a template's own items in the cells, which folds into a list by time on a phone.
- `src/scenes/city-skyline/`: A city skyline by the water: towers with lit windows and a light on each mast, a moon and stars above, and the city reflected in the water.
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

## Countdown

In `src/blocks/countdown/`.

### The time left until a moment: countdown

`src/blocks/countdown/` holds `Countdown`, a row of tiles that count down to `to`, a `Date` or a
string `Date` reads, and `fromToday({ days, hours, minutes })`, a target a demo can count down to
so the page never shows a date long past.

- `units` picks the tiles: days, hours and minutes by default, with `'seconds'` when the last
  stretch matters. The largest tile shown holds what the others don't, so hours without days can
  read 36, and the smallest rounds up, so the tiles read zero only once the time is up.
- `labels` replaces the word under a figure (`{ minutes: 'min' }`). Four tiles in a card on a
  phone want short words. `caps={false}` writes the words as given.
- `size="large"` is for a hero, `tiles` is `muted`, `raised` or `flat`, and `mono` sets the
  figures in the code family. A figure shrinks to fit a narrow tile.
- `label` is a heading over the tiles and `boxed` wraps both in a `Box`.
- Once `to` has passed, `reached` shows in the tiles' place and `onReached` runs once. It also
  runs at once for a `to` already past, so a page can show its open state from it. Give `to` a
  new value to start over.
- To assistive tech the row is a timer named by a sentence, "12 days, 4 hours and 37 minutes
  left", which changes once a minute at most. `until` ends the sentence in place of "left":
  `until="until doors open"`.
- A visitor who asked for reduced motion gets no seconds tile, and the rest change once a minute.
- `now` gives it a clock of your own, in milliseconds. A fixed one holds the tiles still for a
  test or a screenshot.
- Keep `to` out of the render: a `fromToday()` or `new Date()` written inline is a new moment on
  every render, which starts the countdown over. Set it once, in a constant or in state.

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

## Saved items

In `src/blocks/saved-items/`.

### Saving a listing for later: saved-items

`src/blocks/saved-items/` holds what a listing site needs to let a visitor keep things: `store.ts`
remembers them and `index.tsx` draws the controls.

- **A store** holds ids and knows nothing of what they name. `createBrowserStore(key, initial)`
  keeps them in `localStorage`, shared by every tab, and in memory where there is no storage.
  Make one per kind of thing, outside any component. A site with accounts writes a `SavedStore`
  over its API (`get`, `toggle`, `clear`, `subscribe`) and nothing else changes.
- **`useSaved(store)`** gives `ids`, `count`, `has(id)`, `toggle(id)` and `clear()`, and every
  component that reads the store follows a change.
- **`SaveToggle`** is the button on a listing: `saved`, `onToggle`, the listing's `name`, and an
  `icon` (a heart, a bookmark or a star) that fills when on. It takes a Button's props.
- **`SavedCount`** is the link for a navbar, with a badge of how many are saved. Its `href` is
  the one the browser opens, from the router's `useHref`. `onNavigate` follows a plain click in
  the page's router, and `isInverted` draws it white for a navbar on a dark band.
- **`SavedSearches`** lists saved searches, each with a switch for its email alerts and a button
  to remove it. The searches are the page's state: the block draws them and reports changes. After
  a remove, focus goes to the next search's button. Once the last is gone there is none, so
  `onRemove` then moves focus itself, to the section's heading.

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

## Team grid

In `src/blocks/team-grid/`.

### People as initials: team-grid

`src/blocks/team-grid/` holds `TeamGrid`, a group of people, each an initials `Avatar` with a name
and a role. It shows no photos: the Avatar draws the initials from the name.

- `layout` sets the density. `full` puts the Avatar beside the name in a card, with everything
  else under it. `stacked` puts the Avatar above the name, `align` start or center. `compact` is
  one bordered box of small rows, with `heading` as its label, and shows the Avatar, name and
  role only.
- `surface` is what each person sits on: `bare`, `card` (shadowed) or `bordered`. `columns` says
  how many across on a phone, a tablet and a desktop, counted by the grid's own width as Bulma's
  fixed grid does, and `avatarSize` is 40, 64 or 96.
- A page with several groups, such as staff and then a board, renders `TeamGrid` once per group,
  each with its own `heading` and layout. A search or a filter over the people is the page's: it
  hands each `TeamGrid` the people left. Give two people of one name an `id` each.
- A person's `avatar` sets its color, a `shade` of it such as `soft`, the initials' color and
  shade, and a round or square shape. Left out, the Avatar picks a color from the name.
- Each of the rest is optional and shows in full and stacked alike: `roleColor` for the role
  line, `meta` (a small line under it), `tags` (each with a color and an icon), `bio`, `groups`
  (labeled rows of Tags), `detail` (under a thin rule, two rows at most), `footer` (pinned to the
  foot, so the feet along a row line up) and `end` (the head's far end, for a Tag or a small
  action).
- `to` makes the name a router link to the person's page. The link is the name alone, never the
  whole card, so a `detail` or a `footer` can hold links of its own.
- Fonts are the template's: `className` lands on the block's root for a rule of the template's.

## Test card field

In `src/blocks/test-card-field/`.

### Cards in a demo: test-card-field

`src/blocks/test-card-field/` holds `TestCardField`, the card number, expiry and security code of a
form that takes no real card, and the test numbers it does take.

- Every template that takes a card uses these numbers and no others. Each starts `0000`, a range
  no card network issues from, and `TEST_CARDS` gives what each stands for: `approved`, `declined`
  or `check`, a card whose bank asks the visitor to confirm it's them. Word each one's `label` for
  the page (`cards`), and keep the numbers and what they do.
- A digit that would start a real number is dropped as it's typed or pasted, so a real card number
  never reaches the page's state, a draft or a mock API. Don't add a second card input beside this
  one, and don't turn the browser's saved cards back on: the fields set `autoComplete="off"` on
  purpose.
- The page holds the card (`value`, from `EMPTY_CARD`) and checks it when the form is sent:
  `checkTestCard(value)` gives the problems to hand back as `problems`, and with none, the test
  card, whose `outcome` the page acts on. Keep `lastFour(number)` and nothing else of a card.
- When the check finds problems, move the focus to the first field that has one, so a screen
  reader says what went wrong: the fields' ids are the `id` you give the block and `-number`,
  `-expiry` or `-code`. The preview's form shows it.
- The notice says "Demo, no real money". Pass `notice={false}` only where the page around the form
  already says so.
- No card network's name or mark goes beside the field. The icon is a plain card.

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
