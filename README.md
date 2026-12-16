# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

## Deploy the demo to GitHub Pages

The CRM uses fictional, in-memory records and a browser-based Pendo agent, so it
can run on GitHub Pages without a live server. Records still reset on refresh,
and the demo visitor still rotates. GitHub Pages does not host server functions
or private authentication; do not add real customer information to this demo.
The deployed website is normally public, even if its source repository is private.

1. In Lovable, open **Project settings → Git** and connect GitHub. Lovable creates
   a new repository and syncs the code; it cannot connect an existing repository.
2. In that GitHub repository, open **Settings → Pages** and select
   **GitHub Actions** under **Build and deployment → Source**. Your GitHub plan
   must support Pages for the repository's visibility.
3. Open **Actions → Deploy CRM to GitHub Pages → Run workflow**. Choose the
   branch synced with Lovable, then run it. The workflow tests the CRM, generates
   HTML for all five pages, and deploys only the static files in `dist/client`.
4. Open the website URL shown by the deployment or under **Settings → Pages**.
   Test `/contacts`, `/deals`, `/tasks`, and `/settings`, including refreshes.
5. Confirm Pendo is **Agent ready** in Demo settings. If your Pendo application
   restricts domains, allow your new GitHub Pages hostname in Pendo. Check
   visitor metadata and collected events in your Pendo account.

The workflow reads the site's path from GitHub Pages, so repository websites
such as `https://your-account.github.io/your-repository/` and root/custom-domain
websites work without hardcoding a repository name. No Pendo private key or
additional deployment secret is needed; the browser key is intentionally public.

Publishing updates is manual: after Lovable syncs your changes, run the workflow
again. Lovable's Publish button is a separate hosting option and does not update
GitHub Pages.

For local static generation:

```sh
VITE_PAGES_BASE_PATH=/your-repository bun run build:pages
```

Upload `dist/client` only, never the generated server output. The GitHub Actions
run is the final verification of static generation and the live Pages URL.
