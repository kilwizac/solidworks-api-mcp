---
type: method
interface: IChamferFeatureData2
member: GetVertexChamferDistance
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, geometry]
---

# IChamferFeatureData2.GetVertexChamferDistance

Gets the vertex chamfer distance.

## Signature

```csharp
System.Double GetVertexChamferDistance(System.Int32 Side)
```

## Parameters

- `Side` (System.Int32): Feature direction (see Remarks)

## Return Value

Vertex chamfer distance

## Remarks

There are three edges of a vertex. Set the Side parameter to 0, 1, or 2. The Side parameter is relevant only for vertex-type of chamfers.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get Edge Chamfer Distances (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Edge_Chamfer_Distances_Example_CSharp.htm)
- [Get Edge Chamfer Distances (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Edge_Chamfer_Distances_Example_VBNET.htm)
- [Get Edge Chamfer Distances (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Edge_Chamfer_Distances_Example_VB.htm)

## See Also

- `IChamferFeatureData2.SetVertexChamferDistance`
