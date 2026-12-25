# SolidWorks API MCP Server

TypeScript [MCP](https://modelcontextprotocol.io) server that gives an AI assistant search and lookup access to the SolidWorks API documentation corpus in this repository: about 14,000 documented interfaces, methods, properties, enums and programming-guide examples.

## Features

- **Relevance-ranked search** over the whole corpus. Understands API names (`SelectByID2`, `IModelDocExtension.SelectByID2`), descriptions (`how do I create an extrusion feature`) and word variants. See [Search](#search).
- **Exact lookup** of interface members, enum values, related members and examples, with case-insensitive names. Every search hit can be opened by its `id`.
- **Helpful failures**: a miss returns "did you mean" suggestions and, for members, the interfaces that actually declare them. Unknown arguments are rejected, not ignored.
- **Discovery** tools to list docsets and interface/enum names.
- **Browsing**: every list reports its total and can be paged to the end, interface pages describe all their members, and pages are available as [MCP resources](#resources) to attach from your client.
- **Compact responses**: search hits omit noisy keyword lists unless asked (`verbose`), and every `limit` is capped so one call can't flood the client's context.
- Stdio transport (`stdin`/`stdout`). Serves both the stateless MCP revision `2026-07-28` (`server/discover`, per-request `_meta`) and clients that open with `initialize`: `2025-11-25`, `2025-06-18`, `2025-03-26` and `2024-11-05` (JSON-RPC batches accepted for the older versions).

## Runtime and Tooling

- Runtime: Bun + TypeScript
- Tests: Vitest; type checking: `tsc`
- Bun-only JavaScript tooling: `bun install`, `bun run <script>`, `bunx <tool>`

## Quick Start

```bash
bun install
bun run start
```

## Data Root

By default the server reads from `<repo>/solidworks-api`. Override with `SW_API_DATA_ROOT`:

```powershell
$env:SW_API_DATA_ROOT = "C:\path\to\solidworks-api"
bun run start
```

The server exits with an error if the data root does not exist or lacks `_index.json` or `_search_index.json`.

## Client Configuration

Claude Desktop (`claude_desktop_config.json`), Windows example:

```json
{
  "mcpServers": {
    "solidworks-api": {
      "command": "bun",
      "args": ["run", "C:\\path\\to\\solidworks-api-mcp\\server\\solidworks_mcp_server.ts"]
    }
  }
}
```

Claude Code:

```bash
claude mcp add solidworks-api -- bun run C:\path\to\solidworks-api-mcp\server\solidworks_mcp_server.ts
```

Restart the client after changing its configuration.

## Tools

All tools are read-only. Names are case-insensitive. Bad arguments are reported as tool errors (`isError`) that name the offending field.

| Tool | Purpose |
| --- | --- |
| `solidworks_search_api` | Ranked search by keywords, description or API name. Filters: `docset`, `type` (`method`, `property`, `interface`, `enum`, `pattern`), `interface`, `categories`; `limit` (default 10, max 50); `verbose`. |
| `solidworks_get_page` | Any page by the `id` of a search hit: members, interfaces, event handlers, enums and programming guides. Long pages come in parts (`next_offset`). |
| `solidworks_lookup_method` | Full documentation page for `interface` + `member` (markdown or JSON). |
| `solidworks_get_interface_members` | All members of an interface: names, or with `details` their kind, description and whether they are obsolete. Optional `filter`. |
| `solidworks_get_enum_values` | Members, values and descriptions of an enum such as `swSelectType_e`, with an optional `filter` (`limit` default 200, max 1000). |
| `solidworks_find_related` | "See also" members for an interface member (`limit` default 20, max 100). |
| `solidworks_get_examples` | Published examples that use a member, or examples and programming guides matching a `query` (`limit` default 10, max 50). |
| `solidworks_list_docsets` | Available docsets (`sldworksapi`, `swconst`, `progguide`) with interface and enum counts. |
| `solidworks_list_names` | Interface or enum names in a docset, with an optional substring filter and, with `details`, descriptions (`limit` default 100, max 1000). |

Tools that return lists report the `total` and, when there is more, a `next_offset` to pass as `offset`.

Failed lookups return `{ "error": "Not found", "message": ..., "suggestions": [...] }`, plus `declared_on` when the member exists on other interfaces. Unknown docsets return `{ "error": "Unknown docset", "available": [...] }`; a search that comes back empty because of an unknown docset, interface or category carries a `note` saying so. Document paths in results are relative to the data root.

Two gaps in the source documentation are reported rather than hidden:

- **Example code** is mostly not in the corpus. Examples are listed with the `url` of their page on help.solidworks.com, and `code_blocks` only when the code is available here.
- **About 2,000 enum values** (mainly the `swUserPreference*` enums) have no documented number. Their `value` is `null`, with a `note` to use the member by name.

## Resources

Pages can also be read as MCP resources at `solidworks://docs/{id}`, for example `solidworks://docs/ISketchManager`. Clients that support resources can list the guides and functional categories, and complete the `id` of any other page as you type. How they appear depends on the client.

## Search

Ranking is a field-weighted BM25 over identifier-aware terms (`server/search.ts`):

- Identifiers are split on case and digit boundaries (`SelectByID2` becomes `select`, `id`, `2`) and also kept whole, so exact API names outrank their fragments.
- Filler words are ignored, words are lightly stemmed, and longer words and a few domain synonyms (`extrusion`/`extrude`, `document`/`doc`, `save`/`export`, ...) match at reduced weight.
- An identifier also matches its numbered versions (`FeatureExtrusion` finds `FeatureExtrusion3`), and stopwords next to a word are tried as part of an identifier, so `save as` finds `SaveAs3`.
- The titles of about 2,800 published examples ("Save File as PDF") are indexed on the members they use, and members used by more examples rank slightly higher.
- Naming an enum member (`swDocPART`) finds the enum that defines it, with the value in `matched_members`.
- Members whose documentation marks them obsolete (about a fifth of the corpus) rank below current ones.
- A one-word query that is a member name ranks exact matches first (current before obsolete); one that names a concept (`sketch`) ranks its interface (`ISketch`) first.

The index is built in memory from `_search_index.json` right after the client's `initialized` notification, so the first query does not pay for it.

## Development

```bash
bun run test        # vitest
bun run typecheck   # tsc --noEmit
bun run build:indexes   # rebuild _enum_members.json and _examples.json after changing the corpus
```

Ranking is regression-tested against the real corpus in `tests/search.test.ts`; `tests/protocol.test.ts` also drives the server over stdio.

## Project Structure

```text
solidworks-api-mcp/
|- server/
|  |- solidworks_mcp_server.ts   JSON-RPC/MCP protocol, entry point
|  |- tools.ts                   tool definitions and handlers
|  |- resources.ts               pages as MCP resources
|  |- schema.ts                  tool argument validation
|  |- search.ts                  ranking engine
|  |- store.ts                   data store (indexes, paths, search)
|  |- catalog.ts                 docset/interface/member/enum name resolution
|  |- suggest.ts                 "did you mean" suggestions
|  |- outbox.ts                  ordered, backpressure-safe stdout writer
|  |- util.ts                    shared helpers
|  `- types.ts
|- scripts/                      builds the derived indexes
|- solidworks-api/               documentation corpus (markdown + JSON)
|- tests/
|- bin/solidworks-mcp
`- package.json
```
