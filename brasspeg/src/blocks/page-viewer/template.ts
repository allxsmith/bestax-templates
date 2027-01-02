// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "Password manager",
  "gallery": "https://bestax.io/templates/brasspeg",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/brasspeg",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "Vault"
    },
    {
      "path": "/items/everyday-card",
      "title": "An item"
    },
    {
      "path": "/items/new",
      "title": "Add an item"
    },
    {
      "path": "/checkup",
      "title": "Checkup"
    },
    {
      "path": "/checkup/hemlark",
      "title": "Change a password"
    },
    {
      "path": "/make",
      "title": "Make one"
    },
    {
      "path": "/people",
      "title": "People"
    },
    {
      "path": "/settings",
      "title": "Locking and devices"
    },
    {
      "path": "/locked",
      "title": "Locked"
    }
  ],
  "demo": false,
  "schemeSwitch": true
};
