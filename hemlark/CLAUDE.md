# Hemlark

An invented clothing label's store, from the shop's filters to the order: colors and sizes with stock, a bag, saved pieces, reviews, a checkout and accounts.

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
- `/shop`: All clothing
- `/shop/sale`: Shop a section
- `/products/fieldwork-overshirt`: Product
- `/bag`: Your bag
- `/checkout`: Checkout
- `/order/HL-23960`: Order
- `/saved`: Saved
- `/account/orders`: Orders
- `/account/addresses`: Addresses
- `/order/HL-23960/return`: Return or exchange
- `/gift-cards`: Gift cards
- `/repairs`: Repairs
- `/repairs/book`: Book a repair
- `/repairs/M-3106`: Repair
- `/track`: Track an order
- `/help`: Help
- `/about`: About
- `/sign-in`: Sign in
- `/sign-up`: Sign up
- `/account/security`: Security

## Where things are

- `src/`: its own code. `src/main.tsx` starts it and `src/App.tsx` draws it.
- `src/blocks/auth-kit/`: Accounts on React Router 8: sign-up, passwords, passkeys, emailed links, SSO, two-factor, resets, recovery and error pages, on an MSW mock API.
- `src/blocks/cart/`: A store's cart: the drawer that opens on adding, lines with a quantity stepper and remove, the free-shipping bar, and the order summary with a promo code.
- `src/blocks/checkout/`: A demo store's checkout: contact, address, delivery and a test card, a summary that links to each problem, then the confirmation and a mock order API.
- `src/blocks/color-scheme/`: Light, dark or the system's scheme, kept between visits and tabs: a store, a navbar toggle and a footer switch for bestax's Theme.
- `src/blocks/faq/`: Questions in Collapses that keep one open at a time, beside a head and a box for whatever the list leaves out.
- `src/blocks/file-save/`: Hands the visitor a file the app made, such as an export, a calendar file or a set of recovery codes, through a link in the page.
- `src/blocks/filter-panel/`: A page's filters with counts, as a column that turns into a sheet on small screens or a bar with More filters, and the hook that narrows a list by them.
- `src/blocks/inquiry-form/`: The ends of a form that asks a business something: a summary of what to fix that links to each field, and a sent card with what happens next.
- `src/blocks/lost-focus/`: Gives the keyboard's focus a place to go when a change takes away the button that had it, and leaves it alone when the visitor has moved on.
- `src/blocks/marketing-kit/`: What the marketing blocks are built with: a page band, the head each section opens with, its eyebrow tag and the icon tile.
- `src/blocks/media-gallery/`: Pictures in a Carousel with thumbnails that pick one, a badge and a count over it, and a Lightbox that opens it full screen, drawn pictures included.
- `src/blocks/page-viewer/`: A button on the right edge that opens every page of the template, its demo accounts and the messages it would have sent.
- `src/blocks/pale-tones/`: A tag and a notice in a color's pale tint that turn to a dark tint on a dark page, where isLight alone stays pale.
- `src/blocks/product-card/`: A product in a grid: its picture with a badge, a save toggle and quick add, then its name, price or sale price, color chips and rating.
- `src/blocks/results-bar/`: The line over a list of results with its count, a sort, a view switch and actions, and the empty state and pager that go under it.
- `src/blocks/reviews/`: A product's reviews: the rating line, the average over its spread, a review with the team's reply, filters by stars with a sort, and the form to write one.
- `src/blocks/saved-items/`: A save button for a listing, the store that remembers what was saved, a count for the navbar, and a list of saved searches with alerts.
- `src/blocks/scroll-memory/`: Back and Forward return to where each page was left, and a link to a section goes to it each time it's followed.
- `src/blocks/site-footer/`: A site's footer: the brand and a line, columns of links and contact details, the copyright and the color scheme switch.
- `src/blocks/site-navbar/`: A marketing site's navbar: the brand, the pages as router links with the current one marked, and actions, folding into a burger menu.
- `src/blocks/steps/`: How something works, in order: numbered cards in a row, each with a heading, a line and room for a small picture, stacked on a phone.
- `src/blocks/store-kit/`: What the store blocks are built with: money formatting, a price with its sale, the product and variant types, and the cart's store, kept in the browser.
- `src/blocks/test-card-field/`: A card form for a demo: it takes only made-up test numbers that start 0000, refuses a real number at its first digit, and lists the numbers to use.
- `src/blocks/variant-picker/`: A product's options as radios: round color swatches, size buttons with sold-out and low-stock marks, a size guide and an error, and option cards.
- `src/scenes/garment/`: An overshirt with a pointed collar, a buttoned front and two flapped chest pockets, seen from the front. Its `kind` prop picks the picture: `overshirt` (the default), `coat`, `chore-jacket`, `knit`, `tee`, `shirt`, `dress`, `trousers`, `skirt`, `tote`, `sneakers`, `beanie`, `overshirt-detail`, `coat-detail`, `chore-jacket-detail`, `knit-detail`, `tee-detail`, `shirt-detail`, `dress-detail`, `trousers-detail`, `skirt-detail`, `tote-detail`, `sneakers-detail`, `beanie-detail`, `overshirt-cloth`, `coat-cloth`, `chore-jacket-cloth`, `knit-cloth`, `tee-cloth`, `shirt-cloth`, `dress-cloth`, `trousers-cloth`, `skirt-cloth`, `tote-cloth`, `sneakers-cloth`, `beanie-cloth`.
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

