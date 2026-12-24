// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "Error and Status Pages",
  "gallery": "https://bestax.io/templates/error-pages",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/error-pages",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "Status, during an incident"
    },
    {
      "path": "/all-clear",
      "title": "Status, all clear"
    },
    {
      "path": "/incidents/7Q2K",
      "title": "An incident"
    },
    {
      "path": "/history",
      "title": "Incident history"
    },
    {
      "path": "/errors/404",
      "title": "Not found"
    },
    {
      "path": "/errors/403",
      "title": "No access"
    },
    {
      "path": "/errors/500",
      "title": "Server error"
    },
    {
      "path": "/errors/maintenance",
      "title": "Planned maintenance"
    },
    {
      "path": "/errors/offline",
      "title": "Offline"
    }
  ],
  "demo": false,
  "schemeSwitch": true
};
