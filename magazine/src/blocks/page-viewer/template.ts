// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "Magazine",
  "gallery": "https://bestax.io/templates/magazine",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/magazine",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "Front page"
    },
    {
      "path": "/sections/essays",
      "title": "A section"
    },
    {
      "path": "/stories/the-last-lighthouse-keepers",
      "title": "A story"
    },
    {
      "path": "/writers/maren-oakes",
      "title": "A writer"
    },
    {
      "path": "/search",
      "title": "Search"
    },
    {
      "path": "/subscribe",
      "title": "Subscribe"
    },
    {
      "path": "/subscribe/welcome",
      "title": "Subscribed"
    }
  ],
  "demo": false,
  "schemeSwitch": true
};
