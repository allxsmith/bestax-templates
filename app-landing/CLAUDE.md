# App landing

A mobile app's site: its screens on phones, a tour of what it does, plans with a yearly switch, release notes, a help center and a download page.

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
- `/features`: Features
- `/pricing`: Pricing
- `/whats-new`: What's new
- `/help`: Help
- `/download`: Download
- `/privacy`: Privacy

## Where things are

- `src/`: its own code. `src/main.tsx` starts it and `src/App.tsx` draws it.
- `src/blocks/app-download/`: The ways to get a mobile app: a button for each store with its name in words, a QR code for a phone's camera, and a form that emails the link.
- `src/blocks/changelog/`: What changed in a product, release by release and newest first, each with its version, its date and its changes marked new, improved or fixed.
- `src/blocks/chart-panel/`: A chart from bestax-charts in a section box, with a headline figure over it, and the sparkline a tile draws under its figure.
- `src/blocks/color-scheme/`: Light, dark or the system's scheme, kept between visits and tabs: a store, a navbar toggle and a footer switch for bestax's Theme.
- `src/blocks/contact-form/`: A form to write to someone: name, email, a topic, fields of your own and a message, with its problems summed up and a thank-you once it's sent.
- `src/blocks/device-frame/`: A phone drawn around any screen you build from components, with its status bar, shown as one picture with a name.
- `src/blocks/faq/`: Questions in Collapses that keep one open at a time, beside a head and a box for whatever the list leaves out.
- `src/blocks/marketing-kit/`: What the marketing blocks are built with: a page band, the head each section opens with, its eyebrow tag and the icon tile.
- `src/blocks/page-viewer/`: A button on the right edge that opens every page of the template, its demo accounts and the messages it would have sent.
- `src/blocks/pale-tones/`: A tag and a notice in a color's pale tint that turn to a dark tint on a dark page, where isLight alone stays pale.
- `src/blocks/pricing/`: Plans side by side with the popular one on primary, priced by the month with a monthly or yearly switch or by any other unit, and a table comparing every plan.
- `src/blocks/reviews/`: A product's reviews: the rating line, the average over its spread, a review with the team's reply, filters by stars with a sort, and the form to write one.
- `src/blocks/scroll-memory/`: Back and Forward return to where each page was left, and a link to a section goes to it each time it's followed.
- `src/blocks/section-box/`: The box a dashboard's panels sit in: an icon, a title, a short note and controls in a heading, over padded or flush content.
- `src/blocks/site-footer/`: A site's footer: the brand and a line, columns of links and contact details, the copyright and the color scheme switch.
- `src/blocks/site-navbar/`: A marketing site's navbar: the brand, the pages as router links with the current one marked, and actions, folding into a burger menu.
- `src/blocks/steps/`: How something works, in order: numbered cards in a row, each with a heading, a line and room for a small picture, stacked on a phone.
- `src/scenes/rain-garden/`: A small rain cloud over a sprout in a pot on a windowsill, its drops falling into the pot, beside a watering can and a succulent, with seeds of light drifting.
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

## App download

In `src/blocks/app-download/`.

### Getting the app: app-download

`src/blocks/app-download/` holds the ways to get a mobile app.

- `StoreButtons` takes `stores`, each with a `name`, the `phone` it's for and the `href` of the
  app's page in it. A store with no `href` is a plain button that calls `onPick`.
- The stores are named in words. Apple and Google own their badges and set the terms for using
  one, so read those before you put one here.
- `QrCard` draws `value`, a whole address, as a QR code. It's for a visitor on a computer, so hide
  it on a phone with `visibilityMobile="hidden"` on what holds it.
- `SendLink` takes an address and hands it to `onSend`. A throw keeps the form and says the email
  didn't go.

## Changelog

In `src/blocks/changelog/`.

### What changed: changelog

`src/blocks/changelog/` holds `Changelog`, a product's releases down a page.

- `releases` are drawn in the order given, so put the newest first. Each has a `version`, a `date`
  as `2026-03-03`, a `title`, an optional `text`, and its `changes`, each `new`, `improved` or
  `fixed`. `children` go over the changes, such as a note or a code sample.
- Each release has an id, which `releaseId(version)` gives, so a link such as
  `/whats-new#release-3-2` opens at it.
- `isCode` sets the versions in the code font. `headingLevel` is each title's level.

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

## Device frame

In `src/blocks/device-frame/`.

### An app on a phone: device-frame

`src/blocks/device-frame/` holds `PhoneFrame`, which draws a phone around a screen.

- Build the screen from bestax components at their usual sizes. It's laid out `SCREEN_WIDTH`
  pixels wide and scaled to the frame's `width`, so it looks the same at every size.
- The phone is one picture to a screen reader, named by `label`. Nothing in it takes focus or a
  click, so use it to show an app and never to hold a control a visitor needs.
- To crop a phone at the foot of a panel, give the panel a height and `overflow="hidden"`.
- The case stays dark in both color schemes, and the screen follows the page's.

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

## Reviews

In `src/blocks/reviews/`.

### A product's reviews: reviews

`src/blocks/reviews/` holds what a product page and a page of reviews show. `reviews.ts` is what
a review is and the sums over a list of them, with no React, and `index.tsx` draws them.

- **`Review`** is one review: `id`, `name`, `stars`, `title`, `text`, `date` (ISO, such as
  `2026-11-28`), and where they apply `details` (what was bought), `verified`, `helpful` and the
  team's `reply`.
- **`reviewSpread(reviews)`** counts the reviews at each number of stars, five first, and
  **`spreadAverage(spread)`** is the average it comes to. A shop with more reviews than the page
  holds passes its own counts instead. **`filterReviews(reviews, { stars, query, sort })`**
  narrows and orders a list.
- **`RatingLine`** goes under a product's name: stars, the average and the count, which links to
  the reviews with `href`. **`Stars`** is the stars alone, to read and not to set.
- **`ReviewSummary`** is the average over the spread as bars. With `stars` and `onStarsChange`
  each row is a button that filters the list by its stars. Its children go under the bars, such
  as the "Write a review" button.
- **`ReviewToolbar`** is the row over the list: a search (with `onQueryChange`), the sort, the
  count, and a tag for each star filter that takes it off.
- **`ReviewItem`** is one review. `brand` heads the team's reply. The helpful vote is kept in the
  component, and `onHelpful` and `onReport` tell the page, which is where a real shop would send
  them on. `headingAs` sets the title's heading level.
- **`WriteReview`** is the form in a `Modal`, opened with `open` and closed through `onClose`.
  `questions` adds selects, such as the size bought. Sent with something missing, it says what in
  one line, marks each field and moves to the first, and each problem clears as it is fixed.
  `onSubmit` receives the review once nothing is missing, and the dialog then thanks the buyer
  (`sentTitle`, `sentText`). **`ReviewForm`** is the same form for a page of its own.
- Nothing is sent anywhere: `onSubmit` is where the template, or a real shop, takes the review.
- `labels` on each holds the words it writes, for another language.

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
