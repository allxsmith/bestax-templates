// What the page viewer knows about the template this project was made
// from: its name, its page on bestax.io, where its source opens in
// StackBlitz, the color schemes it shows, its pages, whether its mock
// API answers the demo paths, and whether the viewer may switch its
// scheme. Written from the template's manifest when the project was made.
import type { TemplateInfo } from './info.ts';

export const template: TemplateInfo = {
  "title": "Settlewood",
  "gallery": "https://bestax.io/templates/settlewood",
  "stackblitz": "https://stackblitz.com/github/allxsmith/bestax-templates/tree/main/settlewood",
  "scheme": "both",
  "pages": [
    {
      "path": "/",
      "title": "The sofa"
    },
    {
      "path": "/reviews",
      "title": "Reviews"
    },
    {
      "path": "/swatches",
      "title": "Free swatches"
    },
    {
      "path": "/delivery",
      "title": "Delivery and returns"
    },
    {
      "path": "/cart",
      "title": "Cart"
    },
    {
      "path": "/checkout",
      "title": "Checkout"
    },
    {
      "path": "/order/SW-2086",
      "title": "Order confirmed"
    }
  ],
  "demo": true,
  "schemeSwitch": true
};
