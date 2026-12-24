// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "Book club",
  "gallery": "https://bestax.io/templates/book-club",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/book-club",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "This month"
    },
    {
      "path": "/schedule",
      "title": "Schedule"
    },
    {
      "path": "/books",
      "title": "Past picks"
    },
    {
      "path": "/books/the-cartographer-of-small-rains",
      "title": "A book"
    },
    {
      "path": "/vote",
      "title": "Vote"
    },
    {
      "path": "/join",
      "title": "Join the club"
    },
    {
      "path": "/join/sent",
      "title": "Welcome"
    },
    {
      "path": "/members",
      "title": "Members"
    },
    {
      "path": "/sign-in",
      "title": "Sign in"
    },
    {
      "path": "/account/security",
      "title": "Security"
    }
  ],
  "demo": true,
  "schemeSwitch": true
};
