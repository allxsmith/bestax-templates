// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "Programmer's resume",
  "gallery": "https://bestax.io/templates/programmer-resume",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/programmer-resume",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "Resume"
    },
    {
      "path": "/man",
      "title": "As a manual page"
    },
    {
      "path": "/log",
      "title": "As a log"
    },
    {
      "path": "/json",
      "title": "As JSON"
    }
  ],
  "demo": false,
  "schemeSwitch": true
};
