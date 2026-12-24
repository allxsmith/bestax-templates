// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "Docs site",
  "gallery": "https://bestax.io/templates/docs-site",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/docs-site",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "Home"
    },
    {
      "path": "/guides/retries",
      "title": "A guide"
    },
    {
      "path": "/api/queue-enqueue",
      "title": "An API page"
    },
    {
      "path": "/cli",
      "title": "Command line"
    },
    {
      "path": "/examples",
      "title": "Examples"
    },
    {
      "path": "/releases",
      "title": "Release notes"
    },
    {
      "path": "/help",
      "title": "Get help"
    }
  ],
  "demo": false,
  "schemeSwitch": true
};