## Cart

In `src/blocks/cart/`.

### The cart: cart

`src/blocks/cart/` draws the cart the store kit keeps (`createCartStore`, in
`src/blocks/store-kit/`). Make one store in a module of the template's and hand it to these.

- **`CartItems`** is every line of the cart: `store`, and `picture`, a function that draws a
  line's picture from the line (`line.productId`, and `line.data`, what was picked). Each line has
  a stepper from one to the line's `max` and a Remove. `note` adds something under a line, such
  as a low-stock `Tag`, `href` links its name to the product, and `compact` is the drawer's size.
  It renders nothing while the cart is empty, so the page shows its own `EmptyState` then. Give
  that state's heading an id and pass it as `focusWhenEmpty`: removing a line moves the focus to
  the next Remove, and removing the last one moves it there. In a `CartDrawer` it's the title.
  **`CartItem`** is one line, for a page that keeps its lines elsewhere.
- **`FreeShippingBar`** takes the cart's `subtotal` and the amount shipping is free `over`, in
  cents, and says how far there is to go, or that it's reached.
- **`OrderSummary`** is a Box of rows over a total. `cartSummaryRows(totals)` makes the rows from
  the store kit's `cartTotals`, and a page can add or write its own (`{ label, value, tone }`).
  `promo` adds the code field: `onApply(code)` returns a line saying why a code doesn't work, or
  nothing when it does (then call `store.setPromo(code)`), `applied` shows the code in force and
  `onRemove` takes it off. `lines` shows what is being bought under
  the title, as a checkout does. Its children go under the total: the checkout button, the promises.
  Leave `promo` out for a summary that only reads, as on a checkout's last step.
- **`CartDrawer`** is the cart in a bestax `Sidebar` from the page's end. Open it when something
  is added. Its children are the body (a `FreeShippingBar`, `CartItems compact`, a
  `CartSuggestion`), and its foot shows `subtotal` over `viewCart` and `checkout`, each a link
  with `href` or a button with `onClick`.
- **`CartSuggestion`** is a pairing with an Add button, for the drawer.
- A checkout page reads the same store: `useCart(store)` for the lines, `cartTotals` with the
  same options as the cart page, and `OrderSummary` for the sums.
- `money` on each is passed to `formatMoney`, and `labels` holds the words, for another language.

## Checkout

In `src/blocks/checkout/`.

### The checkout: checkout

`src/blocks/checkout/` is a demo store's checkout, from the form to the confirmation. It takes the
test-card-field block's numbers and no others, so nothing here can charge anyone.

- **`useCheckout(options)`** holds what was typed, what it comes to, what is wrong and the sending.
  Give it the `cart` store, the `shippingOptions`, the same `promos` the cart page uses, a `tax` (an
  amount in cents, or a function of the sums and the address) and `placeOrder`. Hand what it returns
  to each part as `checkout`.
