import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import {
  seedContacts,
  seedDeals,
  seedTasks,
  type Contact,
  type Deal,
  type Task,
  type Stage,
} from "@/lib/crm/data";
import { visitors, resolveDocumentVisitor, type Visitor } from "@/lib/crm/visitors";
import {
  connectPendo,
  sendCrmEvent,
  defaultPendoConfig,
  pendoConfigStorageKey,
  validConfig,
  type PendoConfig,
  type PendoStatus,
} from "@/lib/crm/pendo";
import { toast } from "sonner";
type Activity = { id: string; text: string; kind: "deal" | "contact" | "task"; time: string };
function useCrmState() {
  const [contacts, setContacts] = useState(seedContacts);
  const [deals, setDeals] = useState(seedDeals);
  const [tasks, setTasks] = useState(seedTasks);
  const [visitor, setVisitor] = useState<Visitor | null>(null);
  const [storageAvailable, setStorageAvailable] = useState(true);
  const [config, setConfig] = useState<PendoConfig>(defaultPendoConfig);
  const [pendoStatus, setPendoStatus] = useState<PendoStatus>("Loading agent");
  const [pendoError, setPendoError] = useState("");
  const [activities, setActivities] = useState<Activity[]>([
    { id: "a1", text: "Catalog deal moved to Won", kind: "deal", time: "12 minutes ago" },
    { id: "a2", text: "Olivia Rhye added to contacts", kind: "contact", time: "38 minutes ago" },
    { id: "a3", text: "Onboarding checklist completed", kind: "task", time: "1 hour ago" },
  ]);
  useEffect(() => {
    let result;
    try {
      result = resolveDocumentVisitor(window.sessionStorage);
    } catch {
      result = { visitor: visitors[0], storageAvailable: false };
    }
    setVisitor(result.visitor);
    setStorageAvailable(result.storageAvailable);
    try {
      const raw = localStorage.getItem(pendoConfigStorageKey);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (
          parsed &&
          typeof parsed === "object" &&
          "key" in parsed &&
          "host" in parsed &&
          typeof parsed.key === "string" &&
          typeof parsed.host === "string"
        ) {
          if (validConfig({ key: parsed.key, host: parsed.host }))
            setConfig({ key: parsed.key, host: parsed.host });
        }
      }
    } catch {
      /* Use the supplied public configuration when storage is unavailable. */
    }
  }, []);
  useEffect(() => {
    if (!config || !visitor) return;
    let active = true;
    setPendoStatus("Loading agent");
    setPendoError("");
    connectPendo(config, visitor)
      .then(() => {
        if (active) setPendoStatus("Agent ready");
      })
      .catch((error: unknown) => {
        if (active) {
          setPendoStatus("Agent blocked");
          setPendoError(error instanceof Error ? error.message : "Pendo could not load.");
        }
      });
    return () => {
      active = false;
    };
  }, [config, visitor]);
  const log = (text: string, kind: Activity["kind"]) =>
    setActivities((prev) =>
      [{ id: crypto.randomUUID(), text, kind, time: "Just now" }, ...prev].slice(0, 12),
    );
  const saveContact = (data: Omit<Contact, "id">, id?: string) => {
    const record = { ...data, id: id ?? crypto.randomUUID() };
    setContacts((prev) => (id ? prev.map((c) => (c.id === id ? record : c)) : [...prev, record]));
    sendCrmEvent(id ? "contact_updated" : "contact_created");
    log(`${data.name} ${id ? "updated" : "added to contacts"}`, "contact");
    toast.success(id ? "Contact updated" : "Contact created");
  };
  const saveDeal = (data: Omit<Deal, "id">, id?: string) => {
    const record = { ...data, id: id ?? crypto.randomUUID() };
    setDeals((prev) => (id ? prev.map((d) => (d.id === id ? record : d)) : [...prev, record]));
    sendCrmEvent(id ? "deal_updated" : "deal_created", { stage: data.stage });
    log(`${data.company}: ${data.name} ${id ? "updated" : "created"}`, "deal");
    toast.success(id ? "Deal updated" : "Deal created");
  };
  const moveDeal = (id: string, stage: Stage) => {
    const deal = deals.find((d) => d.id === id);
    if (!deal || deal.stage === stage) return;
    setDeals((prev) => prev.map((d) => (d.id === id ? { ...d, stage } : d)));
    sendCrmEvent("deal_stage_changed", { from: deal.stage, to: stage });
    log(`${deal.company} deal moved to ${stage}`, "deal");
    toast.success(`Deal moved to ${stage}`);
  };
  const addTask = (data: Omit<Task, "id" | "done">) => {
    setTasks((prev) => [...prev, { ...data, id: crypto.randomUUID(), done: false }]);
    sendCrmEvent("task_created");
    log(`${data.title} added`, "task");
    toast.success("Task created");
  };
  const toggleTask = (id: string) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
    if (!task.done) {
      sendCrmEvent("task_completed");
      log(`${task.title} completed`, "task");
      toast.success("Task completed");
    }
  };
  const selectVisitor = (id: string) => {
    const next = visitors.find((v) => v.id === id);
    if (!next) return;
    setVisitor(next);
    try {
      sessionStorage.setItem("crm-visitor-position", String(visitors.indexOf(next)));
    } catch {
      setStorageAvailable(false);
    }
  };
  const saveConfig = (next: PendoConfig) => {
    setConfig(next);
    try {
      localStorage.setItem(pendoConfigStorageKey, JSON.stringify(next));
    } catch {
      toast.warning("Configuration will not be retained after refresh.");
    }
  };
  const reset = () => {
    setContacts(seedContacts());
    setDeals(seedDeals());
    setTasks(seedTasks());
    setActivities([]);
    toast.success("Sample records restored");
  };
  return {
    contacts,
    deals,
    tasks,
    visitor,
    storageAvailable,
    activities,
    config,
    pendoStatus,
    pendoError,
    saveContact,
    saveDeal,
    moveDeal,
    addTask,
    toggleTask,
    selectVisitor,
    saveConfig,
    reset,
  };
}
const CrmContext = createContext<ReturnType<typeof useCrmState> | null>(null);
export function CrmProvider({ children }: { children: ReactNode }) {
  const state = useCrmState();
  return <CrmContext.Provider value={state}>{children}</CrmContext.Provider>;
}
export function useCrm() {
  const context = useContext(CrmContext);
  if (!context) throw new Error("CRM provider is required");
  return context;
}
