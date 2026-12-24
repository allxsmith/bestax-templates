// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "Help center",
  "gallery": "https://bestax.io/templates/help-center",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/help-center",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "Home"
    },
    {
      "path": "/topics/baggage",
      "title": "A topic"
    },
    {
      "path": "/articles/carry-on-size",
      "title": "An article"
    },
    {
      "path": "/search",
      "title": "Search"
    },
    {
      "path": "/flights",
      "title": "Flight status"
    },
    {
      "path": "/contact",
      "title": "Contact us"
    }
  ],
  "demo": false,
  "schemeSwitch": true
};
