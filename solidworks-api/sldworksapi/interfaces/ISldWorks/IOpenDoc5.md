---
type: method
interface: ISldWorks
member: IOpenDoc5
returns: ModelDoc2
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [core, documents, file-io, ui]
---

# ISldWorks.IOpenDoc5

Obsolete. Superseded by ISldWorks::OpenDoc6.

## Signature

```csharp
ModelDoc2 IOpenDoc5(System.String FileName, System.Int32 Type, System.Int32 Options, System.String Configuration, ref System.Int32 Errors)
```

The help page gives `Errors` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `FileName` (System.String)
- `Type` (System.Int32)
- `Options` (System.Int32)
- `Configuration` (System.String)
- `Errors` (System.Int32)
