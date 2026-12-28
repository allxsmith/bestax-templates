# AI Assistant

A launch site for an AI assistant, with a live chat demo that streams answers with their sources and asks before it acts, plus how it works and pricing.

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
- `/pricing`: Pricing

## Where things are

- `src/`: its own code. `src/main.tsx` starts it and `src/App.tsx` draws it.
- `src/blocks/call-to-action/`: A rounded band on primary with a heading, a line and the actions beside it, or centered over a form.
- `src/blocks/chat-demo/`: A chat on bestax-ai that answers from a script: replies stream with their sources, and an action waits for a yes, with no server or key.
- `src/blocks/color-scheme/`: Light, dark or the system's scheme, kept between visits and tabs: a store, a navbar toggle and a footer switch for bestax's Theme.
- `src/blocks/faq/`: Questions in Collapses that keep one open at a time, beside a head and a box for whatever the list leaves out.
- `src/blocks/feature-grid/`: Cards of features or services, each an icon on a soft tile, a heading, a line and an optional footer, three across.
- `src/blocks/hero/`: Two heroes: words beside a scene, stacked on a phone, or a dark one with a scene behind its words and the navbar in its head.
- `src/blocks/logo-row/`: Customers' names as wordmarks beside icons, under a line saying who they are, six across on a wide screen.
- `src/blocks/marketing-kit/`: What the marketing blocks are built with: a page band, the head each section opens with, its eyebrow tag and the icon tile.
- `src/blocks/page-viewer/`: A button on the right edge that opens every page of the template, its demo accounts and the messages it would have sent.
- `src/blocks/pricing/`: Plans side by side with the popular one on primary, priced by the month with a monthly or yearly switch or by any other unit, and a table comparing every plan.
- `src/blocks/scroll-memory/`: Back and Forward return to where each page was left, and a link to a section goes to it each time it's followed.
- `src/blocks/site-footer/`: A site's footer: the brand and a line, columns of links and contact details, the copyright and the color scheme switch.
- `src/blocks/site-navbar/`: A marketing site's navbar: the brand, the pages as router links with the current one marked, and actions, folding into a burger menu.
- `src/blocks/stats-band/`: A band of big figures, each under its icon, on primary or on its soft shade.
- `src/blocks/steps/`: How something works, in order: numbered cards in a row, each with a heading, a line and room for a small picture, stacked on a phone.
- `src/blocks/testimonials/`: Customers' quotes, three across: five stars, the quote, and who said it beside an Avatar of their initials.
- `src/scenes/lighthouse/`: A lighthouse on a headland above the sea, its beam reaching across pages and chat bubbles that float under the stars.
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

## Chat demo

In `src/blocks/chat-demo/`.

### Chat demo

`ChatDemo` is a chat window on `@allxsmith/bestax-ai` that answers from a script, so it runs in the
browser with no server, no account and no key. It holds the conversation with bestax-ai's `useChat`
on `scriptedAdapter`, and draws it with the kit's `ChatThread`, `ChatEntry`, `Markdown`, `FileCard`
and `Composer`.

#### The script

A `DemoScript` (in `script.ts`) says everything the assistant says: its name and icon, the docs it
answers from, the greeting, the starter prompts with their replies, the empty chat's words, a reply
for anything else and one for a message with files. A reply is markdown, the docs it drew on, and
optionally an action that waits for the user's yes, such as sending an email.

- The first starter prompt is asked and answered as the chat opens, so the window shows a reply at
  once. Pass `answered={false}` to open with the greeting alone.
- A reply's sources travel as the AI SDK stream's `source-document` chunks, and its action as a
  tool call (`tool-input-available`), which `useChat` holds for a decision because the tool needs
  approval. Approved, its `execute` runs, which in the demo does nothing, and the script's `done`
  words stream into the same reply; refused, its `refused` words do.
- With reduced motion asked for, a reply arrives whole.

#### An app of several conversations

A chat app opens each conversation on its own history and answers from its own script. The
script's types and helpers carry that:

- A reply can be `parts` in order, markdown and data, in place of `text`: the steps it took
  before its answer, say, and a file it changed after it. A data part arrives as bestax-ai's data
  part under its `name`, and its `frames` are earlier states it streams through on the way, each
  held a moment, so a list of steps can tick off. A reply's `metadata`, such as the model that
  wrote it, rides on the stream's start.
- `conversationMessages(id, turns)` turns a stored conversation into the messages useChat opens
  with: the user's turns with their files, the replies with their parts, a reply that failed
  partway (`error`), and, as the last turn, one whose action still waits for a decision. Offer
  that action in the script the conversation runs, so the decision finds its words.
- `replyEnded(messages)` words how the last reply ended, for ChatThread's
  `labels.replyFinished`: without it, a reply the user stopped is announced as finished.
- `ChatDemo` opens on such a history with `history`, and draws data parts with `renderData`. An
  app with a layout of its own uses the helpers with `useChat` directly.

#### Making it real

Swap `scriptedAdapter` for one of bestax-ai's adapters (`anthropicAdapter`, `openAIAdapter`,
`aiSdkAdapter`, `textAdapter` or `sseAdapter`) pointed at your own server route, which holds the
API key; the browser never sees one. Replace each tool's `execute` with the real action, and check
the call again on your server before acting on it. The bestax-ai docs (`useChat`, "Server
Routes") have a route for each provider.

#### Pieces bestax-ai doesn't have yet

`parts.tsx` builds four pieces from bestax-bulma components until the kit ships its own (its plan
lists `Suggestions`, `MessageActions`, `Sources` and `Approval`): the starter prompts as chips or
cards, a reply's sources as Tags, the copy, rate and rewrite buttons under a reply, and the card an
action waits on. When the kit has them, use the kit's.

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
