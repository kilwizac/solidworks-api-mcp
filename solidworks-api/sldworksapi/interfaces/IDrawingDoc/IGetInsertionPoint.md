---
type: method
interface: IDrawingDoc
member: IGetInsertionPoint
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, drawings, ui]
---

# IDrawingDoc.IGetInsertionPoint

Gets the current insertion (pick) point in a drawing.

## Signature

```csharp
System.Double IGetInsertionPoint()
```

## Return Value

- in-process, unmanaged C++: Pointer to an array of 3 doubles (x,y,z)

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Examples

You might want to use ISelectionMgr::IGetSelectionPointInSketchSpace2 to handle multiple selections.

## See Also

- `IDrawingDoc.GetInsertionPoint`
