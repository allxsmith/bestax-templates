# Team chat

A team's chat as a web app: channels, direct messages, and calls you can read, with a record of what they decided, and a scripted team that answers.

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

- `/`: The first channel
- `/sign-in`: Sign in
- `/sign-up`: Sign up
- `/app/c/paint`: A channel
- `/app/c/haywain/wiring`: Replies
- `/app/d/mabry`: A direct message
- `/app/call/label-proof`: A call
- `/app/new`: New message
- `/app/you`: You
- `/app/account/security`: Security

## Where things are

- `src/`: its own code. `src/main.tsx` starts it and `src/App.tsx` draws it.
- `src/blocks/auth-kit/`: Accounts on React Router 8: sign-up, passwords, passkeys, emailed links, SSO, two-factor, resets, recovery and error pages, on an MSW mock API.
- `src/blocks/channel-list/`: A team chat's column of channels, people and helpers, with what is live and what is unread, that drags wider or narrower and folds to a rail of icons.
- `src/blocks/color-scheme/`: Light, dark or the system's scheme, kept between visits and tabs: a store, a navbar toggle and a footer switch for bestax's Theme.
- `src/blocks/file-save/`: Hands the visitor a file the app made, such as an export, a calendar file or a set of recovery codes, through a link in the page.
- `src/blocks/humbrook-mark/`: The mark of Humbrook, an invented team app: a small letter h whose arch runs on into a ripple, on its own or on a rounded tile.
- `src/blocks/live-call/`: A call's stage, lobby and knocks: tiles for drawn people, captions, a shared screen and three ways to be in it, with no camera or microphone.
- `src/blocks/lost-focus/`: Gives the keyboard's focus a place to go when a change takes away the button that had it, and leaves it alone when the visitor has moved on.
- `src/blocks/message-feed/`: A team chat's messages by day and person, with reactions, replies, files and what was said in a call, and a writing box with people and emoji pickers.
- `src/blocks/page-viewer/`: A tab on the right edge that opens every page of the template, its demo accounts and the messages it would have sent.
- `src/blocks/scripted-team/`: Teammates who type, post, react and hold a call from a script on one clock, with answers to a visitor, a pause switch and no server.
- `src/blocks/scroll-memory/`: Back and Forward return to where each page was left, and a link to a section goes to it each time it's followed.
- `src/scenes/key-shield/`: A friendly shield with a smiling face holding a key in both hands, ringed by sparkles on a soft glow.
- `src/scenes/people-kit/`: What the scenes with people share: eight drawn people with plain faces, each known by their hair, hat and clothes, who breathe, lean in, nod and raise a hand.
- `src/scenes/scene-kit/`: What every scene draws with: seeded scatters, smooth paths, palettes, gradient fills, a glow, the scene frame and the mascot button.
- `src/scenes/team-face/`: A person with short hair and goggles pushed up on their forehead. Its `kind` prop picks the picture: `goggles` (the default), `curls`, `headphones`, `beanie`, `bob`, `headscarf`, `buns`, `cap`.
- `src/scenes/team-room/`: A person in goggles and an apron at a workbench, with a wheel, a bike frame and hand tools on the pegboard behind them. Its `kind` prop picks the picture: `workbench` (the default), `kitchen`, `train`, `shed`, `studio`, `meeting`.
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

## Live call

In `src/blocks/live-call/`.

### A call, drawn: live-call

`src/blocks/live-call/` draws a call between people: the room before it, the stage, the row of
controls, and the knock that opens it. It knows nothing of who they are or where the words come
from. The app hands it a `Call` as it stands and draws each person.

```tsx
<div className="live-call">
  <CallHead call={call} place="Haywain launch" readers="Everyone in Haywain launch can read it" />
  <CallStage call={call} people={people} you="casey" said={said} renderPerson={draw} hasCaptions />
  <CallControls call={call} part={part} onPartChange={setPart} … />
</div>
```

- **No camera, no microphone.** A person's tile is whatever `renderPerson` returns, and what
  someone talking types is what they say. Keep it so, or say on the page that it asks.
- **`CallLobby`** comes first: your own tile, three ways in and who can read along. `aside` is the
  place for anything else about getting in, and leaves no gap when it's left out.
- **Three parts:** `reading`, `listening` and `talking`. Every count is counted from `people`, so
  a number and the names beside it can't disagree.
