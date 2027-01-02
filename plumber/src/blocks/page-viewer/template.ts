// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "Plumber",
  "gallery": "https://bestax.io/templates/plumber",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/plumber",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "Prices"
    },
    {
      "path": "/water-everywhere",
      "title": "Water everywhere"
    },
    {
      "path": "/book",
      "title": "Book a visit"
    },
    {
      "path": "/visit/posy",
      "title": "On the way"
    },
    {
      "path": "/said",
      "title": "What people said"
    },
    {
      "path": "/who",
      "title": "Who we are"
    }
  ],
  "demo": false,
  "schemeSwitch": true
};
