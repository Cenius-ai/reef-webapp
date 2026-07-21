# INSTALL

## 1. Prerequisites

- **Node.js** 20 or later (includes npm)

Verify your installation:
```bash
node -v
npm -v
```

## 2. Get the Source

Navigate to the project directory. If you have obtained the source code, place it in a local folder and change into that directory:
```bash
cd reef
```

## 3. Install Dependencies

```bash
npm install
```

This reads `package.json` and installs Nuxt, Pinia, Tailwind CSS, and all other required packages.

## 4. Configure Environment

Copy the example environment file and adjust it if needed:
```bash
cp .env.example .env
```

The most common variable to set is `PORT` (default 3000). For production, you may also want to define `NUXT_PUBLIC_SITE_URL`.

## 5. Run in Development

Start the Nuxt development server with hot module replacement:
```bash
npm run dev
```

The dashboard is now accessible at `http://localhost:3000` (or the port you configured).

## 6. Build for Production

To create a production‑ready bundle:
```bash
npm run build
```

Preview the production build locally:
```bash
npm run preview
```

Alternatively, you can generate a static site:
```bash
npm run generate
```

## 7. Tests & Linting

No test or lint scripts are defined in the project.

## 8. Troubleshooting

- **Wrong Node.js version** – Ensure you are using Node.js 20 or later. Older versions may lack required ES module features.
- **Dependency issues** – Delete `node_modules` and `package-lock.json`, then run `npm install` again.
- **Port already in use** – Change the `PORT` environment variable in `.env` or pass a different value when running the dev command.