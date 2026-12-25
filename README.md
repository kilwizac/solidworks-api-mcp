# SOLIDWORKS API MCP Server

An [MCP](https://modelcontextprotocol.io) server that gives an AI assistant search and lookup access to the SOLIDWORKS 2026 API documentation in this repository: about 15,000 pages on interfaces, methods, properties, events, enums and settings, the programming guide, and the release notes since 2013. It can also check code against that documentation.

> This is an independent project. It is not affiliated with, endorsed by or supported by Dassault Systèmes. SOLIDWORKS is a trademark of Dassault Systèmes SolidWorks Corporation.

## Features

- **Relevance-ranked search** over the whole corpus. Understands API names (`SelectByID2`, `IModelDocExtension.SelectByID2`), descriptions (`how do I create an extrusion feature`) and word variants. See [Search](#search).
- **Exact lookup** of interface members, enum values, related members and examples, with case-insensitive names. Every search hit can be opened by its `id`.
- **Helpful failures**: a miss returns "did you mean" suggestions and, for members, the interfaces that actually declare them. Unknown arguments are rejected, not ignored.
- **How to get there**: which members give you an `IFace2`, which take one, and where an enum is used, even where the signature only says `System.Object`.
- **Code check**: finds members and constants that don't exist, obsolete calls (with what replaced them), wrong argument counts, and members newer than the release you target.
- **Obsolete members** are marked everywhere and name their current replacement, following the whole chain (`OpenDoc` to `OpenDoc6`).
- **Discovery** tools to list the docsets and the names of interfaces, events, enums and guides.
- **Browsing**: every list reports its total and can be paged to the end, interface pages describe all their members, and pages are available as [MCP resources](#resources) to attach from your client.
- **Compact responses**: search hits omit noisy keyword lists unless asked (`verbose`), and every `limit` is capped so one call can't flood the client's context.
- **Any MCP client** that starts servers over stdio. Serves the stateless MCP revision `2026-07-28` as well as clients that open with `initialize`: `2025-11-25`, `2025-06-18`, `2025-03-26` and `2024-11-05`.

## Quick Start

You need [Bun](https://bun.sh) and this repository; the server has no other dependencies and needs no network access or SOLIDWORKS installation.

```bash
git clone https://github.com/kilwizac/solidworks-api-mcp.git
```

Then tell your client how to start it, with the full path to where you cloned it (on Windows, for example, `C:/tools/solidworks-api-mcp/server/solidworks_mcp_server.ts`).

**Claude Code:**

```bash
claude mcp add solidworks-api -- bun /path/to/solidworks-api-mcp/server/solidworks_mcp_server.ts
```

**Claude Desktop** (`claude_desktop_config.json`) and other clients with a JSON configuration:

```json
{
  "mcpServers": {
    "solidworks-api": {
      "command": "bun",
      "args": ["/path/to/solidworks-api-mcp/server/solidworks_mcp_server.ts"]
    }
  }
}
```

Restart the client after changing its configuration. If it can't find `bun`, give the full path to it as the `command`.

The server reads the pages in `solidworks-api/`. To use another copy, set the environment variable `SW_API_DATA_ROOT` to its path.

## Tools

All tools are read-only. Names are case-insensitive. Bad arguments are reported as tool errors (`isError`) that name the offending field.

| Tool | Purpose |
| --- | --- |
| `solidworks_search_api` | Ranked search by keywords, description or API name. Filters: `docset`, `type` (`method`, `property`, `event`, `interface`, `enum`, `pattern` for guides), `interface`, `categories`; `limit` (default 10, max 50); `verbose`. |
| `solidworks_get_page` | Any page by the `id` of a search hit: members, interfaces, event handlers, enums, guides and release notes. Long pages come in parts (`next_offset`). |
| `solidworks_lookup_method` | Full documentation page for `interface` + `member` (markdown or JSON). |
| `solidworks_get_interface_members` | The members of an interface: names, or with `details` their kind, description and whether they are obsolete (`limit` default 100). Optional `filter`. |
| `solidworks_get_enum_values` | What an enum such as `swSelectType_e` is for, and its members with values and descriptions. Optional `filter` (`limit` default 200, max 1000). |
| `solidworks_find_related` | What the page of a member names under "See Also" (`limit` default 20, max 100). |
| `solidworks_find_usages` | The members that return an interface (how to get one), take it, or only mention it; the same for enums. Leaves out obsolete members unless `include_obsolete` (`limit` default 25, max 200). |
| `solidworks_check_code` | Checks VBA, VB.NET, C#, C++ or Python `code` against the documentation, without running it. Finds unknown, obsolete and misspelled names, and calls with the wrong arguments. With `version` (`2022 SP3`), also reports members that release doesn't have. |
| `solidworks_get_examples` | Published examples that use a member and the guides that refer to it, or the examples and programming guides that match a `query` (`limit` default 10, max 50). |
| `solidworks_list_docsets` | The documented release, and the docsets with how many interfaces, events, enums and guides each has. |
| `solidworks_list_names` | The names of a docset by `kind` (`interface`, `event`, `enum`, `guide`), or with `details` also their descriptions. Optional `filter` (`limit` default 100, max 1000). |

The docsets are `sldworksapi` (API reference, events, release notes), `swconst` (enums, and which of them get and set each system option and document property), `swpublished` (interfaces an add-in implements, such as `ISwAddin`), `swcommands` (command ids for `RunCommand`), `swdimxpert` (DimXpert), `swmotionstudy` (motion studies) and `progguide` (programming guide). Lookups find a name in whichever docset has it.

Tools that return lists report the `total` and, when there is more, a `next_offset` to pass as `offset`.

Failed lookups return `{ "error": "Not found", "message": ..., "suggestions": [...] }`, plus `declared_on` when the member exists on other interfaces. Unknown docsets return `{ "error": "Unknown docset", "available": [...] }`; a search that comes back empty because of an unknown docset, interface or category carries a `note` saying so. Document paths in results are relative to the data root.

## Faithful to the official documentation

The pages say what the public SOLIDWORKS API help says, and each one gives the `url` of its original. Nothing is filled in from other sources or by guessing, so gaps in the documentation are reported as gaps:

- **Example code** is not included. Examples are listed with the `url` of their page on help.solidworks.com.
- **About 2,100 enum values** (mainly the `swUserPreference*` enums) have no documented number. Their `value` is `null`, with a `note` to use the member by name.
- **Pictures** are not included. The text says `[Picture on the help page: ...]` where one belongs.

The only exceptions are errors that would break working code. They are corrected from the type library that comes with SOLIDWORKS, and the page says what the help page has instead:

- **70 enum values** that differ from the type library (`scripts/convert/enum_corrections.json`), and 11 that the help gives as two numbers that disagree, such as "10 or 0x10"
- **281 parameters on 149 members** that are published as `out` but have to be passed as `ref`, such as the errors and warnings of `OpenDoc6` (`scripts/convert/ref_parameters.json`)

Where the help only says "See System Options and Document Properties", the enum names the page it means.

## Resources

Pages can also be read as MCP resources at `solidworks://docs/{id}`, for example `solidworks://docs/ISketchManager`. Clients that support resources can list the guides, settings pages and release notes, and complete the `id` of any other page as you type. How they appear depends on the client.

## Search

Ranking is a field-weighted BM25 over identifier-aware terms (`server/search.ts`):

- Identifiers are split on case and digit boundaries (`SelectByID2` becomes `select`, `id`, `2`) and also kept whole, so exact API names outrank their fragments.
- Filler words are ignored, words are lightly stemmed, and longer words and a few domain synonyms (`extrusion`/`extrude`, `document`/`doc`, `save`/`export`, ...) match at reduced weight.
- An identifier also matches its numbered versions (`FeatureExtrusion` finds `FeatureExtrusion3`), and stopwords next to a word are tried as part of an identifier, so `save as` finds `SaveAs3`.
- The titles of about 2,900 published examples ("Save File as PDF") are indexed on the members they use, and members used by more examples rank slightly higher.
- Naming an enum member (`swDocPART`) finds the enum that defines it, with the value in `matched_members`.
- Members whose documentation marks them obsolete (about a fifth of the corpus) rank below current ones.
- A one-word query that is a member name ranks exact matches first (current before obsolete); one that names a concept (`sketch`) ranks its interface (`ISketch`) first.

The index is built in memory as soon as a client has connected, so the first query doesn't have to wait for it.

## Development

TypeScript on Bun, tested with Vitest. Install the development dependencies with `bun install`, then:

```bash
bun run test
bun run typecheck
```

The tests run the server over stdio, check the corpus against its indexes, and hold the ranking to a set of everyday questions (`tests/fixtures/search-questions.json`).

## Updating the Documentation

The corpus is generated from the public help on help.solidworks.com. To move to another release:

```bash
bun run fetch:help 2026 path/to/pages solidworks-api   # about 25 minutes; continues where it stopped
bun run convert:help 2026 path/to/pages solidworks-api
bun run build:indexes
bun run test
```

`fetch:help` requests four pages at a time and stops if the site refuses. Its last argument is the present corpus, so pages the new member lists leave out are looked for too. `convert:help` replaces the pages in the output directory. `build:indexes` derives the enum members, examples, usages and guides from the pages; run it after every change to them.

## Project Structure

```text
solidworks-api-mcp/
|- server/
|  |- solidworks_mcp_server.ts   MCP over stdio, entry point
|  |- definitions.ts             names, descriptions, arguments and limits of the tools
|  |- tools.ts                   what the tools do
|  |- resources.ts               pages as MCP resources
|  |- schema.ts                  checks arguments
|  |- store.ts                   the documentation on disk
|  |- catalog.ts                 finds docsets, interfaces, members and enums by name
|  |- pages.ts, render.ts        pages as shown to readers, and their addresses
|  |- obsolete.ts                obsolete members and their replacements
|  |- search.ts                  ranking
|  |- suggest.ts                 "did you mean"
|  |- check.ts, source.ts        code checker, and how it reads code
|  |- api.ts                     what the checker knows about the API
|  `- types.ts, util.ts
|- scripts/
|  |- fetch_help.ts              downloads the help pages of a release
|  |- convert_help.ts            turns them into the corpus (parts in convert/)
|  `- build_derived_indexes.ts   examples, usages, guides and enum members
|- solidworks-api/               the documentation: markdown pages, with JSON twins in json/
|- tests/
`- bin/solidworks-mcp            starts the server
```

## License

The code is released under the [MIT License](LICENSE).

The license does not cover the documentation text in `solidworks-api/`. It comes from the public SOLIDWORKS API help and belongs to Dassault Systèmes; the server gives the address of the original with every page.
