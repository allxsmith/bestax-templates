// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "Conference",
  "gallery": "https://bestax.io/templates/conference",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/conference",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "Home"
    },
    {
      "path": "/schedule",
      "title": "Schedule"
    },
    {
      "path": "/schedule/tokens-all-the-way-down",
      "title": "A session"
    },
    {
      "path": "/speakers",
      "title": "Speakers"
    },
    {
      "path": "/speakers/amara-okafor",
      "title": "A speaker"
    },
    {
      "path": "/tickets",
      "title": "Tickets"
    },
    {
      "path": "/tickets/checkout",
      "title": "Checkout"
    },
    {
      "path": "/tickets/confirmed",
      "title": "You’re coming"
    },
    {
      "path": "/venue",
      "title": "Venue and travel"
    },
    {
      "path": "/speak",
      "title": "Call for proposals"
    },
    {
      "path": "/conduct",
      "title": "Code of conduct"
    }
  ],
  "demo": false,
  "schemeSwitch": true
};
