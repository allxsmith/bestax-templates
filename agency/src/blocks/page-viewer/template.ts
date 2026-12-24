// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "Agency",
  "gallery": "https://bestax.io/templates/agency",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/agency",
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
      "path": "/work/fernway",
      "title": "Case study"
    },
    {
      "path": "/services",
      "title": "Services"
    },
    {
      "path": "/studio",
      "title": "Studio"
    },
    {
      "path": "/contact",
      "title": "Start a project"
    },
    {
      "path": "/contact/sent",
      "title": "Brief sent"
    }
  ],
  "demo": false,
  "schemeSwitch": true
};
