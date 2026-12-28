# Elementary school

Thimbleberry, an invented elementary school: news, a month calendar, the lunch menu, care, family resources, the staff directory and enrollment.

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
- `/news`: News
- `/news/winter-concert`: A news story
- `/calendar`: Calendar
- `/lunch`: Lunch menu
- `/care`: Before and after care
- `/families`: Family resources
- `/staff`: Staff directory
- `/enroll`: Enroll
- `/contact`: Contact

## Where things are

- `src/`: its own code. `src/main.tsx` starts it and `src/App.tsx` draws it.
- `src/blocks/article/`: A story or a news post: its section, title and standfirst, the byline with its actions, a cover, the words, and columns beside them.
- `src/blocks/call-to-action/`: A rounded band on primary with a heading, a line and the actions beside it, or centered over a form.
- `src/blocks/color-scheme/`: Light, dark or the system's scheme, kept between visits and tabs: a store, a navbar toggle and a footer switch for bestax's Theme.
- `src/blocks/contact-form/`: A form to write to someone: name, email, a topic, fields of your own and a message, with its problems summed up and a thank-you once it's sent.
- `src/blocks/doc-list/`: A list of documents to download or open: a tile for the kind of file, its name, a line about it, a status and one button a row.
- `src/blocks/event-list/`: Events by date as rows, cards or short lines, each with a date tile, a tag, the spots left and a sign-up, and the dialog the sign-up opens.
- `src/blocks/faq/`: Questions in Collapses that keep one open at a time, beside a head and a box for whatever the list leaves out.
- `src/blocks/feature-grid/`: Cards of features or services, each an icon on a soft tile, a heading, a line and an optional footer, three across.
- `src/blocks/file-save/`: Hands the visitor a file the app made, such as an export, a calendar file or a set of recovery codes, through a link in the page.
- `src/blocks/filter-panel/`: A page's filters with counts, as a column that turns into a sheet on small screens or a bar with More filters, and the hook that narrows a list by them.
- `src/blocks/hero/`: Two heroes: words beside a scene, stacked on a phone, or a dark one with a scene behind its words and the navbar in its head.
- `src/blocks/marketing-kit/`: What the marketing blocks are built with: a page band, the head each section opens with, its eyebrow tag and the icon tile.
- `src/blocks/month-calendar/`: A month of events to read: a grid of days with a bar across the ones an event runs, chips that filter by kind, and dots over a list on a phone.
- `src/blocks/notice-bar/`: A thin band across the page with an icon, a bold lead-in, a line with a shorter one for a phone, a link, and a close button if asked.
- `src/blocks/page-viewer/`: A button on the right edge that opens every page of the template, its demo accounts and the messages it would have sent.
- `src/blocks/post-list/`: Stories or news posts as cards or rows: a cover, the section, the title as a router link, a line, the byline, and pagination.
- `src/blocks/results-bar/`: The line over a list of results with its count, a sort, a view switch and actions, and the empty state and pager that go under it.
- `src/blocks/scroll-memory/`: Back and Forward return to where each page was left, and a link to a section goes to it each time it's followed.
- `src/blocks/site-footer/`: A site's footer: the brand and a line, columns of links and contact details, the copyright and the color scheme switch.
- `src/blocks/site-navbar/`: A marketing site's navbar: the brand, the pages as router links with the current one marked, and actions, folding into a burger menu.
- `src/blocks/steps/`: How something works, in order: numbered cards in a row, each with a heading, a line and room for a small picture, stacked on a phone.
- `src/blocks/team-grid/`: A group of people as initials Avatars with names and roles, in full cards, stacked tiles or one compact box, with optional tags, bio and actions.
- `src/scenes/meadow-kit/`: What the scenes on a green hill share: a kite on its string and a berry bramble.
- `src/scenes/scene-kit/`: What every scene draws with: seeded scatters, smooth paths, palettes, gradient fills, a glow, the scene frame and the mascot button.
- `src/scenes/school-story/`: A stage between drawn curtains, five music stands in a row under two spotlights and notes rising over them. Its `kind` prop picks the picture: `concert` (the default), `hooks`, `garden`, `books`, `library`, `kites`.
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

## Article

In `src/blocks/article/`.

### A story's page: article

`src/blocks/article/` holds `Article`, a story or a news post from its section down to its last
word, and the pieces its words and its end are made of.

- The head is `kicker` (use `Kicker`, and wrap it in a router link to make it one), `meta` beside
  it, `title`, `dek`, then `byline` with `actions`, the IconButtons at its right. `align="start"`
  sets the head at the page's edge, as a news post has it.
