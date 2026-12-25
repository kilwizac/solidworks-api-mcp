---
type: method
interface: ILoop2
member: GetEdges
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# ILoop2.GetEdges

Gets all the edges in the loop.

## Signature

```csharp
System.Object GetEdges()
```

## Return Value

Array of edges that make up the loop

## Remarks

The IEdge objects are returned in a clockwise (CW) or counter-clockwise (CCW) manner based on the direction of the ILoop2.

The loop direction is determined as follows: if a loop is viewed along its direction, with the face normal pointing upwards, then the face that owns the loop is to the left. This means that inner loops are CW and outer loops are CCW. To determine if a loop is an outer loop, use ILoop2::IsOuter.

Because an edge is shared by multiple loops, the edge direction might be opposite to the direction of the ILoop2. To check this, use IEdge::EdgeInFaceSense.

If the loop is a singular loop, use ILoop2::GetVertices to get its position (a single vertex). ILoop2::GetEdges returns an empty array if the loop is singular.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Find Outside Edges of Face (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Find_Outside_Edges_of_Face_Example_VB.htm)
- [Select Loop of Edges (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Loop_of_Edges_Example_VB_.htm)
- [Fill Holes in Part (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Fill_Holes_in_Part_Example_CSharp.htm)
- [Fill Holes in Part (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Fill_Holes_in_Part_Example_VBNET.htm)
- [Fill Holes in Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Fill_Holes_in_Part_Example_VB.htm)
- [Select Edges of All Holes on Face (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Edges_of_All_Holes_on_Face_Example_CSharp.htm)
- [Select Edges of All Holes on Face (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Edges_of_All_Holes_on_Face_Example_VBNET.htm)
- [Select Edges of All Holes on Face (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Edges_of_All_Holes_on_Face_Example_VB.htm)

## See Also

- `ILoop2.GetEdgeCount`
- `ILoop2.IGetEdges`
- `ILoop2.EnumEdges`
