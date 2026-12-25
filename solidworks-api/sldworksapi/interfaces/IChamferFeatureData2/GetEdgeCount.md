---
type: method
interface: IChamferFeatureData2
member: GetEdgeCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, geometry]
---

# IChamferFeatureData2.GetEdgeCount

Gets the number of edges that are chamfered.

## Signature

```csharp
System.Int32 GetEdgeCount()
```

## Return Value

Number of edges

## Remarks

Call this method before calling IChamferFeatureData2::IGetEdges.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get Edge Chamfer Distances (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Edge_Chamfer_Distances_Example_CSharp.htm)
- [Get Edge Chamfer Distances (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Edge_Chamfer_Distances_Example_VBNET.htm)
- [Get Edge Chamfer Distances (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Edge_Chamfer_Distances_Example_VB.htm)

## See Also

- `IChamferFeatureData2.Edges`
