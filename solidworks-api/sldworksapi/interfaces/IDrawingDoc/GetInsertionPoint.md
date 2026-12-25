---
type: method
interface: IDrawingDoc
member: GetInsertionPoint
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, drawings, ui]
---

# IDrawingDoc.GetInsertionPoint

Gets the current insertion (pick) point in a drawing.

## Signature

```csharp
System.Object GetInsertionPoint()
```

## Return Value

Array of 3 doubles (x,y,z)

## Remarks

You might want to use ISelectionMgr::GetSelectionPointInSketchSpace2 to handle multiple selections.

## See Also

- `IDrawingDoc.IGetInsertionPoint`
