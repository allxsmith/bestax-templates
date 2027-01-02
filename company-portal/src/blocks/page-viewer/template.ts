// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "Company portal",
  "gallery": "https://bestax.io/templates/company-portal",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/company-portal",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "Home"
    },
    {
      "path": "/people",
      "title": "People"
    },
    {
      "path": "/people/org",
      "title": "Who works with whom"
    },
    {
      "path": "/handbook",
      "title": "Handbook"
    },
    {
      "path": "/requests",
      "title": "Requests"
    },
    {
      "path": "/time-off",
      "title": "Time off"
    },
    {
      "path": "/spaces",
      "title": "Rooms and desks"
    },
    {
      "path": "/pay",
      "title": "Pay and benefits"
    },
    {
      "path": "/learning",
      "title": "Learning"
    },
    {
      "path": "/news",
      "title": "News"
    },
    {
      "path": "/news/kiln-hall",
      "title": "A news post"
    },
    {
      "path": "/news/post",
      "title": "Post news"
    },
    {
      "path": "/search",
      "title": "Search"
    }
  ],
  "demo": false,
  "schemeSwitch": true
};
