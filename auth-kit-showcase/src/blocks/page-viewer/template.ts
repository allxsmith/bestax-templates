// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "Auth kit showcase",
  "gallery": "https://bestax.io/templates/auth-kit-showcase",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/auth-kit-showcase",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "Home"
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
      "path": "/sign-in/link",
      "title": "Email me a sign-in link"
    },
    {
      "path": "/sign-in/sso",
      "title": "Single sign-on"
    },
    {
      "path": "/forgot-password",
      "title": "Reset your password"
    },
    {
      "path": "/account-recovery",
      "title": "Recover your account"
    },
    {
      "path": "/app",
      "title": "Dashboard"
    },
    {
      "path": "/app/account/security",
      "title": "Security"
    },
    {
      "path": "/app/account/two-factor",
      "title": "Two-factor sign-in"
    },
    {
      "path": "/app/team",
      "title": "Team"
    },
    {
      "path": "/sign-in/locked",
      "title": "Account locked"
    },
    {
      "path": "/account-deleted",
      "title": "Account deleted"
    },
    {
      "path": "/errors/401",
      "title": "Sign in to continue"
    },
    {
      "path": "/errors/403",
      "title": "No access"
    },
    {
      "path": "/nowhere",
      "title": "Page not found"
    },
    {
      "path": "/legal/terms",
      "title": "Terms of service"
    },
    {
      "path": "/legal/privacy",
      "title": "Privacy policy"
    }
  ],
  "demo": true,
  "schemeSwitch": true
};
