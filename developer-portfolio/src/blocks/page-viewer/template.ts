// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "Developer portfolio",
  "gallery": "https://bestax.io/templates/developer-portfolio",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/developer-portfolio",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "Home"
    },
    {
      "path": "/projects",
      "title": "Projects"
    },
    {
      "path": "/projects/changelark",
      "title": "A case study"
    },
    {
      "path": "/about",
      "title": "About"
    },
    {
      "path": "/writing",
      "title": "Writing"
    },
    {
      "path": "/writing/your-ci-cache-is-lying-to-you",
      "title": "A post"
    },
    {
      "path": "/uses",
      "title": "Uses"
    },
    {
      "path": "/contact",
      "title": "Contact"
    }
  ],
  "demo": false,
  "schemeSwitch": true
};
