---
type: method
interface: IDrawingDoc
member: ICreateAngDim4
returns: DisplayDimension
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.ICreateAngDim4

Creates a non-associative angular dimension.

## Signature

```csharp
DisplayDimension ICreateAngDim4(ref System.Double P0, ref System.Double P1, ref System.Double P2, ref System.Double P3, ref System.Double P4, ref System.Double P5, ref System.Double P6, ref System.Double TextPoint, System.Double TextHeight)
```

## Parameters

- `P0` (System.Double): Pointer to an array of 3 doubles (x,y,z); dimension end point
- `P1` (System.Double): Pointer to an array of 3 doubles (x,y,z); dimension point
- `P2` (System.Double): Pointer to an array of 3 doubles (x,y,z); extension1 start point
- `P3` (System.Double): Pointer to an array of 3 doubles (x,y,z); extension1 end point
- `P4` (System.Double): Pointer to an array of 3 doubles (x,y,z); extension2 start point
- `P5` (System.Double): Pointer to an array of 3 doubles (x,y,z); extension2 end point
- `P6` (System.Double): Pointer to an array of 3 doubles (x,y,z); plane normal
- `TextPoint` (System.Double): Pointer to an array of 3 doubles (x,y,z); position of text
- `TextHeight` (System.Double): Text height in meters

## Return Value

Pointer to IDisplayDimension object

## Remarks

SOLIDWORKS creates this type of dimension between the two points that you specify. It has no relation to your geometry.

This method does not replace IDrawingDoc::ICreateDiamDim4; it changes the number of arguments required to construct the IDisplayDimension object.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## See Also

- `IDrawingDoc.CreateAngDim4`
- `IDrawingDoc.CreateDiamDim4`
- `IDrawingDoc.CreateLinearDim4`
- `IDrawingDoc.CreateOrdinateDim4`
- `IDrawingDoc.ICreateLinearDim4`
- `IDrawingDoc.ICreateOrdinateDim4`
