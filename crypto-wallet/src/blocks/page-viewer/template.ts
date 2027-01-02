// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "Crypto wallet",
  "gallery": "https://bestax.io/templates/crypto-wallet",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/crypto-wallet",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "In reach"
    },
    {
      "path": "/send/juno/120/OATM",
      "title": "Send"
    },
    {
      "path": "/send/lw-p3ra-7ngs-8zqc-v9xe-m4th/120/OATM",
      "title": "Send, to a near copy"
    },
    {
      "path": "/receive",
      "title": "Receive"
    },
    {
      "path": "/ask",
      "title": "A site asking"
    },
    {
      "path": "/activity",
      "title": "Activity"
    },
    {
      "path": "/addresses",
      "title": "Addresses"
    },
    {
      "path": "/networks",
      "title": "Networks"
    },
    {
      "path": "/recovery",
      "title": "Recovery"
    },
    {
      "path": "/extension",
      "title": "Extension"
    },
    {
      "path": "/unlock",
      "title": "Unlock"
    }
  ],
  "demo": false,
  "schemeSwitch": true
};
