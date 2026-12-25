# Merry Christmas 2026 — For You

A responsive, mobile-first Christmas microsite built with semantic HTML, custom CSS, and vanilla JavaScript. The private reflection section is placed immediately after the hero and linked from the navigation. It is a static site and can be deployed directly to Vercel or Netlify.

## Project structure

\`\`\`
.
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
\`\`\`

## Run locally

Open \`index.html\` in a modern browser, or serve this directory with any static file server.

## Features

- Modern Minimal Christmas visual system: pine-dark background, champagne-gold accents, and subtle berry details.
- Responsive, mobile-first hero with an interactive Christmas tree, lights, and randomized wishes.
- Optional original synthesized bell tones controlled by the Music toggle.
- Real-time elapsed-time counter since 31 July 2026 (Bangkok timezone).
- Secret letter unlocked with code \`0731\`.
- Three claimable gift vouchers; claimed states are stored in the current browser's localStorage.
- Private two-question reflection flow directly after the hero; visitors can answer privately or skip, then reveal the prepared response. Answers are cleared and never transmitted or saved.
- Four memory slots with local image previews, dates, and captions.
- Slow minimal snowfall and reduced-motion support.
- No account, backend, build step, or environment variables required.

## Deploy

### Vercel

Import this GitHub repository in Vercel. Use the repository root as the root directory, choose **Other** as the framework preset if prompted, and leave the Build Command empty. The static files are served from the project root.

### Netlify

Import this GitHub repository in Netlify. Set the base directory to the repository root, leave the Build command empty, and set the publish directory to \`.\`.

## Privacy and local behavior

- The secret code is checked in the browser; it is a playful reveal interaction, not an authentication or security system.
- Memory photos are previewed through temporary browser object URLs. They are not uploaded to a server and are not retained after the page is closed or refreshed.
- Voucher claims are stored only in this browser's localStorage on this device.
- No analytics, tracking, remote form submission, or third-party backend is configured. Reflection answers are cleared when the visitor opens the prepared response or leaves the page; the skip control also clears any text before revealing the response.

## Fonts

IBM Plex Sans Thai, Playfair Display, and JetBrains Mono are loaded from Google Fonts. An internet connection is needed to load the web fonts; fallback fonts are provided.
