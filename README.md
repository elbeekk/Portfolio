# Elbek Mirzamakhmudov Portfolio

The current portfolio presents Magnit, Sawab and Camping in English, Russian and Uzbek. The three homepages and nine project pages are published as static HTML. [Live portfolio](https://elbek-mirzamakhmudov.uz/)

## Current site

Edit the homepage in `src/page.html` and `src/i18n.json`. Project stories, screenshots and store links are in `src/projects.json`. The build generates canonical URLs, language alternates, structured data and the sitemap from the same routes. Styles, scripts and public assets live in `site/`. Set `PORTFOLIO_EMAIL` or put the public contact address on one line in `src/contact.local` before building.

```sh
python3 tools/build_i18n.py
python3 -m http.server 8740 --directory site
```

`tools/deploy.sh` rebuilds the three language pages, uploads `site/` to the portfolio’s nginx server over SSH, tests the nginx configuration and reloads it.

### Telegram visit notifications

The first successful browser navigation to a portfolio page sends the owner a Telegram message. A shared first-party cookie expires after 30 minutes without a page load. Refreshes and language switches extend that window. The notifier filters known crawlers, link previews and asset requests.

Each alert includes Tashkent time, an approximate city, region and country when available, the device and browser family, entry page, browser language and referring hostname. The server looks up the location locally using [DB-IP City Lite](https://db-ip.com/db/download/ip-to-city-lite). A local SQLite outbox holds pending messages until Telegram accepts them.

The production host has a root-only `/etc/portfolio-visit-alerts/telegram.json` containing `token` and `chat_id`. When this file is present, the deploy script installs the nginx configuration, systemd socket, delivery service and scheduled database refresh from `deploy/visits/`. The bot must have an open private conversation with the recipient. Check delivery with `journalctl -u portfolio-visit-alerts.service`.

<details>
<summary>Earlier Firebase portfolio in <code>public/</code></summary>

Personal portfolio website for Elbek Mirzamakhmudov, a Flutter and iOS developer.

This repo contains a static portfolio focused on:

- polished mobile product presentation
- real published apps and client work
- separate project detail pages for archived or unpublished work
- Firebase-backed live visitors, source attribution, and lightweight stats

## Stack

- HTML
- CSS
- Vanilla JavaScript with ES modules
- Firebase Firestore
- Firebase Realtime Database
- Firebase Analytics optional

The project stays intentionally simple so it is easy to deploy, edit, and maintain.

## Main features

- Editorial landing page with hero, selected work, experience, education, skills, and contact
- Project cards generated from a single content file
- Dedicated project pages at `project.html?slug=...`
- Support for older/private work through screenshot-ready detail pages
- Firebase visit tracking with `src` and UTM attribution
- Live anonymous cursor presence with a subtle built-in reviewer bot
- Debug dashboard at `/admin.html`

## Project structure

```text
.
├── README.md
├── firebase.json
├── firestore.indexes.json
├── firestore.rules
├── database.rules.json
├── netlify.toml
└── public
    ├── admin.html
    ├── index.html
    ├── project.html
    ├── assets
    │   └── favicon.svg
    ├── styles
    │   └── site.css
    └── scripts
        ├── admin.mjs
        ├── app.mjs
        ├── content.mjs
        ├── firebase-config.example.mjs
        ├── firebase-config.mjs
        ├── firebase-service.mjs
        ├── live-cursors.mjs
        ├── project.mjs
        ├── reviewer-bot.mjs
        ├── source-tracking.mjs
        └── utils.mjs
```

## Where to edit content

Most portfolio content lives in:

- `public/scripts/content.mjs`

This file controls:

- hero text
- projects
- project detail pages
- experience
- education
- skills
- contact links
- footer copy

## Updating projects

Each project entry in `public/scripts/content.mjs` supports:

- `slug`
- `name`
- `subtitle`
- `description`
- `tags`
- `icon` or `iconImage`
- `links`
- optional `detail`

Use `detail` for:

- longer project overview
- highlights list
- screenshots gallery
- archived project placeholder states

Example use cases:

- published App Store apps can keep `App Store` and `Website` links
- old or unpublished work can use `View project` and show screenshots on `project.html`

## Firebase setup

Update:

- `public/scripts/firebase-config.mjs`

Reference:

- `public/scripts/firebase-config.example.mjs`

The site stays in preview mode until:

1. `enabled` is set to `true`
2. real Firebase web config values are added

Required Firebase services:

- Firestore
- Realtime Database
- Analytics optional

Deploy rules:

```bash
firebase deploy --only firestore:rules,database
```

## Tracking behavior

Visit tracking is session-based, so refreshes in the same session do not inflate counts.

Supported incoming source patterns:

- `?src=linkedin`
- `?src=github`
- `?src=instagram`
- `?src=x`
- `?src=telegram`
- `?src=direct`

UTM support:

- `utm_source`
- `utm_medium`
- `utm_campaign`

Source precedence:

1. `src`
2. `utm_source`
3. referrer match
4. `direct`

## Live presence

- Presence uses Firebase Realtime Database
- Visitors get anonymous labels
- Live cursors render on desktop and stay hidden on touch/coarse pointer devices
- A reviewer bot is always present for demo feel

## Admin page

Open:

- `/admin.html`

It shows:

- total visits
- unique sessions
- live visitors now
- source breakdown
- latest visit records

## Run locally

From the repo root:

```bash
python3 -m http.server 4173 --directory public
```

Then open:

- `http://localhost:4173/`
- `http://localhost:4173/admin.html`

## Deploy

### Firebase Hosting

```bash
firebase deploy
```

### Netlify

- publish directory: `public`
- no build command

### Vercel

- import the repo
- no build command
- static output from `public/`

## Notes

- This portfolio uses plain web technologies on purpose for easy deployment and long-term editing.
- Project detail pages make it possible to show archived/private work without cluttering the homepage.
- If a project has no public screenshots yet, the detail page can stay as a clean placeholder until assets are added.

</details>
