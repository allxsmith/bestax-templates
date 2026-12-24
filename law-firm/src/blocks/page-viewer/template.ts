// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "Law Firm",
  "gallery": "https://bestax.io/templates/law-firm",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/law-firm",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "Home"
    },
    {
      "path": "/practice-areas",
      "title": "Practice areas"
    },
    {
      "path": "/practice-areas/estate-planning",
      "title": "Practice area"
    },
    {
      "path": "/attorneys",
      "title": "Attorneys"
    },
    {
      "path": "/attorneys/daniel-whitcombe",
      "title": "Attorney"
    },
    {
      "path": "/insights",
      "title": "Insights"
    },
    {
      "path": "/insights/before-you-meet-about-a-will",
      "title": "Article"
    },
    {
      "path": "/contact",
      "title": "Request a consultation"
    },
    {
      "path": "/contact/received",
      "title": "Request received"
    }
  ],
  "demo": false,
  "schemeSwitch": true
};
