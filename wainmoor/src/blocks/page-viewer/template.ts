// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "Delivery vans",
  "gallery": "https://bestax.io/templates/wainmoor",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/wainmoor",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "Board"
    },
    {
      "path": "/vans/w07",
      "title": "A van"
    },
    {
      "path": "/stops",
      "title": "Stops"
    }
  ],
  "demo": false,
  "schemeSwitch": true
};
