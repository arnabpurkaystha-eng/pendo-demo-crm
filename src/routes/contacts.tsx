import { createFileRoute } from "@tanstack/react-router";
import { ContactsPage } from "@/components/crm/contacts-page";
export const Route = createFileRoute("/contacts")({
  head: () => ({
    meta: [
      { title: "Contacts — Folia CRM" },
      {
        name: "description",
        content:
          "Manage fictional customer relationships and explore Pendo-ready contact workflows.",
      },
      { property: "og:title", content: "Contacts — Folia CRM" },
      {
        property: "og:description",
        content:
          "Manage fictional customer relationships and explore Pendo-ready contact workflows.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactsPage,
});
