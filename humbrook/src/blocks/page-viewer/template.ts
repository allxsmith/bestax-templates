// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "Team chat",
  "gallery": "https://bestax.io/templates/humbrook",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/humbrook",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "The first channel"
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
      "path": "/app/c/paint",
      "title": "A channel"
    },
    {
      "path": "/app/c/haywain/wiring",
      "title": "Replies"
    },
    {
      "path": "/app/d/mabry",
      "title": "A direct message"
    },
    {
      "path": "/app/call/label-proof",
      "title": "A call"
    },
    {
      "path": "/app/new",
      "title": "New message"
    },
    {
      "path": "/app/you",
      "title": "You"
    },
    {
      "path": "/app/account/security",
      "title": "Security"
    }
  ],
  "demo": true,
  "schemeSwitch": true
};
