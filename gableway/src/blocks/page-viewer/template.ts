// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "Gableway",
  "gallery": "https://bestax.io/templates/gableway",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/gableway",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "Home"
    },
    {
      "path": "/homes",
      "title": "Find homes"
    },
    {
      "path": "/homes/14-tidemark-lane",
      "title": "Home details"
    },
    {
      "path": "/homes/14-tidemark-lane/tour",
      "title": "Book a tour"
    },
    {
      "path": "/homes/14-tidemark-lane/toured",
      "title": "Tour booked"
    },
    {
      "path": "/agents",
      "title": "Our agents"
    },
    {
      "path": "/agents/maren-okafor",
      "title": "Agent"
    },
    {
      "path": "/saved",
      "title": "Saved homes"
    },
    {
      "path": "/sell",
      "title": "Sell your home"
    },
    {
      "path": "/sell/sent",
      "title": "Valuation asked for"
    }
  ],
  "demo": false,
  "schemeSwitch": true
};
