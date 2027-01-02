// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "AI agent control room",
  "gallery": "https://bestax.io/templates/agent-control-room",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/agent-control-room",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "The line"
    },
    {
      "path": "/waiting/refunds",
      "title": "A question"
    },
    {
      "path": "/runs/website",
      "title": "A run"
    },
    {
      "path": "/agents",
      "title": "Agents"
    },
    {
      "path": "/agents/refunds",
      "title": "Setting one up"
    },
    {
      "path": "/agents/new",
      "title": "A new agent"
    },
    {
      "path": "/looking-back",
      "title": "Looking back"
    },
    {
      "path": "/log",
      "title": "Log"
    },
    {
      "path": "/house-rules",
      "title": "House rules"
    }
  ],
  "demo": false,
  "schemeSwitch": true
};
