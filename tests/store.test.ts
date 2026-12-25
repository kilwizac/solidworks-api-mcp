import path from "node:path";

import { describe, expect, it } from "vitest";

import { DataStore } from "../server/store";
import { isExamplePage, resolveDataRoot, stripNamespace } from "../server/util";
import { makeStore, temporaryRoot } from "./helpers";

describe("DataStore", () => {
  const store = makeStore([
    { id: "IFoo", summary: "Represents a foo." },
    { id: "IFoo.Bar", summary: "Does the bar thing.", categories: ["core"] },
    { id: "swFoo_e" },
    { id: "My Guide" },
  ]);

  it("finds pages by their id and the ways code writes it", () => {
    const bar = store.page("IFoo.Bar");
    expect(bar).toMatchObject({
      doc: { id: "IFoo.Bar" },
      path: path.join(store.root, "sldworksapi", "interfaces", "IFoo", "Bar.md"),
    });
    for (const id of ["ifoo.bar", " Foo.Bar ", "IFoo::Bar", "SldWorks.Foo.Bar"]) {
      expect(store.page(id), id).toEqual(bar);
    }
    expect(store.page("SwConst.swFoo")?.doc.id).toBe("swFoo_e");
    expect(store.page("my guide")?.doc.id).toBe("My Guide");
    expect(store.page("nope")).toBeNull();
  });

  it("finds the JSON twin of a page", () => {
    expect(store.pagePath("sldworksapi", "interfaces/IFoo/Bar.md", "json")).toBe(
      path.join(store.root, "json", "sldworksapi", "interfaces", "IFoo", "Bar.json"),
    );
  });

  it("never leads out of the data root", () => {
    for (const file of ["../../secret.md", "../..", ""]) {
      expect(store.pagePath("sldworksapi", file), file).toBeNull();
    }
    const documents = [{ id: "Escape", docset: "progguide", path: "../../secret.md" }];
    const escaping = new DataStore(temporaryRoot({ "_index.json": {}, "_search_index.json": { documents } }));
    expect(escaping.page("Escape")).toBeNull();
  });

  it("combines search filters", () => {
    const ids = (filters: Parameters<DataStore["search"]>[1]) => store.search("bar", filters).map(({ doc }) => doc.id);
    expect(ids({ docset: "sldworksapi", interfaceName: "ifoo", docType: "method", categories: ["core"] })).toEqual(["IFoo.Bar"]);
    expect(ids({ categories: ["core", "ui"] })).toEqual([]);
  });

  it("does without the derived indexes", () => {
    expect([store.usages(), store.guides(), store.enumMembers()]).toEqual([{}, {}, {}]);
    expect(store.searchExamples("bar")).toEqual([]);
  });
});

describe("helpers", () => {
  it("find the data in the repository unless told otherwise", () => {
    expect(resolveDataRoot(undefined)).toMatch(/solidworks-api$/);
    expect(resolveDataRoot("")).toBe(resolveDataRoot(null));
    expect(resolveDataRoot("somewhere")).toBe(path.resolve("somewhere"));
  });

  it("take the namespace off a name", () => {
    expect(stripNamespace("SolidWorks.Interop.sldworks.IFoo.Bar")).toBe("IFoo.Bar");
    expect(stripNamespace("SwConst.swFoo_e")).toBe("swFoo_e");
    expect(stripNamespace("SldWorks")).toBe("SldWorks");
  });

  it("tell example pages from links to the reference", () => {
    expect(isExamplePage("Get_Foo_Example_VB.htm")).toBe(true);
    for (const href of ["ms-xhelp:///?id=IFoo", "../sldworksapi/x.html", "#top", undefined]) {
      expect(isExamplePage(href), String(href)).toBe(false);
    }
  });
});
