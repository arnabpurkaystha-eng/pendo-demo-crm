export const stages = ["Lead", "Qualified", "Proposal", "Negotiation", "Won"] as const;
export type Stage = (typeof stages)[number];
export type Contact = {
  id: string;
  name: string;
  email: string;
  company: string;
  title: string;
  status: "Active" | "Lead";
};
export type Deal = {
  id: string;
  name: string;
  company: string;
  contactId: string;
  amount: number;
  stage: Stage;
  closeDate: string;
};
export type Task = { id: string; title: string; company: string; due: string; done: boolean };
export const money = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
export function seedContacts(): Contact[] {
  return [
    {
      id: "c1",
      name: "Olivia Rhye",
      email: "olivia@example.com",
      company: "Acme Studio",
      title: "Head of Operations",
      status: "Active",
    },
    {
      id: "c2",
      name: "Phoenix Baker",
      email: "phoenix@example.com",
      company: "Layers",
      title: "Co-founder",
      status: "Active",
    },
    {
      id: "c3",
      name: "Lana Steiner",
      email: "lana@example.com",
      company: "Sisyphus",
      title: "Product Director",
      status: "Lead",
    },
    {
      id: "c4",
      name: "Demi Wilkinson",
      email: "demi@example.com",
      company: "Catalog",
      title: "VP of Sales",
      status: "Active",
    },
    {
      id: "c5",
      name: "Drew Cano",
      email: "drew@example.com",
      company: "Circooles",
      title: "Founder",
      status: "Lead",
    },
    {
      id: "c6",
      name: "Natali Craig",
      email: "natali@example.com",
      company: "Quotient",
      title: "Customer Success Lead",
      status: "Active",
    },
  ];
}
export function seedDeals(): Deal[] {
  return [
    {
      id: "d1",
      name: "Enterprise workspace",
      company: "Acme Studio",
      contactId: "c1",
      amount: 24500,
      stage: "Negotiation",
      closeDate: "2026-12-21",
    },
    {
      id: "d2",
      name: "Annual team plan",
      company: "Layers",
      contactId: "c2",
      amount: 18000,
      stage: "Proposal",
      closeDate: "2026-12-23",
    },
    {
      id: "d3",
      name: "Platform expansion",
      company: "Sisyphus",
      contactId: "c3",
      amount: 32000,
      stage: "Qualified",
      closeDate: "2027-01-05",
    },
    {
      id: "d4",
      name: "Growth partnership",
      company: "Catalog",
      contactId: "c4",
      amount: 12500,
      stage: "Won",
      closeDate: "2026-12-12",
    },
    {
      id: "d5",
      name: "Starter workspace",
      company: "Circooles",
      contactId: "c5",
      amount: 8500,
      stage: "Lead",
      closeDate: "2027-01-10",
    },
    {
      id: "d6",
      name: "Team onboarding",
      company: "Quotient",
      contactId: "c6",
      amount: 15000,
      stage: "Proposal",
      closeDate: "2026-12-28",
    },
    {
      id: "d7",
      name: "Regional rollout",
      company: "Acme Studio",
      contactId: "c1",
      amount: 22000,
      stage: "Qualified",
      closeDate: "2027-01-15",
    },
    {
      id: "d8",
      name: "Workspace renewal",
      company: "Layers",
      contactId: "c2",
      amount: 19000,
      stage: "Won",
      closeDate: "2026-12-10",
    },
  ];
}
export function seedTasks(): Task[] {
  return [
    {
      id: "t1",
      title: "Follow up on enterprise proposal",
      company: "Acme Studio",
      due: "2026-12-14",
      done: false,
    },
    {
      id: "t2",
      title: "Send pricing to Phoenix",
      company: "Layers",
      due: "2026-12-14",
      done: false,
    },
    {
      id: "t3",
      title: "Schedule a discovery call",
      company: "Sisyphus",
      due: "2026-12-15",
      done: false,
    },
    {
      id: "t4",
      title: "Share onboarding checklist",
      company: "Catalog",
      due: "2026-12-16",
      done: true,
    },
  ];
}
