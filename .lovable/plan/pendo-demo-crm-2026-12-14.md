# Pendo Demo CRM

## Goal
Build a working CRM playground with fictional customers so you can test Pendo page tracking, feature clicks, onboarding guides, and surveys without using real customer data.

## Website experience
- **Dashboard:** sample pipeline totals, upcoming tasks, and recent activity.
- **Contacts:** searchable customer list, contact details, and working create/edit forms.
- **Deals:** a pipeline board with editable deals and stage changes.
- **Tasks:** create follow-ups and mark them complete.
- **Demo settings:** show the current fictional visitor/account persona, allow manual switching, and reset the CRM sample records. Persona switching is a testing control, not a login system.
- **Visitors on refresh:** use a fixed array of fictional users. Every full page refresh selects the next user, wrapping back to the first after the last. Moving between CRM pages keeps the current user. Show the selected user's name and avatar in the CRM.

Use a compact sidebar, bright neutral surfaces, charcoal text, teal actions, and distinct status colors. Include fictional profile avatars, readable tables, and layouts suited to desktop and mobile. Open directly on the CRM dashboard, not a marketing page.

## Pendo integration
- Prepare a single shared installation of Pendo's browser agent, initialized with fictional visitor and account IDs and safe demo metadata.
- Use the uploaded HTML as an installation reference: it loads the Pendo agent and calls `pendo.initialize` with visitor ID, role, and account ID. Adapt that pattern into React rather than copying the HTML page or its compiled application scripts.
- Replace the example's random, date-based visitor generation with the agreed fixed user array and guaranteed next-user rotation on refresh. Keep each user's ID, role, and account consistent across repeat visits; demo roles are metadata, not access permissions.
- Provide a setup field for your Pendo **public web application key**, using the hosting region from your installation instructions; never request a private integration key.
- Do not automatically reuse the application key found in the uploaded example: use your own Pendo web application configuration, or reuse that key only after you confirm it belongs to the intended demo application.
- Until you supply that configuration, keep the CRM fully usable and clearly show that Pendo is not connected. Do not report simulated analytics as real Pendo results.
- Give important controls stable identifiers for Pendo feature tagging and guide targeting.
- Track meaningful completed actions such as creating a contact, creating a deal, changing its stage, and completing a task. Avoid sending form contents or personal information.
- Support demo persona changes without duplicate agent installation or unintended repeated initialization. Initialize Pendo only after the refresh-selected visitor is resolved, using that user's stable visitor ID and associated account ID.
- Create and publish guides and surveys in your Pendo account; the CRM supplies the pages and controls they can target. Available Pendo features depend on your subscription.

## Scope and dependencies
- First version uses fictional records held in the current browser session. Changes are not shared across users and reset on a page reload; no database or CRM sign-in is included.
- No real Pendo company warehouse data, billing, email delivery, or embedded Pendo reporting is included.
- A Pendo account and its public installation configuration are required to activate live tracking. The website can be built before those are supplied.
- Resetting the CRM does not delete events already sent to Pendo.

## Technical approach
- Build the interface with React components within the existing TanStack Start project; use separate pages for dashboard, contacts, deals, tasks, and demo settings, with a shared CRM shell.
- Define semantic design tokens in the global stylesheet and use the project's design-system controls.
- Keep demo state in a shared React provider and isolate Pendo loading, identification, and event calls in a browser-only integration module.
- Store only the visitor rotation position in browser session storage so refresh advances to the next user within the same tab. Resolve it after hydration, once per document load, not on navigation or repeated React effect execution. CRM record changes remain temporary; if browser storage is unavailable, keep the CRM usable and report that refresh rotation cannot be retained.
- Set unique page titles, descriptions, and social metadata for each content page.
- Record the structure in the project's architecture instructions during implementation.

## Verification
- Exercise the complete journey: create a contact, create an associated deal, move its stage, and complete a follow-up task; confirm each result in the CRM.
- Test reset behavior and event emission only after successful actions, including safe operation when Pendo is unconfigured or blocked.
- Add tests for visitor cycling and wraparound, keeping visitor IDs stable, and avoiding double advancement. Verify in the browser that refresh changes the displayed visitor and CRM navigation does not.
- Check desktop/mobile layouts and browser errors.
- With your actual Pendo configuration, verify agent loading and visitor identity, then confirm collected activity in your Pendo account. Until that confirmation is available, describe live tracking as unverified.