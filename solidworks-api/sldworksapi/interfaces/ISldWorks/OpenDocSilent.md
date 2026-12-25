---
type: method
interface: ISldWorks
member: OpenDocSilent
returns: System.Object
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [core, documents, file-io, ui]
---

# ISldWorks.OpenDocSilent

Obsolete. Superseded by ISldWorks::OpenDoc6.

## Signature

```csharp
System.Object OpenDocSilent(System.String FileName, System.Int32 Type, ref System.Int32 Errors)
```

The help page gives `Errors` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `FileName` (System.String)
- `Type` (System.Int32)
- `Errors` (System.Int32)
