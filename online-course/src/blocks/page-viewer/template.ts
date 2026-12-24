// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "Online course",
  "gallery": "https://bestax.io/templates/online-course",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/online-course",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "Home"
    },
    {
      "path": "/syllabus",
      "title": "Syllabus"
    },
    {
      "path": "/enroll",
      "title": "Enroll"
    },
    {
      "path": "/enrolled",
      "title": "You’re enrolled"
    },
    {
      "path": "/my-course",
      "title": "My course"
    },
    {
      "path": "/lessons/find-your-latitude",
      "title": "Lesson"
    },
    {
      "path": "/practice",
      "title": "Practice"
    },
    {
      "path": "/practice/three-noons",
      "title": "Practice set"
    },
    {
      "path": "/schedule",
      "title": "Schedule"
    },
    {
      "path": "/tables",
      "title": "Tables and worksheet"
    },
    {
      "path": "/certificate",
      "title": "Certificate"
    }
  ],
  "demo": false,
  "schemeSwitch": true
};
