// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "Restaurant",
  "gallery": "https://bestax.io/templates/restaurant",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/restaurant",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "Home"
    },
    {
      "path": "/menu",
      "title": "Menu"
    },
    {
      "path": "/reserve",
      "title": "Book a table"
    },
    {
      "path": "/reserve/confirmed",
      "title": "Booked"
    },
    {
      "path": "/visit",
      "title": "Visit us"
    },
    {
      "path": "/private-dining",
      "title": "Private dining"
    }
  ],
  "demo": false,
  "schemeSwitch": true
};
