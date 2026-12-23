// What the page viewer knows about the template this project was made
// from: its name, where its source opens in StackBlitz, the color
// schemes it shows, its pages, whether its mock API answers the demo
// paths, and whether the viewer may switch its scheme. Written from the
// template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "Family portal",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/family-portal",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "Sign in"
    },
    {
      "path": "/sign-up",
      "title": "Sign up"
    },
    {
      "path": "/app",
      "title": "Today"
    },
    {
      "path": "/app/timetable",
      "title": "Timetable"
    },
    {
      "path": "/app/homework",
      "title": "Homework"
    },
    {
      "path": "/app/homework/diorama",
      "title": "Assignment"
    },
    {
      "path": "/app/progress",
      "title": "Progress"
    },
    {
      "path": "/app/messages",
      "title": "Messages"
    },
    {
      "path": "/app/calendar",
      "title": "Calendar"
    },
    {
      "path": "/app/forms",
      "title": "Forms"
    },
    {
      "path": "/app/forms/science-center",
      "title": "Permission slip"
    },
    {
      "path": "/app/account/security",
      "title": "Security"
    },
    {
      "path": "/app/account/two-factor",
      "title": "Two-factor sign-in"
    }
  ],
  "demo": true,
  "schemeSwitch": true
};
