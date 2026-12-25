import type { ApiLookup, ApiMember, ParameterMode } from "./check";
import { isObsolete } from "./obsolete";
import type { Pages } from "./pages";
import type { DataStore } from "./store";
import type { SearchDocument } from "./types";
import { asRecord, eventOf, getString, isEventHandler, loadJson } from "./util";

/** Adds to the list kept under `key`. */
function append<T>(lists: Map<string, T[]>, key: string, value: T): void {
  const list = lists.get(key);
  if (list) {
    list.push(value);
  } else {
    lists.set(key, [value]);
  }
}

/** The documentation as the code checker sees it. */
export function buildApiLookup(store: DataStore, pages: Pages): ApiLookup {
  const catalog = store.catalog();
  const docsets = catalog.docsets();
  const page = (id: string): SearchDocument | undefined => store.page(id)?.doc;
  const outdated = (owner: string): boolean => isObsolete(getString(page(owner)?.summary));

  const allInterfaces = docsets.flatMap((docset) => catalog.interfaceNames(docset));
  const interfaceNames = allInterfaces.filter((name) => !isEventHandler(name));
  const eventHandlers = allInterfaces.filter(isEventHandler);
  const enumNames = docsets.flatMap((docset) => catalog.enumNames(docset));

  const locate = (name: string): { docset: string; name: string } | undefined => {
    for (const docset of docsets) {
      const found = catalog.findInterface(docset, name);
      if (found) {
        return { docset, name: found.name };
      }
    }
    return undefined;
  };
  const interfaceName = (name: string): string | undefined => locate(name)?.name;
  const memberNames = (name: string): string[] => {
    const found = locate(name);
    return found ? catalog.memberNames(found.docset, found.name) : [];
  };

  /** What members return according to their description, where the signature only says System.Object. */
  const described = new Map<string, string[]>();
  for (const [name, { returns = [] }] of Object.entries(store.usages())) {
    if (interfaceName(name) === name) {
      returns.forEach((id) => append(described, id, name));
    }
  }

  const enumMembers = store.enumMembers();
  const constants = new Map<string, Array<{ enum: string; member: string }>>();
  for (const [name, values] of Object.entries(enumMembers)) {
    Object.keys(values).forEach((member) => append(constants, member.toLowerCase(), { enum: name, member }));
  }
  const constantNames = Array.from(constants.values(), ([first]) => first?.member ?? "");

  const events = new Map<string, string[]>();
  for (const handler of eventHandlers) {
    const { source, event } = eventOf(handler) ?? {};
    if (source && event) {
      append(events, event.toLowerCase(), source);
    }
  }

  const status = (id: string): { obsolete: boolean; supersededBy: string[] } => {
    const { obsolete = false, superseded_by: supersededBy = [] } = pages.status(page(id));
    return { obsolete, supersededBy };
  };

  const readMember = (owner: string, name: string): ApiMember | undefined => {
    const docset = locate(owner)?.docset;
    const found = docset === undefined ? null : catalog.findMember(docset, owner, name);
    const file = docset !== undefined && found && store.pagePath(docset, found.file, "json");
    if (!found || !file) {
      return undefined;
    }
    const id = `${found.interface}.${found.member}`;
    const { frontmatter, parameters, signature } = asRecord(loadJson(file));
    const { type, returns, since_version: since } = asRecord(frontmatter);
    const possible = described.get(id) ?? [];
    return {
      id,
      name: found.member,
      isProperty: type === "property",
      parameters: (Array.isArray(parameters) ? parameters : []).map((parameter): ParameterMode => {
        const mode = new RegExp(`\\b(ref|out) \\S+ ${getString(asRecord(parameter).name)}\\s*[,)\\]]`).exec(getString(signature))?.[1];
        return mode === "ref" || mode === "out" ? mode : "in";
      }),
      ...status(id),
      since: typeof since === "string" && since !== "unknown" ? since : undefined,
      returns: /^(?:System\.|void\b)/.test(getString(returns)) ? undefined : interfaceName(getString(returns)),
      describedReturns: possible.length === 1 ? possible[0] : undefined,
    };
  };
  const members = new Map<string, ApiMember | undefined>();

  return {
    interface: interfaceName,
    interfaceStatus: status,
    member: (owner, name) => {
      const key = `${owner}.${name}`.toLowerCase();
      if (!members.has(key)) {
        members.set(key, readMember(owner, name));
      }
      return members.get(key);
    },
    memberNames,
    interfaceNames: () => interfaceNames,
    declaredOn: (name) =>
      docsets
        .flatMap((docset) => catalog.interfacesWithMember(docset, name))
        .filter((owner) => !isEventHandler(owner))
        .sort(
          (left, right) =>
            Number(outdated(left)) - Number(outdated(right)) || memberNames(right).length - memberNames(left).length,
        ),
    eventSources: (name) => events.get(name.toLowerCase()) ?? [],
    eventHandlers: () => eventHandlers,
    enumeration: (name) => docsets.map((docset) => catalog.findEnum(docset, name)?.name).find(Boolean),
    enumNames: () => enumNames,
    enumMembers: (name) => Object.keys(enumMembers[name] ?? {}),
    constant: (name) => constants.get(name.toLowerCase()) ?? [],
    constantNames: () => constantNames,
  };
}
