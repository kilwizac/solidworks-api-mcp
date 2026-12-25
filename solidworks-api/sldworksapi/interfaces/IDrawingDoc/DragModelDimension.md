---
type: method
interface: IDrawingDoc
member: DragModelDimension
returns: void
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, dimensions, drawings, ui]
---

# IDrawingDoc.DragModelDimension

Copies or moves dimensions to a different drawing view.

## Signature

```csharp
void DragModelDimension(System.String ViewName, System.Int16 DropEffect, System.Double X, System.Double Y, System.Double Z)
```

## Parameters

- `ViewName` (System.String): Name of the drawing view to which you want to copy or move the selected model dimension
- `DropEffect` (System.Int16):

  - Copy = 1
  - Move = 2
- `X` (System.Double): X location in sheet space for the newly copied or moved dimension
- `Y` (System.Double): Y location in sheet space for the newly copied or moved dimension
- `Z` (System.Double): Z location in sheet space for the newly copied or moved dimension; set to 0

## Return Value

The ViewName argument cannot be the current view for the dimension.

## See Also

- `IDrawingDoc.Dimensions`
