---
type: method
interface: IDrawingDoc
member: CreateLinearDim4
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.CreateLinearDim4

Creates a non-associative linear dimension.

## Signature

```csharp
System.Object CreateLinearDim4(System.Object P0, System.Object P1, System.Object P2, System.Object P3, System.Object P4, System.Object TextPoint, System.Double Val, System.Double Angle, System.Double TextHeight)
```

## Parameters

- `P0` (System.Object): Array of 3 doubles (x,y,z), dimension point
- `P1` (System.Object): Array of 3 doubles (x,y,z), dimension end
- `P2` (System.Object): Array of 3 doubles (x,y,z), normal to the plane of sketch
- `P3` (System.Object): Array of 3 doubles (x,y,z), extension line 1 reference point
- `P4` (System.Object): Array of 3 doubles (x,y,z), extension line 2 reference point
- `TextPoint` (System.Object): Array of 3 doubles (x,y,z), position of text
- `Val` (System.Double): Value for the non-associative linear dimension
- `Angle` (System.Double): Inclination angle of the text in radians
- `TextHeight` (System.Double): Text height in meters

## Return Value

Display dimension

## Remarks

SOLIDWORKS creates this type of dimension between the two specified points. The dimension is not related to the geometry.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## See Also

- `IDrawingDoc.CreateAngDim4`
- `IDrawingDoc.CreateDiamDim4`
- `IDrawingDoc.CreateOrdinateDim4`
- `IDrawingDoc.ICreateDiamDim4`
- `IDrawingDoc.ICreateLinearDim4`
- `IDrawingDoc.ICreateOrdinateDim4`
- `IDrawingDoc.ICreateAngDim4`
