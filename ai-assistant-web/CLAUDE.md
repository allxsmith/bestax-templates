# AI Assistant on the Web

An AI assistant's whole site: the public pages and plans, sign-in and checkout, and the chat app, where every reply shows its thinking.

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
- `/apps`: Apps
- `/developers`: API
- `/help`: Help
- `/changelog`: Changelog
- `/security`: Security
- `/legal`: Legal
- `/s/sourdough`: A shared chat
- `/sign-in`: Sign in
- `/sign-up`: Sign up
- `/plan`: Choose a plan
- `/checkout`: Checkout
- `/checkout/done`: Checkout, done
- `/app`: New chat
- `/app/chats`: All chats
- `/app/chats/sourdough`: A chat, with its thinking
- `/app/chats/spending`: A chat with files and a chart
- `/app/chats/landlord`: A reply that stopped
- `/app/chats/slides`: The message cap
- `/app/chats/quiz`: The rate limit
- `/app/chats/trip`: A chat: packing for two nights
- `/app/chats/tomatoes`: A chat: tomatoes for a shady bed
- `/app/chats/cover`: A chat in a project: a cover letter
- `/app/chats/verbs`: A chat in a project: past tense drills
- `/app/projects/garden`: A project
- `/app/projects/report`: A project: Q4 report
- `/app/projects/spanish`: A project: Spanish practice
- `/app/settings`: Settings
- `/app/settings/memory`: Settings: memory
- `/app/settings/usage`: Settings: usage
- `/app/settings/billing`: Settings: billing
- `/app/settings/team`: Settings: team
- `/app/loading`: Loading your chats

## Where things are

- `src/`: its own code. `src/main.tsx` starts it and `src/App.tsx` draws it.
- `src/blocks/app-shell/`: An admin's frame on AppFrame: a header with search, the bell and the account, and a nav column that folds to a rail.
- `src/blocks/auth-kit/`: Accounts on React Router 8: sign-up, passwords, passkeys, emailed links, SSO, two-factor, resets, recovery and error pages, on an MSW mock API.
- `src/blocks/call-to-action/`: A rounded band on primary with a heading, a line and the actions beside it, or centered over a form.
- `src/blocks/chart-panel/`: A chart from bestax-charts in a section box, with a headline figure over it, and the sparkline a tile draws under its figure.
- `src/blocks/chat-demo/`: A chat on bestax-ai that answers from a script: replies stream with their sources, and an action waits for a yes, with no server or key.
- `src/blocks/chat-panel/`: A chat app's side panel for what a reply made: each version's changes to the code, a live preview of a drafted component, and the files it touched.
- `src/blocks/chat-sidebar/`: A chat app's conversations for an AppFrame's column: the workspace, New chat, search, projects, and chats by day with what each waits on.
- `src/blocks/code-highlight/`: Syntax colors for every CodeBlock in an app: Prism tokenizes the code, and CodeBlock colors each token from Bulma's own colors.
- `src/blocks/color-scheme/`: Light, dark or the system's scheme, kept between visits and tabs: a store, a navbar toggle and a footer switch for bestax's Theme.
- `src/blocks/faq/`: Questions in Collapses that keep one open at a time, beside a head and a box for whatever the list leaves out.
- `src/blocks/feature-grid/`: Cards of features or services, each an icon on a soft tile, a heading, a line and an optional footer, three across.
- `src/blocks/file-save/`: Hands the visitor a file the app made, such as an export, a calendar file or a set of recovery codes, through a link in the page.
- `src/blocks/lost-focus/`: Gives the keyboard's focus a place to go when a change takes away the button that had it, and leaves it alone when the visitor has moved on.
- `src/blocks/marketing-kit/`: What the marketing blocks are built with: a page band, the head each section opens with, its eyebrow tag and the icon tile.
- `src/blocks/page-viewer/`: A button on the right edge that opens every page of the template, its demo accounts and the messages it would have sent.
- `src/blocks/pale-tones/`: A tag and a notice in a color's pale tint that turn to a dark tint on a dark page, where isLight alone stays pale.
- `src/blocks/pricing/`: Plans side by side with the popular one on primary, priced by the month with a monthly or yearly switch or by any other unit, and a table comparing every plan.
- `src/blocks/scroll-memory/`: Back and Forward return to where each page was left, and a link to a section goes to it each time it's followed.
- `src/blocks/section-box/`: The box a dashboard's panels sit in: an icon, a title, a short note and controls in a heading, over padded or flush content.
- `src/blocks/site-footer/`: A site's footer: the brand and a line, columns of links and contact details, the copyright and the color scheme switch.
- `src/blocks/site-navbar/`: A marketing site's navbar: the brand, the pages as router links with the current one marked, and actions, folding into a burger menu.
- `src/blocks/test-card-field/`: A card form for a demo: it takes only made-up test numbers that start 0000, refuses a real number at its first digit, and lists the numbers to use.
- `src/scenes/key-shield/`: A friendly shield with a smiling face holding a key in both hands, ringed by sparkles on a soft glow.
- `src/scenes/scene-kit/`: What every scene draws with: seeded scatters, smooth paths, palettes, gradient fills, a glow, the scene frame and the mascot button.
- `src/scenes/skim-lake/`: A flat stone skipping across a still lake, rings spreading where it touched, with a moon over far hills.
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

