// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "Vanecrest",
  "gallery": "https://bestax.io/templates/vanecrest",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/vanecrest",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "Markets"
    },
    {
      "path": "/markets/fenwhistle-cup",
      "title": "A market"
    },
    {
      "path": "/activity",
      "title": "Activity"
    },
    {
      "path": "/leaderboard",
      "title": "Leaderboard"
    },
    {
      "path": "/how-it-works",
      "title": "How it works"
    },
    {
      "path": "/portfolio",
      "title": "Portfolio"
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
      "path": "/account/security",
      "title": "Security"
    }
  ],
  "demo": true,
  "schemeSwitch": true
};
