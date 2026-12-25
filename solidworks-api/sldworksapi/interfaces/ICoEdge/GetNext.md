---
type: method
interface: ICoEdge
member: GetNext
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents, geometry]
---

# ICoEdge.GetNext

Gets the next coedge from the current coedge.

## Signature

```csharp
System.Object GetNext()
```

## Return Value

Coedge from the current coedge

## Remarks

This method is cyclical; it loops back on itself and does not return NULL.

## Examples

- [Determine Type of Face (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Determine_Type_of_Face_Example_VB.htm)
- [Select Tangent Edges via Iteration (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Tangent_Edges_Example_VB.htm)
- [Select Tangent Faces (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Tangent_Faces_Example_VB.htm)

## See Also

- `ICoEdge.IGetNext`
- `ILoop2.GetFirstCoEdge`
- `ILoop2.IGetFirstCoEdge`
- `ILoop2.GetCoEdgeCount`
- `ILoop2.GetCoEdges`
- `ILoop2.IGetCoEdges`