- **The parts** are `CheckoutDemoNotice`, `CheckoutProblems`, then in a `CheckoutForm`:
  `CheckoutContact`, `CheckoutAddress`, `CheckoutShipping`, `CheckoutPayment` and `CheckoutSubmit`.
  `CheckoutSummary` goes beside the form, and `CheckoutSummaryBar` is the same folded behind one
  line, for a phone. Keep both outside the form, since the promo code is a form of its own.
- **A section of the store's own**, such as a delivery day or a gift note, is a `CheckoutSection`
  between the others. Return its problems from `check`, each with the DOM id of its field, call
  `clearProblem(id)` when that field changes, and pass its value in `data`, which the order keeps.
- **`extras`** are what is paid for beside the goods, such as gift wrap: `{ id, label, amount }` in
  cents, worked out from the store's own section. Each is a row of the sums and the order keeps it.
  They are taxed only if your `tax` function uses the `extras` it is given.
- **Saved addresses** go in `CheckoutAddress`'s `before`, with the picked one's id as
  `saved`, which leaves the fields out. Set every key with `setAddress` on a pick.
  `addressProblems(address)` checks an address in a form of your own in the same words.
- **A problem** is `{ field, message, detail }`. `CheckoutProblems` lists them all, each a link that
  moves the focus to its field, and takes the focus itself on each try that finds one. `placeOrder`
  answers with the same shape, so a server's "sold out" shows the same way. A `detail` on
  `cardNumber` is shown in a box over the card.
- **`initial`** fills the form from an account and may arrive late: it never replaces what the buyer
  typed. **`credit`** is what something else covers, such as a gift card, held to the total, and
  with nothing left to pay no card is asked for. In a checkout of several steps,
  `check('contact', 'address')` checks those parts and returns whether they passed.
- **The draft** given to `placeOrder` has the card's last four digits and what the test card stands
  for, never its number. Keep it that way.
- **Once placed**, `onPlaced(order)` is called and the cart is emptied. Open the confirmation there,
  and look at `checkout.order` before showing an empty cart.
- **The confirmation** is `OrderThanks`, `OrderProgress`, `OrderFacts` with `orderFacts(order)`, and
  the cart block's `OrderSummary` with `OrderLines` as its `lines` and `orderSummaryRows(totals)` as
  its `rows` and `amountDue(totals)` as its `total`, so what a gift card covered comes
  off. An account's order page can use the same ones.
- **The mock**: `createMockOrders` gives a `placeOrder` that declines the card that declines, keeps
  the orders in the browser beside the `seed` ones, and sends `orderReceipt(order, { store, link })`
  with the `send` it's given. In a store with no accounts, `send` is a `createDemoInbox(key)`'s,
  whose `start()` goes in `src/main.tsx` before the page viewer. Give it an `onReset` that clears
  the orders and the cart, for the viewer's reset. With the auth kit, leave that out
  and send to the kit's own outbox from a mock handler. For a real store, replace `placeOrder` with a
  request.
- The addresses are American: a state from `US_REGIONS`, or from the `regions` you give
  `useCheckout`, and a ZIP code,
  which `useCheckout.ts` checks.
- **The block's own tests** stay in the bestax repository, in
  `templates/_blocks/checkout/test/browser.mjs`, and a project doesn't get them. A fix made to the
  block there needs a test in that file.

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

## Inquiry form parts

In `src/blocks/inquiry-form/`.

### The ends of a form: inquiry-form

`src/blocks/inquiry-form/` holds the two ends of a form that asks a business something, such as
an application, a tour request or a valuation. The fields between them are the page's.

- **`ErrorSummary`** goes over the fields and takes `problems`, each the `id` of a control and
  what is wrong with it. It renders nothing while there are none. Each time it is handed a new
  array it takes focus and is announced, and each line moves focus to its field, so give every
  control the `id` its problem names and show the same message under the control. Hand it a new
  array only when a send fails: one made as the visitor types takes focus out of the field.
- **`SentCard`** takes the form's place once it is sent: a `title`, a line under it, `next`, the
  steps that follow in order, each with an icon, and `actions` at the foot. The card takes
  focus as it appears, unless `takesFocus` is off, as for a page a visitor can open on its own.
  Its heading is the page's `h1` unless `titleAs` says `h2`. An action that brings the form back
  takes the card away with its focus, so move focus to the form's first field.
