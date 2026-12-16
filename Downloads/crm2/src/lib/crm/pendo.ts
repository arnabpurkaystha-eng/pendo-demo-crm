import type { Visitor } from "./visitors";
export type PendoConfig = { key: string; host: string };
// Public browser application key from the supplied Pendo installation snippet.
export const defaultPendoConfig: PendoConfig = {
  key: "1c9765d3-1cfd-4808-9ac5-77044448877c",
  host: "https://cdn.pendo.io",
};
export const pendoConfigStorageKey = `crm-pendo-public-config:${defaultPendoConfig.key}`;
export type PendoStatus = "Not configured" | "Loading agent" | "Agent ready" | "Agent blocked";
type Agent = {
  initialize: (data: unknown) => void;
  identify: (data: unknown) => void;
  track: (event: string, data: unknown) => void;
  updateOptions?: (data: unknown) => void;
  pageLoad?: (data?: unknown) => void;
  isReady?: () => boolean;
  _q?: unknown[][];
};
declare global {
  interface Window {
    pendo?: Agent;
  }
}
export function validConfig(config: PendoConfig): boolean {
  try {
    const url = new URL(config.host);
    return (
      /^[a-zA-Z0-9-]{10,100}$/.test(config.key) &&
      url.protocol === "https:" &&
      (url.hostname === "pendo.io" || url.hostname.endsWith(".pendo.io")) &&
      !url.username &&
      !url.password &&
      !url.port &&
      url.pathname === "/" &&
      !url.search &&
      !url.hash
    );
  } catch {
    return false;
  }
}
export function identity(visitor: Visitor) {
  return {
    visitor: {
      id: visitor.id,
      name: visitor.name,
      role: visitor.role,
      department: visitor.department,
      hireCohort: visitor.hireCohort,
      demo: true,
    },
    account: {
      id: visitor.accountId,
      name: visitor.account,
      planLevel: visitor.planLevel,
      region: visitor.region,
      demo: true,
    },
  };
}
let installed: string | undefined;
let initialized = false;
let lastIdentity: string | undefined;
let installing: Promise<void> | undefined;
export async function connectPendo(config: PendoConfig, visitor: Visitor) {
  if (!validConfig(config)) throw new Error("Enter a valid public web key and Pendo HTTPS host.");
  const source = `${new URL(config.host).origin}/agent/static/${config.key}/pendo.js`;
  if (installed && installed !== source)
    throw new Error("Reload the page before changing the Pendo application.");
  if (!installed) {
    installed = source;
    const queue: unknown[][] = [];
    const queued =
      (method: string) =>
      (...args: unknown[]) => {
        queue[method === "initialize" ? "unshift" : "push"]([method, ...args]);
      };
    window.pendo = window.pendo ?? {
      _q: queue,
      initialize: queued("initialize"),
      identify: queued("identify"),
      track: queued("track"),
      updateOptions: queued("updateOptions"),
      pageLoad: queued("pageLoad"),
    };
    installing = new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = source;
      script.async = true;
      script.id = "crm-pendo-agent";
      let settled = false;
      const timer = window.setTimeout(() => {
        settled = true;
        reject(new Error("Pendo agent did not become ready."));
      }, 15000);
      script.onerror = () => {
        settled = true;
        window.clearTimeout(timer);
        reject(new Error("Pendo agent was blocked or could not load."));
      };
      script.onload = () => {
        const check = () => {
          if (settled) return;
          if (window.pendo?.isReady?.()) {
            settled = true;
            window.clearTimeout(timer);
            resolve();
          } else window.setTimeout(check, 300);
        };
        check();
      };
      document.head.appendChild(script);
    });
  }
  if (!initialized) {
    window.pendo?.initialize(identity(visitor));
    initialized = true;
    lastIdentity = visitor.id;
  } else if (lastIdentity !== visitor.id) {
    window.pendo?.identify(identity(visitor));
    lastIdentity = visitor.id;
  }
  await installing;
}
export type CrmEvent =
  | "contact_created"
  | "contact_updated"
  | "deal_created"
  | "deal_updated"
  | "deal_stage_changed"
  | "task_created"
  | "task_completed";
export function sendCrmEvent(
  event: CrmEvent,
  props: Record<string, string | number | boolean> = {},
) {
  if (typeof window === "undefined" || !initialized) return;
  window.pendo?.track(event, { demo: true, ...props });
}
