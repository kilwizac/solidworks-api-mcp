---
type: method
interface: IDrawingDoc
member: CreateAngDim4
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.CreateAngDim4

Creates a non-associative angular dimension.

## Signature

```csharp
System.Object CreateAngDim4(System.Object P0, System.Object P1, System.Object P2, System.Object P3, System.Object P4, System.Object P5, System.Object P6, System.Object TextPoint, System.Double TextHeight)
```

## Parameters

- `P0` (System.Object): Array of 3 doubles (x,y,z); dimension end point
- `P1` (System.Object): Array of 3 doubles (x,y,z); dimension point
- `P2` (System.Object): Array of 3 doubles (x,y,z); extension1 start point
- `P3` (System.Object): Array of 3 doubles (x,y,z); extension1 end point
- `P4` (System.Object): Array of 3 doubles (x,y,z); extension2 start point
- `P5` (System.Object): Array of 3 doubles (x,y,z); extension2 end point
- `P6` (System.Object): Array of 3 doubles (x,y,z); plane normal
- `TextPoint` (System.Object): Array of 3 doubles (x,y,z); position of text
- `TextHeight` (System.Double): Text height in meters

## Return Value

Newly created display dimension

## Remarks

SOLIDWORKS creates this type of dimension between the two points that you specify. It has no relation to your geometry.

This method does not replace IDrawingDoc::CreateDiamDim4 or IDrawingDoc::ICreateDiamDim4; it changes the number of arguments required to construct the IDisplayDimension object.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## See Also

- `IDrawingDoc.ICreateAngDim4`
- `IDrawingDoc.CreateLinearDim4`
- `IDrawingDoc.CreateOrdinateDim4`
- `IDrawingDoc.ICreateLinearDim4`
- `IDrawingDoc.ICreateOrdinateDim4`
