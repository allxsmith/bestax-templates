# Newspaper

A town newspaper's site for news that changes through the day: a front page you can slide back, a story that marks what's new, a live page and charts.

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
- `/stories/swing-bridge-reopens`: A story
- `/live/bridge-day`: A live story
- `/charts/two-years-without-a-bridge`: A story in charts
- `/sections/harbor`: A section
- `/opinion`: Opinion
- `/opinion/letters`: Write to us
- `/writers/nerys-ablewhite`: A writer
- `/search`: Search
- `/subscribe`: Subscribe
- `/subscribe/join`: Join
- `/saved`: Saved and alerts
- `/corrections`: Corrections

## Where things are

- `src/`: its own code. `src/main.tsx` starts it and `src/App.tsx` draws it.
- `src/blocks/color-scheme/`: Light, dark or the system's scheme, kept between visits and tabs: a store, a navbar toggle and a footer switch for bestax's Theme.
- `src/blocks/lost-focus/`: Gives the keyboard's focus a place to go when a change takes away the button that had it, and leaves it alone when the visitor has moved on.
- `src/blocks/newsletter/`: An email and a button for a mailing list, stacked in a card or joined in one row, with a word of thanks in its place once it's sent.
- `src/blocks/page-viewer/`: A button on the right edge that opens every page of the template, its demo accounts and the messages it would have sent.
- `src/blocks/saved-items/`: A save button for a listing, the store that remembers what was saved, a count for the navbar, and a list of saved searches with alerts.
- `src/blocks/scroll-memory/`: Back and Forward return to where each page was left, and a link to a section goes to it each time it's followed.
- `src/scenes/bridge-gears/`: A teaspoon caught between two great cog wheels under a bridge, beneath a hanging lamp.
- `src/scenes/building-site/`: A building site: a tower crane lifting a beam beside a half-built tower in scaffolding, a far skyline, clouds, and stacked beams and a work light on the ground.
- `src/scenes/cafe-counter/`: A cafe counter with an espresso machine and a case of pastries under pendant lamps, a menu board and shelves, and a big smiling cup steaming.
- `src/scenes/council-chamber/`: Nine members of a town council at a long curved bench below tall windows and the town's bell, seven of them with a hand up, and a full public gallery watching.
- `src/scenes/creek-grove/`: A creek bending between banks planted with young trees in guards, under a footbridge and past stepping stones and reeds, with a spade, a watering can and birds.
- `src/scenes/fair-tent/`: A striped fair tent strung with bunting over a table of a pie, cupcakes, lemonade and books, with balloons and kites.
- `src/scenes/ferry-crossing/`: A small ferry crossing a harbor between two piers, a lantern at its bow and glowing parcels stacked on deck, their light trailing on the water.
- `src/scenes/front-desk/`: A hotel's front desk with a service bell and a guest book, room keys in pigeonholes and clocks behind it, pendant lamps above and a tall plant beside it.
- `src/scenes/home-street/`: Homes along a street that curves away between low hills, the nearest one with its door aglow and a key sign hanging by it, among trees and street lamps.
- `src/scenes/meadow-kit/`: What the scenes on a green hill share: a kite on its string and a berry bramble.
- `src/scenes/people-kit/`: What the scenes with people share: eight drawn people with plain faces, each known by their hair, hat and clothes, who breathe, lean in, nod and raise a hand.
- `src/scenes/reading-room/`: A reading room at a tall arched window, with a lamp and an open book on a desk, shelves of bound volumes, and a city under stars beyond the glass.
- `src/scenes/scene-kit/`: What every scene draws with: seeded scatters, smooth paths, palettes, gradient fills, a glow, the scene frame and the mascot button.
- `src/scenes/school-story/`: A stage between drawn curtains, five music stands in a row under two spotlights and notes rising over them. Its `kind` prop picks the picture: `concert` (the default), `hooks`, `garden`, `books`, `library`, `kites`.
- `src/scenes/swing-bridge/`: A steel swing bridge lying across a harbor from quay to quay, a bus crossing it and a crowd waving from the near quay. Its `kind` prop picks the picture: `across` (the default), `stuck`, `open`.
- `src/scenes/team-face/`: A person with short hair and goggles pushed up on their forehead. Its `kind` prop picks the picture: `goggles` (the default), `curls`, `headphones`, `beanie`, `bob`, `headscarf`, `buns`, `cap`.
- `src/scenes/town-map/`: A map of a town: streets in blocks either side of a river that winds to the shore, piers and boats, a park and main roads crossing on bridges.
- `src/scenes/training-floor/`: A gym floor in an old rail shed: a kettlebell on a wooden box under a hanging lamp, a barbell on its rack, dumbbells and a coiled rope, below arched windows.
- `src/scenes/weathervane/`: A weathervane on the crest of a hill, its arrow swung into the wind, with a few small houses on the ridge behind it and wind lines and sparks blowing past.
- `src/scenes/wild-places/`: A snowy ridge under northern lights, with a small cabin below it among pines, its windows lit. Its `kind` prop picks the picture: `aurora-ridge` (the default), `mountain-lake`, `sea-stacks`, `dunes`, `pine-forest`.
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
