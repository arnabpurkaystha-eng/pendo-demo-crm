// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import type { ConfigEnv } from "vite";
import { pagesBasePath, staticCrmPaths } from "./src/lib/github-pages";

export default (env: ConfigEnv) =>
  defineConfig({
    ...(env.mode === "github-pages"
      ? {
          vite: { base: pagesBasePath(process.env["VITE_PAGES_BASE_PATH"]) },
          // Prerender's preview shim needs a fetch handler, not a Node listener.
          // GitHub Pages receives only dist/client; this server is never deployed.
          nitro: { preset: "cloudflare-module", output: { publicDir: "dist/client" } },
        }
      : {}),
    tanstackStart: {
      // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
      // nitro/vite builds from this
      server: { entry: "server" },
      ...(env.mode === "github-pages"
        ? {
            router: { basepath: pagesBasePath(process.env["VITE_PAGES_BASE_PATH"]) },
            pages: staticCrmPaths.map((path) => ({ path })),
            prerender: {
              enabled: true,
              autoStaticPathsDiscovery: false,
              crawlLinks: false,
              failOnError: true,
              concurrency: 2,
            },
          }
        : {}),
    },
  })(env);
