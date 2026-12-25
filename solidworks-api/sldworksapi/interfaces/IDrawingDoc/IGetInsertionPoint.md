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

VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Examples

- [ISelectionMgr::IGetSelectionPointInSketchSpace2](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.ISelectionMgr~IGetSelectionPointInSketchSpace2.html)

## See Also

- `IDrawingDoc.GetInsertionPoint`
