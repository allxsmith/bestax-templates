// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "Shop till and kitchen screen",
  "gallery": "https://bestax.io/templates/passbell",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/passbell",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "Both screens"
    },
    {
      "path": "/till",
      "title": "Till"
    },
    {
      "path": "/till/table-7/add/cheese",
      "title": "Options"
    },
    {
      "path": "/kitchen",
      "title": "Kitchen"
    },
    {
      "path": "/tables",
      "title": "Tables"
    },
    {
      "path": "/pay/table-10",
      "title": "Pay"
    },
    {
      "path": "/pay/table-3/split",
      "title": "Split the bill"
    },
    {
      "path": "/menu",
      "title": "Menu"
    },
    {
      "path": "/today",
      "title": "Today"
    },
    {
      "path": "/today/drawer",
      "title": "The drawer"
    }
  ],
  "demo": false,
  "schemeSwitch": true
};
