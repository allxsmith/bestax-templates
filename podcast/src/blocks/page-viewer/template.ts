// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "Podcast",
  "gallery": "https://bestax.io/templates/podcast",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/podcast",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "Home"
    },
    {
      "path": "/episodes",
      "title": "Episodes"
    },
    {
      "path": "/episodes/14",
      "title": "An episode"
    },
    {
      "path": "/about",
      "title": "About"
    },
    {
      "path": "/support",
      "title": "Support the show"
    },
    {
      "path": "/pitch",
      "title": "Pitch us"
    }
  ],
  "demo": false,
  "schemeSwitch": true
};
