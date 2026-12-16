import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { CrmProvider, useCrm } from "./crm-context";
import { connectPendo, defaultPendoConfig, sendCrmEvent } from "@/lib/crm/pendo";
vi.mock("@/lib/crm/pendo", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/crm/pendo")>()),
  sendCrmEvent: vi.fn(),
  connectPendo: vi.fn().mockResolvedValue(undefined),
}));
describe("completed CRM actions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });
  it("automatically connects using the supplied snippet without saved settings", async () => {
    localStorage.setItem(
      "crm-pendo-public-config",
      JSON.stringify({ key: "old-demo-key", host: "https://cdn.pendo.io" }),
    );
    const { result } = renderHook(() => useCrm(), { wrapper: CrmProvider });
    await waitFor(() => expect(result.current.pendoStatus).toBe("Agent ready"));
    expect(connectPendo).toHaveBeenCalledWith(defaultPendoConfig, result.current.visitor);
    expect(result.current.config.key).toBe("1c9765d3-1cfd-4808-9ac5-77044448877c");
  });
  it("creates a contact and tracks only the completed action", async () => {
    const { result } = renderHook(() => useCrm(), { wrapper: CrmProvider });
    await waitFor(() => expect(result.current.pendoStatus).toBe("Agent ready"));
    act(() =>
      result.current.saveContact({
        name: "Test Person",
        email: "test@example.com",
        company: "Test Co",
        title: "Manager",
        status: "Lead",
      }),
    );
    expect(result.current.contacts.at(-1)?.name).toBe("Test Person");
    expect(sendCrmEvent).toHaveBeenCalledExactlyOnceWith("contact_created");
  });
  it("ignores unchanged deal stages and tracks actual changes", async () => {
    const { result } = renderHook(() => useCrm(), { wrapper: CrmProvider });
    await waitFor(() => expect(result.current.pendoStatus).toBe("Agent ready"));
    act(() => result.current.moveDeal("d5", "Lead"));
    expect(sendCrmEvent).not.toHaveBeenCalled();
    act(() => result.current.moveDeal("d5", "Qualified"));
    expect(result.current.deals.find((d) => d.id === "d5")?.stage).toBe("Qualified");
    expect(sendCrmEvent).toHaveBeenCalledExactlyOnceWith("deal_stage_changed", {
      from: "Lead",
      to: "Qualified",
    });
  });
  it("tracks completion but not reopening a task", async () => {
    const { result } = renderHook(() => useCrm(), { wrapper: CrmProvider });
    await waitFor(() => expect(result.current.pendoStatus).toBe("Agent ready"));
    act(() => result.current.toggleTask("t1"));
    expect(result.current.tasks.find((t) => t.id === "t1")?.done).toBe(true);
    expect(sendCrmEvent).toHaveBeenCalledExactlyOnceWith("task_completed");
    act(() => result.current.toggleTask("t1"));
    expect(result.current.tasks.find((t) => t.id === "t1")?.done).toBe(false);
    expect(sendCrmEvent).toHaveBeenCalledTimes(1);
  });
  it("restores sample data without emitting completion events", async () => {
    const { result } = renderHook(() => useCrm(), { wrapper: CrmProvider });
    await waitFor(() => expect(result.current.pendoStatus).toBe("Agent ready"));
    act(() =>
      result.current.addTask({ title: "Extra task", company: "Test Co", due: "2026-12-14" }),
    );
    vi.mocked(sendCrmEvent).mockClear();
    act(() => result.current.reset());
    expect(result.current.tasks).toHaveLength(4);
    expect(result.current.contacts).toHaveLength(6);
    expect(result.current.deals).toHaveLength(8);
    expect(sendCrmEvent).not.toHaveBeenCalled();
  });
});
