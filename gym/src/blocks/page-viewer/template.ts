// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "Gym",
  "gallery": "https://bestax.io/templates/gym",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/gym",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "Home"
    },
    {
      "path": "/timetable",
      "title": "Timetable"
    },
    {
      "path": "/classes",
      "title": "Classes"
    },
    {
      "path": "/memberships",
      "title": "Memberships"
    },
    {
      "path": "/coaches",
      "title": "Coaches"
    },
    {
      "path": "/join",
      "title": "Join"
    },
    {
      "path": "/join/welcome",
      "title": "Welcome"
    },
    {
      "path": "/visit",
      "title": "Visit us"
    }
  ],
  "demo": false,
  "schemeSwitch": true
};
