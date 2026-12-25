---
type: method
interface: IDrawingDoc
member: ICreateLinearDim4
returns: DisplayDimension
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.ICreateLinearDim4

Creates a non-associative linear dimension.

## Signature

```csharp
DisplayDimension ICreateLinearDim4(ref System.Double P0, ref System.Double P1, ref System.Double P2, ref System.Double P3, ref System.Double P4, ref System.Double TextPoint, System.Double Val, System.Double Angle, System.Double TextHeight)
```

## Parameters

- `P0` (System.Double): Pointer to an array of 3 doubles (x,y,z), dimension point
- `P1` (System.Double): Pointer to an array of 3 doubles (x,y,z), dimension end
- `P2` (System.Double): Pointer to an array of 3 doubles (x,y,z), normal to the plane of sketch
- `P3` (System.Double): Pointer to an array of 3 doubles (x,y,z), extension line 1 reference point
- `P4` (System.Double): Pointer to an array of 3 doubles (x,y,z), extension line 2 reference point
- `TextPoint` (System.Double): Pointer to an array of 3 doubles (x,y,z), position of text
- `Val` (System.Double): Value for the non-associative linear dimension
- `Angle` (System.Double): Inclination angle of the text in radians
- `TextHeight` (System.Double): Text height in meters

## Return Value

Pointer to IDisplayDimension object

## Remarks

SOLIDWORKS creates this type of dimension between the two points you specify. It has no relation to your geometry.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## See Also

- `IDrawingDoc.CreateAngDim4`
- `IDrawingDoc.CreateDetailViewAt3`
- `IDrawingDoc.CreateDiamDim4`
- `IDrawingDoc.CreateLinearDim4`
- `IDrawingDoc.CreateOrdinateDim4`
- `IDrawingDoc.ICreateAngDim4`
- `IDrawingDoc.ICreateDiamDim4`
- `IDrawingDoc.ICreateOrdinateDim4`
