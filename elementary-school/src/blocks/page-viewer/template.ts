// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "Elementary school",
  "gallery": "https://bestax.io/templates/elementary-school",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/elementary-school",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "Home"
    },
    {
      "path": "/news",
      "title": "News"
    },
    {
      "path": "/news/winter-concert",
      "title": "A news story"
    },
    {
      "path": "/calendar",
      "title": "Calendar"
    },
    {
      "path": "/lunch",
      "title": "Lunch menu"
    },
    {
      "path": "/care",
      "title": "Before and after care"
    },
    {
      "path": "/families",
      "title": "Family resources"
    },
    {
      "path": "/staff",
      "title": "Staff directory"
    },
    {
      "path": "/enroll",
      "title": "Enroll"
    },
    {
      "path": "/contact",
      "title": "Contact"
    }
  ],
  "demo": false,
  "schemeSwitch": true
};
