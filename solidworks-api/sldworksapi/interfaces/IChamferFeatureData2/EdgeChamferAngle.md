---
type: property
interface: IChamferFeatureData2
member: EdgeChamferAngle
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, geometry]
readonly: false
---

# IChamferFeatureData2.EdgeChamferAngle

Gets or sets the angle on the edge of the chamfer feature.

## Signature

```csharp
System.Double EdgeChamferAngle {get; set;}
```

## Return Value

Chamfer angle of the edge of the chamfer feature

## Remarks

This method is relevant only for an angle-distance type of chamfer.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get Edge Chamfer Distances (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Edge_Chamfer_Distances_Example_CSharp.htm)
- [Get Edge Chamfer Distances (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Edge_Chamfer_Distances_Example_VBNET.htm)
- [Get Edge Chamfer Distances (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Edge_Chamfer_Distances_Example_VB.htm)

## See Also

- `IChamferFeatureData2.Type`
