// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "App landing",
  "gallery": "https://bestax.io/templates/app-landing",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/app-landing",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "Home"
    },
    {
      "path": "/features",
      "title": "Features"
    },
    {
      "path": "/pricing",
      "title": "Pricing"
    },
    {
      "path": "/whats-new",
      "title": "What's new"
    },
    {
      "path": "/help",
      "title": "Help"
    },
    {
      "path": "/download",
      "title": "Download"
    },
    {
      "path": "/privacy",
      "title": "Privacy"
    }
  ],
  "demo": false,
  "schemeSwitch": true
};
