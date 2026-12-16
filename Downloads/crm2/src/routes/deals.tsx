import { createFileRoute } from "@tanstack/react-router";
import { DealsPage } from "@/components/crm/deals-page";
export const Route = createFileRoute("/deals")({
  head: () => ({
    meta: [
      { title: "Deals — Folia CRM" },
      {
        name: "description",
        content:
          "Explore your Folia CRM sales pipeline and move fictional opportunities through each stage.",
      },
      { property: "og:title", content: "Deals — Folia CRM" },
      {
        property: "og:description",
        content:
          "Explore your Folia CRM sales pipeline and move fictional opportunities through each stage.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DealsPage,
});