- Nothing here sends anything. A template's form is a demo until its `onSubmit` posts to a
  server of your own.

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

## Media gallery

In `src/blocks/media-gallery/`.

### Pictures: media-gallery

`src/blocks/media-gallery/` holds `MediaGallery`: the picture on show in a bestax `Carousel`,
thumbnails that pick it, and a `Lightbox` that opens it full screen.

- Each item gives `alt`, which names its thumbnail and reads in the viewer, and `picture`,
  whatever the page draws: a scene, or an `Image`. `thumb` draws the thumbnail another way, such
  as a closer crop.
- `thumbs="below"` puts the thumbnails in a row of `columns` under the picture at every width.
  `thumbs="side"` puts them in a column beside it from a tablet up, and on a phone the Carousel's
  dots and a swipe stand in for them.
- `badge` sits over the picture's top corner, `count` shows its place over the bottom one, and
  `zoom={false}` takes the full-screen button away.
- The viewer shows an image by its address. An item with a `src` shows that. One without is
  drawn to an SVG file in the browser's memory when the viewer opens (`pictureUrl`), so it shows
  the picture as it is then, such as in the color a visitor picked. That picture has to be one
  `<svg>` that carries its own colors, as a scene is: a CSS variable or `currentColor` reads
  nothing in a file.
- `value` and `onChange` hold the picture on show from outside, so picking an option elsewhere
  on the page can turn the gallery to its picture.
- A page with a layout of its own, such as a wall of pictures, takes the viewer alone:
  `useDrawnViewer(items)` gives `openAt(index)` and the props its `Lightbox` takes. Focus the
  pressed button before `openAt`, so closing the viewer lands back on it in Safari too.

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

## Product card

In `src/blocks/product-card/`.

### A product in a grid: product-card

`src/blocks/product-card/` holds `ProductCard`, one product of a shop's grid, and `salePercent`.

- `product` is a `Product` from the store kit: `name`, `href` (its page), `price` and, on sale,
  `was`, all amounts in cents, then `colors`, `rating` and `reviews`, each shown when given.
- `picture` is whatever the page draws for it: a scene, or an `Image`. The card rounds its
  corners and nothing else, so give every card of a grid a picture of the same shape.
- `badge` sits over the picture's top corner, such as a `Tag`. `salePercent(price, was)` gives
  the whole percent a sale takes off, for a badge that says so.
- `saved` and `onSavedChange` draw the heart, a toggle the page holds the state of. `onQuickAdd`
  draws "Quick add" across the picture's foot: it waits for a pointer or the keyboard's focus
  where the device hovers, and always shows where it doesn't. Leave either out and the card has
  none.
- `color` names the color the picture shows, whose chip is ringed. The chips are a key to what
  the product comes in, not controls: picking a color belongs to the product's page.
- The name is the card's one link, stretched over the whole card, with the heart and quick add
  above it. `headingAs` sets the name's heading level for the page's outline.
- `labels` holds every word the card writes, for another language. `money` is passed to
  `formatMoney`.
- Lay cards out with `Columns` (`isMultiline`), a `Column` each.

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

## Store kit

In `src/blocks/store-kit/`.

### What the store is built with: store-kit

`src/blocks/store-kit/` is shared by the store's blocks (the product card, the variant picker,
the cart) and by the pages: how money is written, what a product and a variant are, and the cart.

- **Amounts are whole numbers in the currency's smallest unit**, cents for dollars, so sums never
  round badly. `formatMoney(amount, { currency, locale, cents })` writes one: `$128` for 12800,
  and `$128.00` with `cents: 'always'`, as a summary's column wants.
- **`Price`** writes a price, and with `was` a sale: the new price in the danger color beside the
  old one struck through, each named for a screen reader ("Now", "Was").
- **`Product`** is what a card shows (`id`, `name`, `href`, `price`, `was`, `colors`, `rating`,
  `reviews`) and **`Variant`** one option of a picker (`value`, `label`, and where they apply
  `color`, `price`, `extra`, `stock`). A product's picture is never in the data: the page draws it.