- `cover` is any picture, drawn at the head's full width with rounded corners, and `caption` the
  line under it. Give the cover a box of the shape you want, such as a scene with `fit="cover"`.
- The words are the children, in bestax's `Content`: plain `<p>`, `<h2>` and lists. `size="medium"`
  is a long read, `dropCap` draws the first letter large, and `PullQuote` sets a line apart.
- `rail` is the column before the words on a desktop, hidden below it, for a `TableOfContents` of
  the story's headings. `aside` is the column after them, which drops under the words on a phone.
- `family="secondary"` sets the title, the standfirst and the words in Bulma's second family, with
  the family helper. bestax.css fixes that helper's font when it is built, so to use a font of your
  own, load it and give the helper one rule in your CSS:
  `.is-family-secondary { font-family: 'Your Font', serif !important; }`.
- `footer` goes under the words at their width: `ArticleTags` and `AuthorBox`.
- `article.css` holds the three rules no component sets: the long read's line height, the drop
  cap, and the pull quote's bar.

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

## Contact form

In `src/blocks/contact-form/`.

### Writing to someone: contact-form

`src/blocks/contact-form/` is a form with a name, an email and a message, and whatever else the page
asks for. It holds its own values and checks them.

- `onSend` receives the values and sends them. **The template's own one is a demo that sends nothing:
  put your server's request there.** Return `{ reference }` to give the sender one to quote. If it
  throws, the form says so and keeps what was typed.
- `topic` is drawn as `cards`, `segmented` or a `select`. `fields` are the page's own, given as data:
  `text`, `select` or `date`. `required` takes `true`, or the topics a field is needed for.
- `wording` says what's wrong with a field, by its name. `emailShape` is for an address that can't be
  one.
- `sent` is the thank-you: its `title` and `text` can be functions of the values. Its `action` is a
  link with `to`, or the form again without it.
- `heading`, `foot`, `isWide`, `rows` and `onCancel` fit it to its place. `framed={false}` drops the
  Box, for a form in a dialog or a card of the page's own.
- `initial` opens it part filled, such as with the topic a visitor came from. It's read once.
- `contact.ts` has the values, their check and no React.
- For an appointment or a table, use a booking block.

## Document list

In `src/blocks/doc-list/`.

### A list of documents: doc-list

`src/blocks/doc-list/` lists files to download and pages to open, one a row.

- `DocList` takes `documents`. `kind` picks the tile's icon and what the button does: a `link` opens,
  and the rest download.
- The button is named after its document, "Download Budget for the year", so give each its own name.
- `href` is a file in `public/` or an address. A browser downloads only from the site's own address,
  so a file on another site opens unless its server sends it as an attachment. For a file the page makes itself, give `onOpen`
  instead.
- `status` is a small tag, such as Draft or Approved.
- `surface` is `box`, `bordered` or `bare`, for a list inside a box of the page's own. Without a
  `heading`, give the list a `label`.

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

## Filter panel

In `src/blocks/filter-panel/`.

### Filters for a page of results: filter-panel

`src/blocks/filter-panel/` holds a page's filters: the facets it declares, the controls that set
them, and the hook that narrows a list by them. `filters.ts` is what the filters mean, with no
React beyond the hook, and `index.tsx` draws them.

- **A facet** is one thing to filter on, with an `id`, a `title` and a `kind`: `checks` and `cards`
  take any number of choices, `radios`, `select` and `segmented` take one (their `defaultValue` is
  the choice that filters nothing, such as "Any time"), `switch` is one condition, and `range` is
  a number, at least a value or, with `range: true`, between two. Its `accessor` reads from an
  item what the facet filters on. Type the list `Facet<YourItem>[]`.
- **`useFilters({ items, facets, search, sorts })`** keeps the values, a search and a sort, and
  returns the `results`, the `total`, the filters in force (`active`), and the `facets` with a
  count on each choice: how many items it would leave with every other filter as it stands. Hand
  those facets to the components. A page that keeps its values elsewhere, such as its address,
  calls `filterItems` and `countFacets` itself.
- **`FilterPanel`** takes `facets`, `values` and `onChange`, which receives every value at once.
  - `layout="column"` stands beside the results on a desktop. Below it the column is gone and the
    same facets open in a sheet: put a `FiltersButton` with `displayDesktop="none"` over the
    results and tie it to the panel's `open` and `onOpenChange`. Hide the column's own `Column`
    below a desktop too. `showLabel` is what the sheet's button says, such as "Show 38 jobs".
  - `layout="bar"` lies over the results. `inline` names the facets in the bar itself: one of
    segments shows its counts and turns into a select on a phone, and any other opens under a
    button that says what is set (`asButton` does that to a facet of segments too). The rest wait
    behind More filters. `search` adds a search box and `end` a sort at the far end.
