// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "Candlewren",
  "gallery": "https://bestax.io/templates/smart-home",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/smart-home",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "House"
    },
    {
      "path": "/rooms/kitchen",
      "title": "A room"
    },
    {
      "path": "/routines/lock-up",
      "title": "Routines"
    },
    {
      "path": "/cameras",
      "title": "Cameras"
    },
    {
      "path": "/energy",
      "title": "Energy"
    },
    {
      "path": "/history",
      "title": "History"
    },
    {
      "path": "/people",
      "title": "People and keys"
    },
    {
      "path": "/settings",
      "title": "Settings"
    },
    {
      "path": "/wall",
      "title": "Wall tablet"
    }
  ],
  "demo": false,
  "schemeSwitch": true
};
