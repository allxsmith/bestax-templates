# Settlewood

A one-product furniture store: a sofa drawn in the size, fabric and legs you pick, with reviews, free swatches, a cart, and a checkout with a delivery day.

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

- `/`: The sofa
- `/reviews`: Reviews
- `/swatches`: Free swatches
- `/delivery`: Delivery and returns
- `/cart`: Cart
- `/checkout`: Checkout
- `/order/SW-2086`: Order confirmed

## Where things are

- `src/`: its own code. `src/main.tsx` starts it and `src/App.tsx` draws it.
- `src/blocks/booking-form/`: An appointment booking form, and the parts it is built from for a form of another shape: numbered sections, a day and its open times, and a summary.
- `src/blocks/cart/`: A store's cart: the drawer that opens on adding, lines with a quantity stepper and remove, the free-shipping bar, and the order summary with a promo code.
- `src/blocks/checkout/`: A demo store's checkout: contact, address, delivery and a test card, a summary that links to each problem, then the confirmation and a mock order API.
- `src/blocks/color-scheme/`: Light, dark or the system's scheme, kept between visits and tabs: a store, a navbar toggle and a footer switch for bestax's Theme.
- `src/blocks/faq/`: Questions in Collapses that keep one open at a time, beside a head and a box for whatever the list leaves out.
- `src/blocks/file-save/`: Hands the visitor a file the app made, such as an export, a calendar file or a set of recovery codes, through a link in the page.
- `src/blocks/marketing-kit/`: What the marketing blocks are built with: a page band, the head each section opens with, its eyebrow tag and the icon tile.
- `src/blocks/media-gallery/`: Pictures in a Carousel with thumbnails that pick one, a badge and a count over it, and a Lightbox that opens it full screen, drawn pictures included.
- `src/blocks/page-viewer/`: A button on the right edge that opens every page of the template, its demo accounts and the messages it would have sent.
- `src/blocks/pale-tones/`: A tag and a notice in a color's pale tint that turn to a dark tint on a dark page, where isLight alone stays pale.
- `src/blocks/reviews/`: A product's reviews: the rating line, the average over its spread, a review with the team's reply, filters by stars with a sort, and the form to write one.
- `src/blocks/scroll-memory/`: Back and Forward return to where each page was left, and a link to a section goes to it each time it's followed.
- `src/blocks/site-footer/`: A site's footer: the brand and a line, columns of links and contact details, the copyright and the color scheme switch.
- `src/blocks/site-navbar/`: A marketing site's navbar: the brand, the pages as router links with the current one marked, and actions, folding into a burger menu.
- `src/blocks/store-kit/`: What the store blocks are built with: money formatting, a price with its sale, the product and variant types, and the cart's store, kept in the browser.
- `src/blocks/test-card-field/`: A card form for a demo: it takes only made-up test numbers that start 0000, refuses a real number at its first digit, and lists the numbers to use.
- `src/blocks/variant-picker/`: A product's options as radios: round color swatches, size buttons with sold-out and low-stock marks, a size guide and an error, and option cards.
- `src/scenes/furnishings/`: An upholstered ottoman on tapered wooden legs. Its `kind` prop picks the picture: `ottoman` (the default), `cushion`, `throw`, `side-table`, `lamp`.
- `src/scenes/scene-kit/`: What every scene draws with: seeded scatters, smooth paths, palettes, gradient fills, a glow, the scene frame and the mascot button.
- `src/scenes/sofa/`: A three-seat sofa on tapered wooden legs, seen from the front. Its `kind` prop picks the picture: `sofa-front` (the default), `sofa-room`, `sofa-dimensions`, `loveseat-front`, `loveseat-room`, `loveseat-dimensions`, `corner-front`, `corner-room`, `corner-dimensions`, `armchair-front`, `armchair-room`, `armchair-dimensions`, `side`, `detail`, `fabric`.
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

## Booking form

In `src/blocks/booking-form/`.

### Booking: booking-form

`src/blocks/booking-form/` holds `BookingForm`, an appointment form: a reason and who with, a day on
a Calendar and an open time, and the visitor's details, in three numbered sections beside a summary
that fills in. The template hands it the open times and gets the booking back in `onSubmit`;
sending it to a server, or a mock, is the template's.

- For a booking of another shape, such as a table or a class, build a form of its own from the
  parts the block exports rather than adding options to `BookingForm`: `BookingSection` for each
  numbered section, `useDayAndTime` with `DayAndTime` for the day and its open times, `TimeSlots`
  for the times alone, `BookingSummary` for the summary and its button, and `problemProps` for a
  field's problem. `isEmail` and `isPhone` check the usual details.
- Pass a day and time picked on another page to `useDayAndTime` as its `initial`. A day that
  can't be booked, because it has passed, is past the last day or is closed, starts unpicked, and
  a time counts only while it's a free slot on the picked day.
- Call the state's `recheck()` before a form of your own sends, as `BookingForm` and the
  reservation-form block do: a page left open keeps a time that has gone by, or a day midnight
  has passed, and `recheck()` drops it, says so in `DayAndTime`, and returns `false`. Leave out a
  time on today that has started in `openTimes`, as a real schedule does, so it isn't offered
  again.
- `calendarFile` and `downloadCalendarFile` give the visitor an `.ics` of the booking for their
  calendar. They take any booking with an `id`, a `day`, a `time` and its length as
  `reason.minutes`, so a form of another shape can offer one too.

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
