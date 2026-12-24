// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "Rolestead",
  "gallery": "https://bestax.io/templates/rolestead",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/rolestead",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "Home"
    },
    {
      "path": "/jobs",
      "title": "Find jobs"
    },
    {
      "path": "/jobs/senior-product-designer",
      "title": "Job"
    },
    {
      "path": "/jobs/senior-product-designer/apply",
      "title": "Apply"
    },
    {
      "path": "/jobs/senior-product-designer/applied",
      "title": "Application sent"
    },
    {
      "path": "/companies",
      "title": "Companies"
    },
    {
      "path": "/companies/brightkiln",
      "title": "Company"
    },
    {
      "path": "/saved",
      "title": "Saved"
    },
    {
      "path": "/applications",
      "title": "My applications"
    },
    {
      "path": "/post",
      "title": "Post a job"
    },
    {
      "path": "/post/done",
      "title": "Job posted"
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
      "path": "/account/security",
      "title": "Security"
    }
  ],
  "demo": true,
  "schemeSwitch": true
};
