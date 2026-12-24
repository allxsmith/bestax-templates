// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "AI chat app",
  "gallery": "https://bestax.io/templates/ai-chat-app",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/ai-chat-app",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "New chat"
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
      "path": "/app/chats/refactor-group-orders",
      "title": "A chat"
    },
    {
      "path": "/app/chats/usage-meter",
      "title": "A chat with a preview"
    },
    {
      "path": "/app/chats/webhook-retries",
      "title": "A chat waiting on you"
    },
    {
      "path": "/app/chats/order-lookup-index",
      "title": "A reply that failed"
    },
    {
      "path": "/app/settings",
      "title": "Settings"
    }
  ],
  "demo": true,
  "schemeSwitch": true
};
