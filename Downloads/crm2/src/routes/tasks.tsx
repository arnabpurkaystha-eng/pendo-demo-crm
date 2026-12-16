import { createFileRoute } from "@tanstack/react-router";
import { TasksPage } from "@/components/crm/tasks-page";
export const Route = createFileRoute("/tasks")({
  head: () => ({
    meta: [
      { title: "Tasks — Folia CRM" },
      {
        name: "description",
        content:
          "Manage fictional follow-ups and complete the next steps in your Folia CRM workspace.",
      },
      { property: "og:title", content: "Tasks — Folia CRM" },
      {
        property: "og:description",
        content:
          "Manage fictional follow-ups and complete the next steps in your Folia CRM workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TasksPage,
});
