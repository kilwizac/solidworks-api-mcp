---
type: method
interface: ISldWorks
member: IOpenDoc3
returns: ModelDoc
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [core, documents, file-io, ui]
---

# ISldWorks.IOpenDoc3

Obsolete. Superseded by ISldWorks::OpenDoc6.

## Signature

```csharp
ModelDoc IOpenDoc3(System.String FileName, System.Int32 Type, System.Boolean ReadOnly, System.Boolean ViewOnly, System.Boolean RapidDraft, System.Boolean Silent, ref System.Int32 Errors)
```

The help page gives `Errors` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `FileName` (System.String)
- `Type` (System.Int32)
- `ReadOnly` (System.Boolean)
- `ViewOnly` (System.Boolean)
- `RapidDraft` (System.Boolean)
- `Silent` (System.Boolean)
- `Errors` (System.Int32)
