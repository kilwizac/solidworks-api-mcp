---
type: method
interface: IModeler
member: ICreateBodiesFromSheets
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [documents]
---

# IModeler.ICreateBodiesFromSheets

Obsolete. Superseded by IModeler::ICreateBodiesFromSheets2.

## Signature

```csharp
System.Int32 ICreateBodiesFromSheets(System.Int32 NSheets, ref System.Object Sheets, System.Int32 Options, ref System.Int32 NResults, ref System.Object Results)
```

The help page gives `NResults` and `Results` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `NSheets` (System.Int32)
- `Sheets` (System.Object)
- `Options` (System.Int32)
- `NResults` (System.Int32)
- `Results` (System.Object)
