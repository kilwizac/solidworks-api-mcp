---
type: method
interface: ISldWorks
member: OpenDoc3
returns: System.Object
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [core, documents, file-io, ui]
---

# ISldWorks.OpenDoc3

Obsolete. Superseded by ISldWorks::OpenDoc6.

## Signature

```csharp
System.Object OpenDoc3(System.String FileName, System.Int32 Type, System.Boolean ReadOnly, System.Boolean ViewOnly, System.Boolean RapidDraft, System.Boolean Silent, ref System.Int32 Errors)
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
