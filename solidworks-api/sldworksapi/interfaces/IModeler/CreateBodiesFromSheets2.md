---
type: method
interface: IModeler
member: CreateBodiesFromSheets2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [documents]
---

# IModeler.CreateBodiesFromSheets2

Sews sheets to make sheet (surface) or solid bodies.

## Signature

```csharp
System.Object CreateBodiesFromSheets2(System.Object Sheets, System.Int32 Options, System.Double KnittingTolerance, ref System.Int32 Error)
```

The help page gives `Error` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Sheets` (System.Object): Array containing the sheets
- `Options` (System.Int32): Type of body to create as defined by swSheetSewingOption_e
- `KnittingTolerance` (System.Double): Knitting tolerance
- `Error` (System.Int32): Error as defined by swSheetSewingError_e

## Return Value

Array of the sheet or solid bodies

## Remarks

It is safest to assume that the maximum number of bodies that can be returned by this method is the number of sheet input bodies.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IModeler.ICreateBodiesFromSheets2`
- `IModeler.ICreateBodyFromBox2`
- `IModeler.ICreateBodyFromCone2`
- `IModeler.ICreateBodyFromCyl2`
- `IModeler.ICreateBodyFromFaces3`
- `IModeler.ICreateBrepBody3`
- `IModeler.ICreateWireBody`
- `IModeler.CreateBodyFromBox`
- `IModeler.CreateBodyFromCone`
- `IModeler.CreateBodyFromCyl`
- `IModeler.CreateBodyFromFaces2`
- `IModeler.CreateBrepBody3`
- `IModeler.CreateExtrudedBody`
- `IModeler.CreateSweptBody`
- `IModeler.CreateWireBody`
