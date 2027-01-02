// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "Financial planner",
  "gallery": "https://bestax.io/templates/hedgestile",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/hedgestile",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "The plan"
    },
    {
      "path": "/what-if",
      "title": "What if"
    },
    {
      "path": "/goals/house",
      "title": "A goal"
    },
    {
      "path": "/goals/college",
      "title": "A goal that falls short"
    },
    {
      "path": "/goals/stop-work",
      "title": "When to stop"
    },
    {
      "path": "/today",
      "title": "Today"
    },
    {
      "path": "/budget",
      "title": "Budget"
    },
    {
      "path": "/debts",
      "title": "Debts"
    },
    {
      "path": "/assumptions",
      "title": "What we assume"
    }
  ],
  "demo": false,
  "schemeSwitch": true
};
