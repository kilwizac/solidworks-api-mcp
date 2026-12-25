---
type: method
interface: IDrawingDoc
member: ICreateDiamDim4
returns: DisplayDimension
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.ICreateDiamDim4

Creates a non-associative diameter dimension.

## Signature

```csharp
DisplayDimension ICreateDiamDim4(ref System.Double P0, ref System.Double P1, ref System.Double P2, ref System.Double P3, ref System.Double TextPoint, System.Double Val, System.Double TextHeight)
```

## Parameters

- `P0` (System.Double): Pointer to an array of 3 doubles (x,y,z); location of dimension point
- `P1` (System.Double): Pointer to an array of 3 doubles (x,y,z); nearest point on circle
- `P2` (System.Double): Pointer to an array of 3 doubles (x,y,z); farthest point on circle diametrically opposite to P1
- `P3` (System.Double): Pointer to an array of 3 doubles (x,y,z); plane normal
- `TextPoint` (System.Double): Pointer to an array of 3 doubles (x,y,z); position of text
- `Val` (System.Double): Dimension value in meters
- `TextHeight` (System.Double): Text height in meters

## Return Value

Pointer to the new IDisplayDimension

## Remarks

SOLIDWORKS creates this type of dimension between the two points you specify. It has no relation to your geometry.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## See Also

- `IDrawingDoc.CreateLinearDim4`
- `IDrawingDoc.CreateDiamDim4`
- `IDrawingDoc.CreateOrdinateDim4`
- `IDrawingDoc.ICreateLinearDim4`
- `IDrawingDoc.ICreateOrdinateDim4`
- `IDrawingDoc.ICreateAngDim4`
- `IDrawingDoc.CreateAngDim4`