- **The captions are silent** to a screen reader, which would read every line over the page's own
  words. `ReadOut` is a switch, in view once the keyboard gets to it, that reads each line out as
  it ends. Give `said` only lines that are over, and keep it on the page as long as the call is:
  put it beside the stage, not in something a small screen swaps for it.
- **A phone** passes `isCompact`, and gets four tiles at most, whoever speaks and you among them,
  with the rest as names.
- **Draw people with `memo`.** A call renders several times a second, and a person changes only
  with `doing` and their backdrop.
- **`KnockCard`** takes no focus and makes no sound. Say that it came in a live region of the
  app's own, and move the focus only if the card held it. `KnockSlip` is where a knock has got to.
- `--live-call-voice` is the typeface of what is said. Fill the height of the window or a column
  with `.live-call`.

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

## Message feed

In `src/blocks/message-feed/`.

### A channel's feed: message-feed

`src/blocks/message-feed/` draws a channel as one feed: its days, messages, replies, files and
reactions, and the calls it held, with what was said and what was typed in the order it came.

- **`calls`** are drawn where they opened, and hold whatever was typed while they ran. `call` is
  the same for a channel with one. `callActions` is what stands on a call's card, or a function of
  the call that returns it.
- **A call that's over folds** into one entry: how long it took, who talked and who followed along
  (`members`), whatever `callSummary` and `callPicture` return for it, and a button that shows the
  words again. The folded words aren't in the page, so nothing in them takes the focus. `goTo` a
  message typed in the call opens it first. A call that ends in front of a reader stays open until
  they hide the words. To bring a reader back to the words they had open, keep what `onCallToggle`
  tells you and give it back as `openCalls`.
- **A private call** the reader isn't in has `canRead: false`. Its place in the feed says who and
  for how long. Leave its title, its lines and its shares out of what you hand over, since the feed
  can't hide what the page already holds.
- **`isCallOnly`** draws the words of the calls with no card, day or other message, for a column
  beside a call. Hand it only that call and its messages.
- A spoken line is silent to a screen reader until it asks for them, and is read once it's over.

## Page viewer

In `src/blocks/page-viewer/`.

The slim tab on the right edge of every page. It opens a panel listing every page, with a search
box, the demo accounts and the messages the app would have sent. It is a demo tool from the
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
  bestax's repository. The gallery's live demos show it under the tab too, as a tab of its own. A copy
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

## Scripted team

In `src/blocks/scripted-team/`.

### A team with no server: scripted-team

`src/blocks/scripted-team/` makes a team feel present in a demo. Teammates come and go, type, post
and react from a script, whoever suits the channel answers what a visitor posts, and a call written
in advance plays through. It draws only the pause switch and its notice. The app draws the rest.

```tsx
import {
  PauseTeam,
  TeamProvider,
  createTeam,
  marrowby,
} from './blocks/scripted-team';

// Once, outside any component.
const team = createTeam({ script: marrowby, me: 'casey' });

<TeamProvider team={team}>
  <PauseTeam />
  <Channel />
</TeamProvider>;
```

- **`useTeamView()`** gives the messages, who is typing and the people, and changes only when one of
  them does. Its messages are every channel's, thread replies included, so filter by `channel` and
  `thread`. A guest leaves `people` when their window closes, so look a writer's name up in
  `useTeam().script.people`.
- **`typing`** is for the channel's typing line, so nobody answering in a thread is in it.
- **`decisions`** in the same view is what people confirmed or declined of what a call may have
  decided. The ids are the app's own, and `useTeam().setDecision(id, { state, owner })` settles one
  for every window, or with `null` leaves it undecided again.
- **`useTeam()`** gives what a visitor can do: `post`, `edit` a message of their own, `setTyping` at
  each key, `setHand`, `react`, `pause`, `play`, and `restart`, which takes the visit back to its
  start in every window.
- **`post(channel, text, { quotes })`** answers one spoken line, by its id. It's a message of the
  channel like any other, its `quotes` says what it hangs on, and the team's answer to it hangs there
  too. It can be in a `thread` as well.
- **`post(channel, text, { call })`** types something in a call, by its id. In a private call give it
  each time: without it, the message is the channel's, for everyone in it to read. What is typed in a
  private call, a reply to one of its lines, and what is said there too late to be heard are left out
  of everyone else's `messages`, and so are the replies to them.