- **`ActiveFilters`** is the row of tags for what is set, each with a button that takes it off,
  and Clear all. Taking one off moves focus to the button that takes its place, or to a hidden
  line that says no filters are set. It renders nothing visible while no filter is set.
- **`FacetGroup` and `FacetControl`** draw one facet, with and without its title, for a page that
  lays its filters out its own way.
- A value its facet can't take, such as a number past a range's bounds, counts as not set, so
  values read from an address need no checking first.
- `filter-panel.css` holds what no prop sets: the legend's row, the wider sheet, and the search
  box's width.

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

## Notice bar

In `src/blocks/notice-bar/`.

### A standing notice: notice-bar

`src/blocks/notice-bar/` holds `NoticeBar`, a thin band across the page for a notice that stands
on every page, such as "Demo site": an icon, a bold `lead`, the line as its children, and a
`link` after it (`to` for a route, which needs the template's router above the bar, `href` for
anything else).

- `short` is the line a phone shows in the full one's place. Give one whenever the full line
  would wrap to three rows at a phone's width.
- `tone` is the color whose soft shade the band takes, with its bold shade for the words, which
  follows the color scheme. `icon` is a Font Awesome name.
- The band is a note, not an alert: nothing announces it, and it is no landmark. A message that
  has to interrupt is a `Notification` or a toast instead.
- It stays by default. `onDismiss` adds a close button and calls back; the block keeps no state,
  so the template hides the bar and remembers the choice (in `sessionStorage`, say). The focus
  was on the button that goes with the bar, so the template also moves it to what comes after the
  bar, such as the navbar's brand or `main`.
- Render it where the template wants it, above the navbar or under it, outside any `Container`:
  it brings its own, the navbar's width.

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

## Post list

In `src/blocks/post-list/`.

### Lists of stories: post-list

`src/blocks/post-list/` holds `PostList`, a site's stories or news posts as cards in a grid or as
rows, each title a router link to the post's own page.

- A post is `{ to, title, category, dek, byline, meta, cover }`. `byline` reads as it's written,
  so "By the office" is the post's to say, and `meta` follows it in grey.
- `layout="cards"` is a grid, `columns` across from a tablet up, and `featured` runs the first
  post the grid's full width, cover beside its words. `layout="rows"` puts each cover at the
  left with a rule between rows, and on a phone a row with a cover drops the line.
- `cover` fills a 16 by 9 box: a scene with `fit="cover"`, or `TintCover`, a soft tint of one of
  Bulma's colors holding a quote or one large icon, for a post with no picture. Keep a quote to a short line, which shrinks to
  fit a narrow card. A row's cover is a thumbnail, so
  give it the icon alone.
- `categoryStyle="tag"` draws each category as a Tag in the color the post gives it, in place of
  small capitals. `family="secondary"` sets titles and lines in Bulma's second family.
- `headingLevel` is `h3` unless the list sits straight under the page's `h1`.
- `pagination` is bestax's `Pagination` under the list: `{ total, current, onPageChange }`, with
  `previousLabel` and `nextLabel` for "Newer" and "Older". The page slices its own posts.
- `PostCard` and `PostRow` are one post each, for a page that lays its own list out.

## Results bar

In `src/blocks/results-bar/`.

### Round a list of results: results-bar

`src/blocks/results-bar/` holds what goes round a list of results. The list itself is the page's.

- **`ResultsBar`** is the line over it. `count` and `noun` give "38 jobs", with the count in bold
  and `context` after it ("for designer near Sablewater"); with `total` the line reads "Showing 2
  of 8 projects" instead. `noun` is one word, or `['job', 'jobs']` for one and many. The count is
  a status, so a screen reader hears it change.
  - `sort` is a select (`value`, `options`, `onChange`), and `views` a switch between ways to
    show the results, such as a list and a map. The switch stays off a phone, where a page that
    needs one gives its own, such as a Map button over the list.
  - `filters` takes the button that opens the filters where they aren't on the page, such as the
    filter-panel block's `FiltersButton`. `actions` go at the end, such as Save search, and stay
    off a phone.
- **`ResultsEmpty`** stands where the results would when nothing matches: a `title`, a line on
  what to try, a clear button when it gets `onClear`, and children for more ways on. `boxed`
  draws it in a box. Clearing takes the button away with the rest of it, so `onClear` also moves
  focus, to the search box or the heading over the results.
- **`ResultsPager`** is the pages under the list, and draws nothing for a single page.
  `usePages(items, perPage)` cuts a list into pages and goes back to the first when the list
  changes length.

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
