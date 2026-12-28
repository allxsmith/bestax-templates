# Developer portfolio

A developer's site: projects to filter and search, each with a case study, a blog with a contents list, a uses page, and a contact form with topics.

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
- `/projects`: Projects
- `/projects/changelark`: A case study
- `/about`: About
- `/writing`: Writing
- `/writing/your-ci-cache-is-lying-to-you`: A post
- `/uses`: Uses
- `/contact`: Contact

## Where things are

- `src/`: its own code. `src/main.tsx` starts it and `src/App.tsx` draws it.
- `src/blocks/article/`: A story or a news post: its section, title and standfirst, the byline with its actions, a cover, the words, and columns beside them.
- `src/blocks/call-to-action/`: A rounded band on primary with a heading, a line and the actions beside it, or centered over a form.
- `src/blocks/code-highlight/`: Syntax colors for every CodeBlock in an app: Prism tokenizes the code, and CodeBlock colors each token from Bulma's own colors.
- `src/blocks/color-scheme/`: Light, dark or the system's scheme, kept between visits and tabs: a store, a navbar toggle and a footer switch for bestax's Theme.
- `src/blocks/contact-form/`: A form to write to someone: name, email, a topic, fields of your own and a message, with its problems summed up and a thank-you once it's sent.
- `src/blocks/feature-grid/`: Cards of features or services, each an icon on a soft tile, a heading, a line and an optional footer, three across.
- `src/blocks/filter-panel/`: A page's filters with counts, as a column that turns into a sheet on small screens or a bar with More filters, and the hook that narrows a list by them.
- `src/blocks/hero/`: Two heroes: words beside a scene, stacked on a phone, or a dark one with a scene behind its words and the navbar in its head.
- `src/blocks/marketing-kit/`: What the marketing blocks are built with: a page band, the head each section opens with, its eyebrow tag and the icon tile.
- `src/blocks/newsletter/`: An email and a button for a mailing list, stacked in a card or joined in one row, with a word of thanks in its place once it's sent.
- `src/blocks/page-viewer/`: A button on the right edge that opens every page of the template, its demo accounts and the messages it would have sent.
- `src/blocks/results-bar/`: The line over a list of results with its count, a sort, a view switch and actions, and the empty state and pager that go under it.
- `src/blocks/scroll-memory/`: Back and Forward return to where each page was left, and a link to a section goes to it each time it's followed.
- `src/blocks/section-box/`: The box a dashboard's panels sit in: an icon, a title, a short note and controls in a heading, over padded or flush content.
- `src/blocks/site-footer/`: A site's footer: the brand and a line, columns of links and contact details, the copyright and the color scheme switch.
- `src/blocks/site-navbar/`: A marketing site's navbar: the brand, the pages as router links with the current one marked, and actions, folding into a burger menu.
- `src/blocks/stats-band/`: A band of big figures, each under its icon, on primary or on its soft shade.
- `src/blocks/steps/`: How something works, in order: numbered cards in a row, each with a heading, a line and room for a small picture, stacked on a phone.
- `src/blocks/testimonials/`: Customers' quotes, three across: five stars, the quote, and who said it beside an Avatar of their initials.
- `src/blocks/work-grid/`: Projects as cover cards, two or three across: a poster or slot cover, a meta line, a title, tags, a description, figures and actions.
- `src/scenes/ops-sky/`: A sky with a constellation of linked lights in its upper corners, over a glowing grid that runs to the horizon, where two signal lines cross.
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

## Newsletter sign-up

In `src/blocks/newsletter/`.

### Newsletter sign-up: newsletter

`src/blocks/newsletter/` holds `NewsletterForm`, an email and a button for a mailing list.

- `onJoin(email)` is where the address goes to your list. The button waits on it, and a throw says
  the address wasn't added. Until you write one, the form thanks the visitor and sends nothing.
- `thanks(email)` gives the words that take the form's place. They take the keyboard's focus too.
- The heading and the box or band round the form are the page's own. In a card, leave
  `layout` alone. Where a line has room for both, `layout="row"` joins the button to the field.
- Two forms on one page need a `label` each, so a screen reader can tell their fields apart.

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

## Work grid

In `src/blocks/work-grid/`.

### Projects as cover cards: work-grid

`src/blocks/work-grid/` holds `WorkGrid` and the parts of a project's card. `WorkGrid` takes the
projects (`items`, with `itemKey`) and a function that renders one, and sets them two across, or
three with `columns={3}`, fewer on a tablet and one on a phone, counted by the grid's own width as
Bulma's fixed grid does.

- A card is `WorkCard`: its `cover`, then its words. `surface="bare"` sets them on the page, and
  `"card"` in a shadowed `Card` laid out as a column, so the footers along a row line up.
- `PaletteCover` is a poster on one palette color (`tone`): the client's `wordmark` with an
  `icon`, a `line`, and the icon again, large. `size="row"` gives the covers along a row of
  unequal columns one height, and `"hero"` is wide and short, for a case study's opening.
- `SlotCover` is a fixed-height band for a cover of the template's own, such as a preview.
- Under the cover, in any order and each optional: `WorkMeta` (the small line above the title),
  `WorkTitle` (with `to` a router link, and a `tag` or a round `arrow` at its right),
  `WorkTags`, `WorkDescription` (which takes the spare height), `WorkFigures` of `WorkFigure`s
  (an icon or a colored dot, then words) and `WorkFooter` for actions.
- `WorkCard`'s `to` makes a click anywhere on the card open that route. Pass the title the same
  `to`: the title is the link a keyboard and a screen reader meet, and the arrow is decoration.
  A link or a control anywhere in the card, such as in the title's `tag` or a `WorkFooter`, stays
  its own.
- Filtering is the page's. Keep the chosen kind in the page's state, hand `WorkGrid` the projects
  left, and put the controls, the "Showing n of m" line and the empty state above it.
- Fonts are the template's: `PaletteCover` and `WorkTitle` take a `className`.
