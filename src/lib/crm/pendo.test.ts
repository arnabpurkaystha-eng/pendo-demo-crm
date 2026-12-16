import { afterEach, describe, expect, it, vi } from "vitest";
import { defaultPendoConfig, identity, validConfig } from "./pendo";
import { visitors } from "./visitors";
describe("Pendo integration safety", () => {
  it("uses the public agent configuration from the uploaded snippet", () => {
    expect(defaultPendoConfig).toEqual({
      key: "1c9765d3-1cfd-4808-9ac5-77044448877c",
      host: "https://cdn.pendo.io",
    });
    expect(validConfig(defaultPendoConfig)).toBe(true);
  });
  it("accepts public Pendo configuration and rejects unsafe hosts", () => {
    expect(validConfig({ key: "public-demo-key-123", host: "https://cdn.pendo.io" })).toBe(true);
    expect(validConfig({ key: "public-demo-key-123", host: "https://pendo.io.attacker.com" })).toBe(
      false,
    );
    expect(validConfig({ key: "public-demo-key-123", host: "http://cdn.pendo.io" })).toBe(false);
    expect(validConfig({ key: "bad/key", host: "https://cdn.pendo.io" })).toBe(false);
  });
  it("uses stable fictional visitor/account IDs, with no form content", () => {
    expect(identity(visitors[0])).toEqual({
      visitor: {
        id: "demo-michael",
        name: "Michael Chen",
        role: "admin",
        department: "Sales Operations",
        hireCohort: "Experienced Hire 2024",
        demo: true,
      },
      account: {
        id: "demo-acme",
        name: "Acme Studio",
        planLevel: "Enterprise",
        region: "North America",
        demo: true,
      },
    });
  });
  it.each(visitors)("reads all metadata from the selected profile: $id", (visitor) => {
    expect(identity(visitor)).toEqual({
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
    });
  });
  it("uses updated profile values instead of fixed metadata defaults", () => {
    const updated = {
      ...visitors[0],
      name: visitors[1].name,
      department: visitors[1].department,
      hireCohort: visitors[1].hireCohort,
      account: visitors[1].account,
      planLevel: visitors[1].planLevel,
      region: visitors[1].region,
    };
    expect(identity(updated).visitor).toMatchObject({
      name: "Jessica Miller",
      department: "Sales",
      hireCohort: "New Hire 2026",
    });
    expect(identity(updated).account).toMatchObject({
      name: "Layers",
      planLevel: "Professional",
      region: "Europe",
    });
  });
  it("keeps account metadata consistent for visitors sharing an account", () => {
    expect(identity(visitors[0]).account).toEqual(identity(visitors[3]).account);
  });
  it("loads one agent, initializes once, and identifies changed visitors", async () => {
    vi.resetModules();
    const pendo = await import("./pendo");
    const initialize = vi.fn(),
      identify = vi.fn(),
      track = vi.fn();
    window.pendo = { initialize, identify, track, isReady: () => true };
    const config = { key: "public-demo-key-123", host: "https://cdn.pendo.io" };
    const first = pendo.connectPendo(config, visitors[0]);
    const script = document.getElementById("crm-pendo-agent");
    if (!script) throw new Error("Agent missing");
    script.dispatchEvent(new Event("load"));
    await first;
    await pendo.connectPendo(config, visitors[0]);
    await pendo.connectPendo(config, visitors[1]);
    expect(document.querySelectorAll("#crm-pendo-agent").length).toBe(1);
    expect(initialize).toHaveBeenCalledTimes(1);
    expect(identify).toHaveBeenCalledExactlyOnceWith(identity(visitors[1]));
    pendo.sendCrmEvent("deal_stage_changed", { from: "Lead", to: "Qualified" });
    expect(track).toHaveBeenCalledExactlyOnceWith("deal_stage_changed", {
      demo: true,
      from: "Lead",
      to: "Qualified",
    });
  });
  afterEach(() => {
    delete window.pendo;
    document.getElementById("crm-pendo-agent")?.remove();
    vi.restoreAllMocks();
  });
});
