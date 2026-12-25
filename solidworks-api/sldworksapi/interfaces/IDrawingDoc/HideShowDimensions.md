---
type: method
interface: IDrawingDoc
member: HideShowDimensions
returns: void
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [core, dimensions, drawings, ui]
---

# IDrawingDoc.HideShowDimensions

Sets whether to display suppressed dimensions as dimmed and hide them.

## Signature

```csharp
void HideShowDimensions()
```

## Remarks

When SOLIDWORKS displays a suppressed dimension as dimmed, users can select it to turn off suppression.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## See Also

- `IDrawingDoc.AttachDimensions`
- `IDrawingDoc.DragModelDimension`
- `IDrawingDoc.Dimensions`
- `IDrawingDoc.InsertModelDimensions`
- `IDrawingDoc.InsertRefDim`
- `IDrawingDoc.InsertBaseDim`
- `IDrawingDoc.InsertModelAnnotations3`
- `IDrawingDoc.SketchDim`
- `IDrawingDoc.AutoDimension`
