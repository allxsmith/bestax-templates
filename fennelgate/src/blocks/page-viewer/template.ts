// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "Clinic day",
  "gallery": "https://bestax.io/templates/fennelgate",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/fennelgate",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "Today"
    },
    {
      "path": "/clinicians/sorrell",
      "title": "A clinician"
    },
    {
      "path": "/visits",
      "title": "Visits"
    }
  ],
  "demo": false,
  "schemeSwitch": true
};