- **`useCall()`** gives the call as it stands: the lines so far, who speaks and how loudly, the
  shared screen, the hands up, and who is down to sound only. Its `counts` are counted from its
  `people`. It renders several times a second, so read it only in the parts that show the call, and
  keep a line out of a `role="log"` until its `isOver`, or a screen reader reads it again at each
  word.
- **`useCalls()`** gives every call of the visit so far: the script's own, those a knock opened and
  private ones. One the visitor isn't in and can't read has `canRead: false`, and comes with its
  `members` and its length but no title and no lines. A guest can read only the calls they were asked
  into. Never look those up in the script for a page,
  a notification or anything another window reads.
- **`useTeamTime()`** is the time in the visit, for a clock on the page. `timeIn` writes a time as a
  place's clock shows it.

#### Taking part in a call

`useTeam()` has the rest of what a visitor can do there:

- **`setPart(callId, part, who?)`** puts someone in a call as `reading`, `listening` or `talking`,
  and `null` takes them out. `who` is the visitor unless it's given. A call a knock opened ends as
  either of the two leaves.
- **`say(callId, text)`** says a line aloud, as someone talking. A question `post`ed in the call's
  channel while it runs is answered aloud by someone in it, at the next quiet moment: what has been
  said stays where it was, and the lines to come wait.
- **`setHand(isUp, callId)`** raises a hand. Each person carries `handAt`, when theirs went up, apart
  from their part. Whoever the script's `callsOn` names calls on the visitor's first.
- **`knock(ask)`** asks someone for a call, with a reason and a length. They answer as the script's
  `doors` and what they're doing have it: now, in ten minutes, when they knock back, or in writing.
  `answerKnock`, `stopKnock`, and `holdKnock` with `releaseKnocks` for quiet hours, are the
  visitor's own. `useTeamView().knocks` has each with its `state`. A held one doesn't ring and doesn't run out.

#### The clock

One clock drives all of it. Every visit starts at the script's `start`, and the page is worked out
from the script, the visitors' posts and the time, with no chance in it, so a screenshot or a test
sees the same visit twice. Pass `clock: handClock()` to `createTeam` and move it with
`advance(ms)`.

- **Paused**, nothing moves and nobody types. A visitor can still post, and is answered after Play.
  Content that moves on its own needs a way to stop it, so keep a `PauseTeam` wherever the team
  shows. The browser keeps the choice for the next visit.
- **Out of sight**, the visit waits, so a visitor who comes back has missed nothing. It goes on while
  any window of it is in view.
- **Under reduced motion**, the team still posts, and each spoken line comes whole at one loudness.
  Draw any typing dots still.

#### Two windows

Windows of one browser that run the same script share a visit: its clock and its pause, messages,
typing, reactions and raised hands. The second joins the first where it is. Each sends only what its
own visitor did, and works out the team's answers for itself. A window that comes back, after Back or
a route change, joins whichever visit is open. Where a browser blocks this,
`useTeamView().isShared` is false and the window has the team to itself.

#### Keeping a visit

The team stores only its pause, so a visit ends with its last window unless the app keeps it. Give
`createTeam` an `onSave`, which hands over the visit as this window's visitor does something and as
they leave, and hand that back as `saved` the next time. Give `saved` as a function that reads it, so
a page the browser brings back with Back reads it again and doesn't undo what another window kept.
Store it at once, in `localStorage` say, since the page may be closing. What it hands over is plain data: what visitors posted, edited and
reacted to, and how far the visit had got. The team's answers are worked out again from the posts, so
an edit never changes one. If the app keeps
something of its own by the visit, such as what was read, let go of it when `getRestarts()` goes up,
which it does in every window.

#### A script of your own

A `TeamScript` (`types.ts`) is plain data, and `marrowby.ts` is one: its people, channels, earlier
messages, what happens during the visit, each channel's replies, its calls, the knocks that come to
the visitor's door, and how each teammate answers one (`doors`). A channel's replies
are topics, with the words each listens for, then lines for a question or a remark no topic hears.
Give every channel some of each, in its own voice.

#### Making it real

Keep the shapes and replace `createTeam` with a store on your own server that has the same methods.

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
