---
type: method
interface: IModelDoc2
member: SaveAs4
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [core, documents, file-io, ui]
---

# IModelDoc2.SaveAs4

Obsolete. Superseded by IModelDocExtension::SaveAs.

## Signature

```csharp
System.Boolean SaveAs4(System.String Name, System.Int32 Version, System.Int32 Options, ref System.Int32 Errors, ref System.Int32 Warnings)
```

The help page gives `Errors` and `Warnings` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Name` (System.String)
- `Version` (System.Int32)
- `Options` (System.Int32)
- `Errors` (System.Int32)
- `Warnings` (System.Int32)
