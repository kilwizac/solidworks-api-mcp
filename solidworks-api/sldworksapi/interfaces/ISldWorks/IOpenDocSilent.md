---
type: method
interface: ISldWorks
member: IOpenDocSilent
returns: ModelDoc
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [core, documents, file-io, ui]
---

# ISldWorks.IOpenDocSilent

Obsolete. Superseded by ISldWorks::OpenDoc6.

## Signature

```csharp
ModelDoc IOpenDocSilent(System.String FileName, System.Int32 Type, ref System.Int32 Errors)
```

The help page gives `Errors` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `FileName` (System.String)
- `Type` (System.Int32)
- `Errors` (System.Int32)
