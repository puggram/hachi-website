# Hachi

A bilingual consumer site with a featured mochi carousel, snack catalog, and inquiry forms for shoppers and retailers.

The [public GitHub Pages site](https://puggram.github.io/hachi-website/) opens inquiries as prefilled email drafts. Run the Node server to store inquiries submitted through the forms.

## Run locally

Requires Node.js 20 or later. Run `npm start` and open [the site](http://127.0.0.1:4173). Set `PORT` to use a different port.

## Handle inquiries

The server appends each submitted inquiry to `.data/leads.jsonl`, with its timestamp, inquiry type, language, contact details, and selected product. This file is outside the public routes. Assign someone to check the file and reply to new inquiries. The site's direct email and phone links use the contact information printed on the supplied packaging.

For hosting, run the Node server with `HOST` and `PORT` from the hosting environment. Set `HACHI_LEAD_FILE` to an absolute path on a persistent volume writable by that process. Keep the inquiry file private. Use the same origin for the frontend and `/api/leads`.