## App shell

In `src/blocks/app-shell/`.

### The frame: app-shell

`src/blocks/app-shell/` holds `AppShell`, the frame every signed-in page sits in, on bestax's
`AppFrame`: a header across the top, a nav column down the side, and the page on the scheme's
second shade. On a wide screen the burger folds the column to a rail of icons. On a phone the
column is a drawer.

- `nav` is the column's links in groups, each with an `icon`, which the rail keeps, and an
  optional `count`. The current item comes from the address, whatever the nav's order: the item
  whose path matches most closely, so `/orders/new` is current on its own page and `/orders` on
  `/orders/123`. `end` keeps a path from matching the paths under it, and `search` makes an item
  current only with that query, for a view of a list, which wins over the list's own item.
- The header takes the `brand`, a `search` and the `actions`. The block gives the usual ones:
  `SearchButton`, which opens a command palette (Ctrl or ⌘ K), `Notifications`, the bell with its
  list, and `AccountMenu`. The color-scheme block's `SchemeToggle` is the light and dark switch.
- The header's row gives way to fit the window. From a tablet up the search takes the room the
  brand and the actions leave, and its hint ends in an ellipsis, so the row fits while the brand
  and the actions do. On a phone the search is an icon beside the actions and the account is its
  avatar alone, which leaves the brand room for its mark and a short name: hide anything more
  there with `displayMobile="none"`, as a tag beside the name. A brand too long for what's left is
  cut at its end. `app-shell.css` holds the rules for this that no helper prop gives.
  A page's title in `search` keeps its own width on a phone, so one that may run long asks for
  none and grows: `flexGrow="1"` with a `width` and `minWidth` of 0, and its line clipped.
- A page renders its content straight into the frame, which pads it and centers it in a
  `Container`.
- An app that is one long page, such as a dashboard's rows of panels, gives `rows` in place of
  `nav`: a link per row, each with the `id` of the row's element, an `icon`, and a `count` or an
  `alert`. They're in-page links, so the browser scrolls the row under the header and the address
  keeps its `#id`. The current one is the row at the top of the window, marked
  `aria-current="location"`. An `alert`, such as "1 firing", shows in the danger color in place of
  the count and puts a dot on the row's icon, which the rail keeps. `rowsLabel` is the heading over
  them. The current row follows the document's scroll, through the library's `useScrollSpy`, so
  `rows` is for a page that scrolls as a whole and not for a `fill` page.
- An app whose column holds something else, such as a chat's conversations, gives it as
  `navContent` in place of `nav`, with `navLabel` naming the column. That content draws its own
  rail: while the column is folded on a wide screen, it renders a `Menu` whose items each have an
  `icon`, and hides the rest.
- `fill` makes the page fill the frame under the header, with no Section or Container round it,
  for a page that lays itself out and scrolls its own parts, as a chat's thread does over its
  composer. `aside` puts an `AppFrame.Aside`, or a component that renders one, beside it.
