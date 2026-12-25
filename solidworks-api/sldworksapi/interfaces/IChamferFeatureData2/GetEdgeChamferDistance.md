---
type: method
interface: IChamferFeatureData2
member: GetEdgeChamferDistance
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, geometry]
---

# IChamferFeatureData2.GetEdgeChamferDistance

Gets the edge chamfer distance on either side of the edge.

## Signature

```csharp
System.Double GetEdgeChamferDistance(System.Int32 Side)
```

## Parameters

- `Side` (System.Int32): Feature direction (see Remarks)

## Return Value

Edge chamfer distance

## Remarks

Set the Side parameter to 0 or 1. For angle-distance chamfers, set side to 0.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get Edge Chamfer Distances (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Edge_Chamfer_Distances_Example_CSharp.htm)
- [Get Edge Chamfer Distances (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Edge_Chamfer_Distances_Example_VBNET.htm)
- [Get Edge Chamfer Distances (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Edge_Chamfer_Distances_Example_VB.htm)

## See Also

- `IChamferFeatureData2.SetEdgeChamferDistance`
