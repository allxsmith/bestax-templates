# Law Firm

A law firm's site, with its practice areas and fees, its attorneys searched by name, area and office, articles, and a consultation request in three steps.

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
- `/practice-areas`: Practice areas
- `/practice-areas/estate-planning`: Practice area
- `/attorneys`: Attorneys
- `/attorneys/daniel-whitcombe`: Attorney
- `/insights`: Insights
- `/insights/before-you-meet-about-a-will`: Article
- `/contact`: Request a consultation
- `/contact/received`: Request received

## Where things are

- `src/`: its own code. `src/main.tsx` starts it and `src/App.tsx` draws it.
- `src/blocks/article/`: A story or a news post: its section, title and standfirst, the byline with its actions, a cover, the words, and columns beside them.
- `src/blocks/call-to-action/`: A rounded band on primary with a heading, a line and the actions beside it, or centered over a form.
- `src/blocks/chart-panel/`: A chart from bestax-charts in a section box, with a headline figure over it, and the sparkline a tile draws under its figure.
- `src/blocks/color-scheme/`: Light, dark or the system's scheme, kept between visits and tabs: a store, a navbar toggle and a footer switch for bestax's Theme.
- `src/blocks/faq/`: Questions in Collapses that keep one open at a time, beside a head and a box for whatever the list leaves out.
- `src/blocks/file-save/`: Hands the visitor a file the app made, such as an export, a calendar file or a set of recovery codes, through a link in the page.
- `src/blocks/filter-panel/`: A page's filters with counts, as a column that turns into a sheet on small screens or a bar with More filters, and the hook that narrows a list by them.
- `src/blocks/marketing-kit/`: What the marketing blocks are built with: a page band, the head each section opens with, its eyebrow tag and the icon tile.
- `src/blocks/notice-bar/`: A thin band across the page with an icon, a bold lead-in, a line with a shorter one for a phone, a link, and a close button if asked.
- `src/blocks/page-viewer/`: A button on the right edge that opens every page of the template, its demo accounts and the messages it would have sent.
- `src/blocks/results-bar/`: The line over a list of results with its count, a sort, a view switch and actions, and the empty state and pager that go under it.
- `src/blocks/scroll-memory/`: Back and Forward return to where each page was left, and a link to a section goes to it each time it's followed.
- `src/blocks/section-box/`: The box a dashboard's panels sit in: an icon, a title, a short note and controls in a heading, over padded or flush content.
- `src/blocks/site-footer/`: A site's footer: the brand and a line, columns of links and contact details, the copyright and the color scheme switch.
- `src/blocks/site-navbar/`: A marketing site's navbar: the brand, the pages as router links with the current one marked, and actions, folding into a burger menu.
- `src/blocks/step-form/`: A form in steps: one step's fields at a time, a summary of what's wrong, an optional review of every answer, and a draft kept in the browser.
- `src/blocks/team-grid/`: A group of people as initials Avatars with names and roles, in full cards, stacked tiles or one compact box, with optional tags, bio and actions.
- `src/scenes/reading-room/`: A reading room at a tall arched window, with a lamp and an open book on a desk, shelves of bound volumes, and a city under stars beyond the glass.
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
