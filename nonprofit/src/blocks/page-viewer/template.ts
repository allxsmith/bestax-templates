// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "Nonprofit",
  "gallery": "https://bestax.io/templates/nonprofit",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/nonprofit",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "Home"
    },
    {
      "path": "/work",
      "title": "Our work"
    },
    {
      "path": "/impact",
      "title": "Impact"
    },
    {
      "path": "/volunteer",
      "title": "Volunteer"
    },
    {
      "path": "/about",
      "title": "About"
    },
    {
      "path": "/donate",
      "title": "Donate"
    },
    {
      "path": "/donate/thanks",
      "title": "Thank you"
    }
  ],
  "demo": false,
  "schemeSwitch": true
};
