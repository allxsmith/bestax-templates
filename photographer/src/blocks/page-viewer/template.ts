// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "Photographer",
  "gallery": "https://bestax.io/templates/photographer",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/photographer",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "Home"
    },
    {
      "path": "/work",
      "title": "Work"
    },
    {
      "path": "/work/northern-lights",
      "title": "A series"
    },
    {
      "path": "/prints",
      "title": "Prints"
    },
    {
      "path": "/workshops",
      "title": "Workshops"
    },
    {
      "path": "/about",
      "title": "About"
    },
    {
      "path": "/contact",
      "title": "Contact"
    }
  ],
  "demo": false,
  "schemeSwitch": true
};
