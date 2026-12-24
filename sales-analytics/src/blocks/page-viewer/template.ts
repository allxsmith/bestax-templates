// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "Sales analytics",
  "gallery": "https://bestax.io/templates/sales-analytics",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/sales-analytics",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "Overview"
    },
    {
      "path": "/sign-in",
      "title": "Sign in"
    },
    {
      "path": "/sign-up",
      "title": "Sign up"
    },
    {
      "path": "/app/pipeline",
      "title": "Pipeline"
    },
    {
      "path": "/app/deals",
      "title": "Deals"
    },
    {
      "path": "/app/forecast",
      "title": "Forecast"
    },
    {
      "path": "/app/reps",
      "title": "Reps"
    },
    {
      "path": "/app/reps/maya-lindqvist",
      "title": "A rep"
    },
    {
      "path": "/app/territories",
      "title": "Territories"
    },
    {
      "path": "/app/account/security",
      "title": "Security"
    }
  ],
  "demo": true,
  "schemeSwitch": true
};
