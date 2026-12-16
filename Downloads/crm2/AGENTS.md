<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

## CRM architecture

- Keep CRM pages as TanStack file routes and share the shell and in-memory state through a root React provider, so navigation preserves fictional records and visitor identity.
- Resolve demo visitor rotation after hydration once per document using session storage; stable fictional IDs make repeated Pendo visits comparable without introducing authentication.
- Load and initialize the Pendo browser agent through the isolated CRM integration module; only validated public configuration and non-personal action metadata may reach the agent.
- Default to the supplied public Pendo browser configuration and scope saved overrides to that installation, so stale settings cannot suppress a newly supplied snippet.
- Derive Pendo visitor and account metadata from the selected fictional visitor profile, keeping shared account attributes consistent, so refresh rotation and manual selection send matching metadata rather than installation-wide defaults.
- Keep GitHub Pages deployment in an explicit build mode with all CRM routes prerendered and the Pages-provided base path; upload only static client output through a manual workflow so normal Lovable hosting stays unchanged and syncing code alone never publishes the demo.
- Use a fetch-compatible Nitro preset for Pages generation and preserve incoming trailing slashes, so the prerender preview can render every static directory without listener errors or slash redirects.
