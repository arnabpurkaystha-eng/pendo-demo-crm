import { describe, expect, it } from "vitest";
import { createVisitorResolver, nextVisitorIndex, visitors } from "./visitors";
describe("refresh visitor rules", () => {
  it("selects the first visitor for a fresh tab", () => {
    expect(nextVisitorIndex(null)).toBe(0);
  });
  it("changes to the next user every refresh and wraps after the last", () => {
    expect(nextVisitorIndex("0")).toBe(1);
    expect(nextVisitorIndex("1")).toBe(2);
    expect(nextVisitorIndex("2")).toBe(3);
    expect(nextVisitorIndex("3")).toBe(0);
  });
  it("resolves only once per document, so repeated effects and navigation do not advance", () => {
    const storage = new Map<string, string>();
    const api = {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => {
        storage.set(key, value);
      },
    };
    const firstDocument = createVisitorResolver();
    expect(firstDocument(api).visitor.id).toBe("demo-michael");
    expect(firstDocument(api).visitor.id).toBe("demo-michael");
    expect(storage.get("crm-visitor-position")).toBe("0");
    expect(createVisitorResolver()(api).visitor.id).toBe("demo-jessica");
  });
  it("keeps visitor IDs unique and stable across complete cycles", () => {
    expect(new Set(visitors.map((v) => v.id)).size).toBe(4);
    expect(visitors[nextVisitorIndex("3")]?.id).toBe("demo-michael");
    expect(visitors[0].accountId).toBe("demo-acme");
  });
  it("survives unavailable browser storage", () => {
    const resolve = createVisitorResolver();
    const storage = {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {},
    };
    expect(resolve(storage)).toEqual({ visitor: visitors[0], storageAvailable: false });
  });
  it("recovers safely from invalid rotation positions", () => {
    expect(nextVisitorIndex("NaN")).toBe(0);
    expect(nextVisitorIndex("999")).toBe(0);
    expect(nextVisitorIndex("1.5")).toBe(0);
  });
});
