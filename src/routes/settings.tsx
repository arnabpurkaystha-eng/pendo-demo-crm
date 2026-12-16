import { createFileRoute } from "@tanstack/react-router";
import { SettingsPage } from "@/components/crm/settings-page";
export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Demo Settings — Folia CRM" },
      {
        name: "description",
        content: "Configure Pendo and explore rotating fictional visitors in your Folia CRM demo.",
      },
      { property: "og:title", content: "Demo Settings — Folia CRM" },
      {
        property: "og:description",
        content: "Configure Pendo and explore rotating fictional visitors in your Folia CRM demo.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SettingsPage,
});
