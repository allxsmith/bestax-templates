// What the page viewer knows about the template this project was made
// from: its name, where its source opens in StackBlitz, the color
// schemes it shows, its pages, whether its mock API answers the demo
// paths, and whether the viewer may switch its scheme. Written from the
// template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "CRM",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/crm",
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
      "title": "Home"
    },
    {
      "path": "/app/pipeline",
      "title": "Pipeline"
    },
    {
      "path": "/app/pipeline/warehouse-network",
      "title": "A deal"
    },
    {
      "path": "/app/contacts",
      "title": "Contacts"
    },
    {
      "path": "/app/contacts/dominic-ashe",
      "title": "A contact"
    },
    {
      "path": "/app/companies",
      "title": "Companies"
    },
    {
      "path": "/app/tasks",
      "title": "Tasks"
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
