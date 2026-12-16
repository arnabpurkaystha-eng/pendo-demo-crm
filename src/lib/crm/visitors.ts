export const visitors = [
  {
    id: "demo-michael",
    name: "Michael Chen",
    role: "admin",
    accountId: "demo-acme",
    account: "Acme Studio",
    initials: "MC",
    department: "Sales Operations",
    hireCohort: "Experienced Hire 2024",
    planLevel: "Enterprise",
    region: "North America",
  },
  {
    id: "demo-jessica",
    name: "Jessica Miller",
    role: "user",
    accountId: "demo-layers",
    account: "Layers",
    initials: "JM",
    department: "Sales",
    hireCohort: "New Hire 2026",
    planLevel: "Professional",
    region: "Europe",
  },
  {
    id: "demo-ashley",
    name: "Ashley Wilson",
    role: "user",
    accountId: "demo-catalog",
    account: "Catalog",
    initials: "AW",
    department: "Customer Success",
    hireCohort: "New Hire 2025",
    planLevel: "Growth",
    region: "Asia Pacific",
  },
  {
    id: "demo-daniel",
    name: "Daniel Kim",
    role: "read-only",
    accountId: "demo-acme",
    account: "Acme Studio",
    initials: "DK",
    department: "Finance",
    hireCohort: "Experienced Hire 2023",
    planLevel: "Enterprise",
    region: "North America",
  },
] as const;
export type Visitor = { [Field in keyof (typeof visitors)[number]]: string };
export function nextVisitorIndex(previous: string | null): number {
  const parsed = previous === null ? -1 : Number(previous);
  return Number.isInteger(parsed) && parsed >= -1 && parsed < visitors.length
    ? (parsed + 1) % visitors.length
    : 0;
}
export function createVisitorResolver() {
  let resolved: { visitor: Visitor; storageAvailable: boolean } | undefined;
  return (storage: Pick<Storage, "getItem" | "setItem">) => {
    if (resolved) return resolved;
    try {
      const index = nextVisitorIndex(storage.getItem("crm-visitor-position"));
      storage.setItem("crm-visitor-position", String(index));
      resolved = { visitor: visitors[index] ?? visitors[0], storageAvailable: true };
    } catch {
      resolved = { visitor: visitors[0], storageAvailable: false };
    }
    return resolved;
  };
}
export const resolveDocumentVisitor = createVisitorResolver();
