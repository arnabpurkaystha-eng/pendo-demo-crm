import { describe, expect, it } from "vitest";
import { pagesBasePath, staticCrmPaths } from "./github-pages";

describe("GitHub Pages hosting", () => {
  it("supports a repository website under its repository path", () => {
    expect(pagesBasePath("/folia-crm")).toBe("/folia-crm/");
    expect(pagesBasePath("/folia-crm/")).toBe("/folia-crm/");
  });
  it("supports a root website or a custom domain", () => {
    expect(pagesBasePath("")).toBe("/");
    expect(pagesBasePath("/")).toBe("/");
  });
  it("exports every CRM page for direct visits and refreshes", () => {
    expect(staticCrmPaths).toEqual(["/", "/contacts", "/deals", "/tasks", "/settings"]);
  });
});
