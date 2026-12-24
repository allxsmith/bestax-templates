// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "Tallypost",
  "gallery": "https://bestax.io/templates/tallypost",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/tallypost",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "Inbox"
    },
    {
      "path": "/sign-in",
      "title": "Sign in"
    },
    {
      "path": "/sign-up",
      "title": "Sign up"
    },
    {
      "path": "/app/inbox/saturday-to-sunday",
      "title": "A conversation"
    },
    {
      "path": "/app/mine",
      "title": "Mine"
    },
    {
      "path": "/app/unassigned",
      "title": "Unassigned"
    },
    {
      "path": "/app/labels/bookings",
      "title": "A label"
    },
    {
      "path": "/app/drafts",
      "title": "Drafts"
    },
    {
      "path": "/app/drafts/field-day",
      "title": "A draft that wasn't sent"
    },
    {
      "path": "/app/search",
      "title": "Search"
    },
    {
      "path": "/app/settings/labels",
      "title": "Labels"
    },
    {
      "path": "/app/settings/rules",
      "title": "Rules"
    },
    {
      "path": "/app/settings/replies",
      "title": "Saved replies"
    },
    {
      "path": "/app/settings/team",
      "title": "Team"
    },
    {
      "path": "/app/account/security",
      "title": "Security"
    }
  ],
  "demo": true,
  "schemeSwitch": true
};
