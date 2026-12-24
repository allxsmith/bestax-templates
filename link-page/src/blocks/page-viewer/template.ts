// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "Link page",
  "gallery": "https://bestax.io/templates/link-page",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/link-page",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "The links"
    },
    {
      "path": "/paper-moons",
      "title": "Album"
    },
    {
      "path": "/tour",
      "title": "Tour"
    },
    {
      "path": "/booking",
      "title": "Booking"
    }
  ],
  "demo": false,
  "schemeSwitch": true
};
