# Reef — complete Full-stack app monitoring dashboard example app

**Reef** is a free, open-source monitoring dashboard built with Full-stack app. Reef is a home automation IoT dashboard built with Nuxt 3 (Vue/TypeScript). Run it locally, deploy it as a self-hosted monitoring dashboard, or [remix it on cenius.ai](https://cenius.ai/marketplace/p/reef?ref=gh&utm_campaign=reef-webapp) to make it your own — the whole application (code, design, seeded demo data) ships in this repository under the Apache-2.0 license.

[![License: Apache 2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE) ![Stack](https://img.shields.io/badge/Stack-Full--stack%20app-3b82f6) [![Built with cenius.ai](https://img.shields.io/badge/Built%20with-cenius.ai-8b5cf6)](https://cenius.ai)

[![Open in cenius.ai](https://img.shields.io/badge/▶%20Open%20%26%20edit%20in-cenius.ai-8b5cf6?style=for-the-badge)](https://cenius.ai/marketplace/p/reef?ref=gh&utm_campaign=reef-webapp)

> **▶ [Open & edit in cenius.ai](https://cenius.ai/marketplace/p/reef?ref=gh&utm_campaign=reef-webapp)** — one click to an editable workspace: describe changes in plain English, get an instant preview, one-click deploy and host. Modifications made on the platform come with full rebrand & relicense rights.

_Local clone? See [Quick start](#quick-start) below. cenius.ai is the zero-setup path._

## Demo

![Reef — monitoring dashboard](.github/media/poster.png)

![Reef demo — monitoring dashboard built with Full-stack app](.github/media/hero_flagship.gif)

▶ **[Watch the full demo video](https://cenius.ai/marketplace/p/reef?ref=gh&utm_campaign=reef-webapp)** — the complete walkthrough, playing on the project's cenius.ai page · [MP4 file](.github/media/demo.mp4)

## Screenshots

<img src=".github/media/shot-1.png" width="32%" alt="Reef monitoring dashboard screenshot 1"/> <img src=".github/media/shot-2.png" width="32%" alt="Reef monitoring dashboard screenshot 2"/> <img src=".github/media/shot-3.png" width="32%" alt="Reef monitoring dashboard screenshot 3"/>

## Features

- Device List Dashboard
- Device Toggle Control
- Room Filtering
- Light/Dark Mode Toggle
- Device Detail Page
- Seeded Demo Data
- Responsive Layout

## Quick start

```bash
./install.sh   # installs dependencies + seeds demo data
```

See [`INSTALL.md`](INSTALL.md) for full setup and usage instructions.

## Usage guide

Once the application is running (via `npm run dev` or a production build), open your browser to `http://localhost:3000`.

### Dashboard (`/`)

The home page shows all your smart home devices grouped by room.

- **Room filter dropdown** – Select a single room to view only its devices, or leave it on “All Rooms”.
- **Device cards** – Each card displays the device name, type icon, and an on/off toggle switch. The toggle immediately turns the device on or off.
- **Online indicator** – The header bar shows how many devices are currently on.
- **Loading & error states** – Skeleton placeholders appear while data is loading. If an error occurs, a “Try again” button is shown.

### Device Page (`/devices/:id`)

Click a device card on the dashboard to navigate here. You’ll see:
- A breadcrumb link back to the dashboard.
- Detailed device information (name, room, type).
- A large **Power** toggle switch to control the device state.
- If a device ID is invalid, a “Device not found” message is displayed.

### Room Page (`/rooms/:id`)

Click a room section title or navigate directly to `/rooms/:id`. This page provides:
- Room name and summary statistics (total devices, online count, offline count).
- A list of all devices in that room, each with a toggle switch.
- A “Back to Dashboard” link.

### Light / Dark Mode

The interface automatically adapts to your operating system’s light/dark preference. (A manual toggle may be provided in the application header; behaviour depends on your configuration.)

### Seeded Demo Data

_Full guide: [`USAGE.md`](USAGE.md)_

## Architecture

Full-stack app application, delivered as a complete, runnable project (155 files). Top-level layout: `assets/`, `components/`, `composables/`, `layouts/`, `pages/`, `public/`, `server/`, `stores/`. `install.sh` provisions dependencies and seeds demo data, so the app boots with something to show. Setup details live in [`INSTALL.md`](INSTALL.md).

## FAQ

### How do I self-host Reef?

Everything you need ships in this repo: clone it, run `./install.sh` to install dependencies and seed demo data, then follow [`INSTALL.md`](INSTALL.md) to start it. No external services required.

### Can I change Reef without writing code?

Open it on [cenius.ai](https://cenius.ai/marketplace/p/reef?ref=gh&utm_campaign=reef-webapp) and describe the changes you want in plain English — the platform modifies the app and gives you a new, downloadable build.

### What powers Reef under the hood?

The app is built with Full-stack app. What you see in this repo is the full production source, demo data included. Highlights include device Detail Page.

### Does the Reef license allow commercial use?

It is. Apache-2.0 licensing means you can build a product on it, sell it, or use it inside a company with no fees. Details: [LICENSE](LICENSE).

### Can I rebrand or white-label Reef?

Absolutely. [Open it on cenius.ai](https://cenius.ai/marketplace/p/reef?ref=gh&utm_campaign=reef-webapp) and remix it there — platform modifications come with full rebrand and relicense rights over your derivative, so the result is entirely yours.

## License & rebranding

Released under the [Apache License 2.0](LICENSE) (© 2026 Cenius AI) — free for personal and commercial use. The Cenius name/logo are trademarks (see NOTICE).

**Need a customized version?** [Remix this app on cenius.ai](https://cenius.ai/marketplace/p/reef?ref=gh&utm_campaign=reef-webapp) — modifications made on the platform come with **full rebrand & relicense rights** over your derivative.

## Built with cenius.ai

This entire application — code, design, seeded demo data — was generated on **[cenius.ai](https://cenius.ai)** from a plain-English description.

- 🚀 [Build your own app on cenius.ai](https://cenius.ai)
- 🎛️ [Remix Reef on the marketplace](https://cenius.ai/marketplace/p/reef?ref=gh&utm_campaign=reef-webapp) — open it in a workspace, prompt for changes, and ship your own version.

More open-source apps: [the Cenius-ai catalog](https://github.com/Cenius-ai) · [showcase index](https://github.com/Cenius-ai/showcase)
