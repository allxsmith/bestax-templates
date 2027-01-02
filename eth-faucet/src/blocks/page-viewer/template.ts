// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "Ethereum test faucet",
  "gallery": "https://bestax.io/templates/eth-faucet",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/eth-faucet",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "Claim"
    },
    {
      "path": "/claims",
      "title": "Claims"
    },
    {
      "path": "/claims/T-18203",
      "title": "One claim"
    },
    {
      "path": "/rules",
      "title": "Rules and questions"
    },
    {
      "path": "/privacy",
      "title": "Privacy"
    }
  ],
  "demo": false,
  "schemeSwitch": true
};
