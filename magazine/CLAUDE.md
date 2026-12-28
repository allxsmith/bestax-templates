# Magazine

An online magazine of essays and fiction, with a front page, sections, long reads with charts, writers' pages, a search and a subscribe page.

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

- `/`: Front page
- `/sections/essays`: A section
- `/stories/the-last-lighthouse-keepers`: A story
- `/writers/maren-oakes`: A writer
- `/search`: Search
- `/subscribe`: Subscribe
- `/subscribe/welcome`: Subscribed

## Where things are

- `src/`: its own code. `src/main.tsx` starts it and `src/App.tsx` draws it.
- `src/blocks/article/`: A story or a news post: its section, title and standfirst, the byline with its actions, a cover, the words, and columns beside them.
- `src/blocks/call-to-action/`: A rounded band on primary with a heading, a line and the actions beside it, or centered over a form.
- `src/blocks/chart-panel/`: A chart from bestax-charts in a section box, with a headline figure over it, and the sparkline a tile draws under its figure.
- `src/blocks/color-scheme/`: Light, dark or the system's scheme, kept between visits and tabs: a store, a navbar toggle and a footer switch for bestax's Theme.
- `src/blocks/faq/`: Questions in Collapses that keep one open at a time, beside a head and a box for whatever the list leaves out.
- `src/blocks/marketing-kit/`: What the marketing blocks are built with: a page band, the head each section opens with, its eyebrow tag and the icon tile.
- `src/blocks/page-viewer/`: A button on the right edge that opens every page of the template, its demo accounts and the messages it would have sent.
- `src/blocks/post-list/`: Stories or news posts as cards or rows: a cover, the section, the title as a router link, a line, the byline, and pagination.
- `src/blocks/pricing/`: Plans side by side with the popular one on primary, priced by the month with a monthly or yearly switch or by any other unit, and a table comparing every plan.
- `src/blocks/scroll-memory/`: Back and Forward return to where each page was left, and a link to a section goes to it each time it's followed.
- `src/blocks/section-box/`: The box a dashboard's panels sit in: an icon, a title, a short note and controls in a heading, over padded or flush content.
- `src/blocks/site-footer/`: A site's footer: the brand and a line, columns of links and contact details, the copyright and the color scheme switch.
- `src/scenes/cafe-counter/`: A cafe counter with an espresso machine and a case of pastries under pendant lamps, a menu board and shelves, and a big smiling cup steaming.
- `src/scenes/city-skyline/`: A city skyline by the water: towers with lit windows and a light on each mast, a moon and stars above, and the city reflected in the water.
- `src/scenes/hearth-dining/`: A dining room around an open hearth, with a table for two by a tall window, a copper pan over the flames, pendant lamps and a wall of wine.
- `src/scenes/lighthouse/`: A lighthouse on a headland above the sea, its beam reaching across pages and chat bubbles that float under the stars.
- `src/scenes/ops-sky/`: A sky with a constellation of linked lights in its upper corners, over a glowing grid that runs to the horizon, where two signal lines cross.
- `src/scenes/scene-kit/`: What every scene draws with: seeded scatters, smooth paths, palettes, gradient fills, a glow, the scene frame and the mascot button.
- `src/scenes/stargazer/`: A sleek telescope on an engineered tripod on a hilltop, its glowing lens aimed at a rising constellation of linked stars, by a ringed planet and a comet.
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
