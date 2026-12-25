---
type: method
interface: IDrawingDoc
member: CreateDiamDim4
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.CreateDiamDim4

Creates a non-associative diameter dimension.

## Signature

```csharp
System.Object CreateDiamDim4(System.Object P0, System.Object P1, System.Object P2, System.Object P3, System.Object TextPoint, System.Double Val, System.Double TextHeight)
```

## Parameters

- `P0` (System.Object): Array of 3 doubles (x,y,z); location of dimension point
- `P1` (System.Object): Array of 3 doubles (x,y,z); nearest point on circle
- `P2` (System.Object): Array of 3 doubles (x,y,z); farthest point on circle diametrically opposite to P1
- `P3` (System.Object): Array of 3 doubles (x,y,z); plane normal
- `TextPoint` (System.Object): Array of 3 doubles (x,y,z); position of text
- `Val` (System.Double): Dimension value in meters
- `TextHeight` (System.Double): Text height in meters

## Return Value

Newly created display dimension

## Remarks

SOLIDWORKS creates this type of dimension between the two points you specify. It has no relation to your geometry.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## Examples

- [Create Non-associative Diameter Dimension (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Non-associative_Diameter_Dimension_Example_VB.htm)

## See Also

- `IDrawingDoc.ICreateDiamDim4`
- `IDrawingDoc.ICreateAngDim4`
- `IDrawingDoc.CreateAngDim4`
- `IDrawingDoc.CreateLinearDim4`
- `IDrawingDoc.ICreateLinearDim4`
- `IDrawingDoc.ICreateOrdinateDim4`
- `IDrawingDoc.CreateOrdinateDim4`