- **`createCartStore(key)`** makes the cart, kept in the browser's `localStorage` under `key`.
  Make one in a module of the template's and import it wherever the cart is read or changed.
  `add(line)` adds a line or, when one with the same `id` is there, adds to its quantity up to
  the line's `max`, so give each variant of a product its own `id` (`shirt-clay-m`). `setQuantity`, `remove`, `setPromo` and
  `clear` do the rest. A line carries `name`, `price`, `details` (what was picked, for the eye),
  `max` and `data` (what was picked, for the page to draw its picture from).
- **`useCart(store)`** reads the cart in a component: `lines`, `promo`, `count` and `subtotal`.
  The server and the first paint see an empty cart, and the saved one follows.
- **`cartTotals(state, { shipping, freeShippingOver, promos })`** works out what an order comes
  to: `subtotal`, the `promo` in force with its `discount`, `shipping` (absent when no `shipping`
  is given) and `total`. `promos` maps
  a code to the percent it takes off. A cart page and a checkout page call it with the same
  options, so they agree.
- The cart works where storage is refused (a private window, an embedded preview): it lives in
  memory for the visit. What was saved is checked when read, and a line that isn't one is dropped.
- Nothing here charges anyone. A checkout built on it is a demo until it has a server.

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

## Variant picker

In `src/blocks/variant-picker/`.

### A product's options: variant-picker

`src/blocks/variant-picker/` holds three pickers, each a group of real radios, so the arrow keys,
a form and a screen reader meet what they expect. Each takes `options` (the store kit's
`Variant`: a `value` and a `label`), the picked `value`, and `onChange`.

- **`SwatchPicker`** is colors as round swatches, each option's `color` painting one. The picked
  one is ringed and checked, and the line over them says its name ("Color: Clay"). `note` follows
  the name, such as what the color adds to the price. `size="large"` is for a fabric, and
  `hideLabel` leaves the line to a screen reader, for a row of swatches beside a label of the
  page's own.
- **`SizePicker`** is sizes as buttons. An option with `stock: 0` is struck through and can't be
  picked, and one with `stock` at or under `lowStock` carries a dot, with a line under the sizes
  that says both in words. `onSizeGuide` draws the "Size guide" button: the page opens its own
  guide, in a `Modal`. `columns` sets how many buttons a row holds.
- **The size error.** The picker starts with nothing picked. When the buyer adds to the bag
  without a size, set `error` to a line that says what to do, and call `focusPicker(id)` with
  the `id` given to the picker. Clear `error` in `onChange`. The preview's `App.tsx` shows the
  whole of it.
- **`OptionCards`** is options on bestax `RadioCard`s in `columns`, for a choice that wants a
  line of words: `description` under the label, `media` (an `Icon` or a small drawing) beside it,
  and `price` or `extra` (written "+$80"), in cents. `compact` draws small cards with a color dot,
  for a choice such as a sofa's legs, and `showPicked` writes the pick in the line over them.
  Below a narrow phone's width the full cards take a row each.
- `variant-picker.css` draws the library's `Radio` as a swatch and as a button, which no prop
  does. Change the look there, and keep the picked state showing two ways (the ring and the
  check, the fill and the weight), never by color alone.

## Garment

In `src/scenes/garment/`.

### What just happened: garment

`src/scenes/garment/` holds `Garment`, the shop's product pictures: one drawing for each `kind`
of product, seen whole against a studio backdrop. Nothing wears them and none carries a mark.

- **A product's color is the palette.** The cloth is the palette's `body`, so
  `palette={garmentPalette('#b5654a')}` draws the product in that color, and
  `garmentPalette('#b5654a', true)` draws it on the backdrop a dark page wants. Keep each color
  with the product's data, and a color swatch only has to change which one the picture gets.
- **Seams, stitches, buttons and the outline follow the cloth**, so a product reads in any color
  on either backdrop. Leave them to the scene.
- **Each product has two closer pictures, as kinds of their own.** `coat-detail` looks at the
  part worth a second look, and `coat-cloth` at a patch of its fabric. Each is the product's own
  picture drawn larger, in the same shape, so it takes the same `palette` and `seed`.
- **Give every picture a `label`** with the product's name and color, since the default only
  says what kind of thing it is.
- The `seed` moves the creases in the cloth. Use one seed across a grid so the products match.
