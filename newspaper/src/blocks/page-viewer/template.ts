// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "Newspaper",
  "gallery": "https://bestax.io/templates/newspaper",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/newspaper",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "Front page"
    },
    {
      "path": "/stories/swing-bridge-reopens",
      "title": "A story"
    },
    {
      "path": "/live/bridge-day",
      "title": "A live story"
    },
    {
      "path": "/charts/two-years-without-a-bridge",
      "title": "A story in charts"
    },
    {
      "path": "/sections/harbor",
      "title": "A section"
    },
    {
      "path": "/opinion",
      "title": "Opinion"
    },
    {
      "path": "/opinion/letters",
      "title": "Write to us"
    },
    {
      "path": "/writers/nerys-ablewhite",
      "title": "A writer"
    },
    {
      "path": "/search",
      "title": "Search"
    },
    {
      "path": "/subscribe",
      "title": "Subscribe"
    },
    {
      "path": "/subscribe/join",
      "title": "Join"
    },
    {
      "path": "/saved",
      "title": "Saved and alerts"
    },
    {
      "path": "/corrections",
      "title": "Corrections"
    }
  ],
  "demo": false,
  "schemeSwitch": true
};
