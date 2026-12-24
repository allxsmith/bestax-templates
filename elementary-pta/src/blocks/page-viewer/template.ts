// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "School PTA",
  "gallery": "https://bestax.io/templates/elementary-pta",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/elementary-pta",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "Home"
    },
    {
      "path": "/events",
      "title": "Events"
    },
    {
      "path": "/volunteer",
      "title": "Volunteer"
    },
    {
      "path": "/join",
      "title": "Join the PTA"
    },
    {
      "path": "/fundraisers",
      "title": "Fundraisers"
    },
    {
      "path": "/meetings",
      "title": "Meetings and minutes"
    },
    {
      "path": "/about",
      "title": "About us"
    }
  ],
  "demo": false,
  "schemeSwitch": true
};
