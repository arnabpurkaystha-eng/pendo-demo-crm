import { createFileRoute } from "@tanstack/react-router";
import { Dashboard } from "@/components/crm/dashboard";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Overview — Folia CRM" },
      {
        name: "description",
        content:
          "Your Folia CRM demo pipeline, customer relationships, and next moves at a glance.",
      },
      { property: "og:title", content: "Overview — Folia CRM" },
      {
        property: "og:description",
        content: "Explore fictional deals, contacts, and follow-ups in a Pendo-ready CRM.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});
