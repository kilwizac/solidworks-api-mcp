---
type: method
interface: ISldWorks
member: OpenDoc4
returns: System.Object
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [core, documents, file-io, ui]
---

# ISldWorks.OpenDoc4

Obsolete. Superseded by ISldWorks::OpenDoc6.

## Signature

```csharp
System.Object OpenDoc4(System.String FileName, System.Int32 Type, System.Int32 Options, System.String Configuration, ref System.Int32 Errors)
```

The help page gives `Errors` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `FileName` (System.String)
- `Type` (System.Int32)
- `Options` (System.Int32)
- `Configuration` (System.String)
- `Errors` (System.Int32)