- The fold is the shell's own unless you pass `collapsed` with `onCollapsedChange`, as an app
  that folds the column to make room for a side panel does.
- `resizable` puts a handle on the column's edge, which a drag moves, and the arrow keys, Home and
  End once it has focus. A double click puts the width back, and Enter, or a drag most of the way
  in, folds the column. The column takes at most 30% of the window, worked out again as the window's
  size changes, and the browser remembers the width a visitor picks. The rail and the drawer keep
  their own widths. It's off unless you ask for it, and `ResizableNav.tsx` holds the limits.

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

## Chat panel

In `src/blocks/chat-panel/`.

`src/blocks/chat-panel/` holds `ChatPanel`, a chat app's side panel for what a reply made, as the
app shell's `aside`. Beside the page, from AppFrame's breakpoint up, it's the frame's aside; on a
phone it slides over the whole screen, with a button back to the chat.

- `files` are the files the chat wrote, each with its `versions`, oldest first: the file before
  the chat changed it, then each version the chat wrote. A file the chat made says `isNew`, and
  its first version is the chat's.
- **Code** shows a version's changes against the one before (`diffLines`), marked as CodeBlock's
  added and removed lines, or the whole file with the changed lines highlighted. The pager moves
  between versions. Copy patch and Download give a unified patch of the version
  (`unifiedPatch`), which `git apply` takes.
- **Preview** shows a component by the name a file's `preview` gives, from `previews`. Register
  only components the app built and imports. It never renders what a model wrote: no `eval`, no
  HTML from a reply, no frame of a reply's markup. To preview a model's own code, run it on a
  sandboxed origin of its own, outside this panel.
- **Files** is a TreeView of the files' folders. Picking a file opens it in Code.
- Code renders as text and is highlighted by the app's `codeHighlighter` on `ConfigProvider`,
  when it gives one.
- The panel's file and tab are its own unless you pass `file` or `tab`, and `open` and `onClose`
  are always yours. An app that keeps the nav column open beside a wide panel folds it on a
  narrower screen, through the app shell's `collapsed`.

## Chat sidebar

In `src/blocks/chat-sidebar/`.

`src/blocks/chat-sidebar/` holds `ChatSidebar`, a chat app's list of conversations for an
`AppFrame`'s nav column: the app shell's `navContent`.

- It holds no conversations. Hand it `conversations` (useConvos holds a list), each with where it
  opens, its project, when it last changed and the words to search, and `activeId` for the open
  one. A conversation's `status` says a reply is being written (`writing`) or waits for the user
  (`waiting`), such as a command to approve.
- The list groups by day (`groupByDay`): Today, Yesterday, Earlier this week, Older. Pass `now`
  to count back from a fixed time.
- The search reads each conversation's title and `text`, marks the matches and shows the words
  round the first one (`searchConversations`). It holds its own query unless you pass `query`,
  and the project filter likewise. Ctrl+K or ⌘K takes focus there, opening the column first when
  it's folded or a drawer, and the arrow keys move down the results. Beside app-shell's
  SearchButton, which takes the same keys, pass `shortcut={false}`.
- A project with a `to` links to its page. One without is a button that holds the list to its
  chats, pressed while it does, and shows them all again when it's pressed a second time or a chat
  outside the project opens. It's the
  search's project filter, so `projectFilter` and `onProjectFilterChange` hold it too.
- `workspaceMenu` is padded by the Popover it opens in, so hand it the menu alone.
- The days are calendar days in the visitor's own time zone, so a clock change moves nothing
  between groups. `locale` writes the times and days, and `labels` every word the column draws.
- Folded to the rail, it's the workspace's tile, New chat, and a Menu of icons, each named by its
  tooltip. Search, Projects and Chats open the column again.
- `footer` sits at the foot over Settings, such as a note that the data is made up.
- The current conversation is Menu's active item. Its colors are Menu's own registered variables
  (`--bulma-menu-item-selected-h`, `-s`, `-background-l` and `-color-l`), so a template can
  tint it in its own stylesheet, scoped to its column, without touching Bulma's colors.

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
