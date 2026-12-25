---
type: property
interface: IExtrudeFeatureData2
member: OptimizeGeometry
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [features]
readonly: false
---

# IExtrudeFeatureData2.OptimizeGeometry

Gets or sets whether to optimize the geometry of a normal cut in a sheet metal part.

## Signature

```csharp
System.Boolean OptimizeGeometry {get; set;}
```

## Return Value

True to optimize the geometry of a normal cut in a sheet metal part, false to not (see Remarks)

## Remarks

Setting this property is only valid when IExtrudeFeatureData2::NormalCut is true.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Create Cut Extrude in Sheet Metal Part (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Cut_Extrude_in_Sheet_Metal_Part_Example_CSharp.htm)
- [Create Cut Extrude in Sheet Metal Part (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Cut_Extrude_in_Sheet_Metal_Part_Example_VBNET.htm)
- [Create Cut Extrude in Sheet Metal Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Cut_Extrude_in_Sheet_Metal_Part_Example_VB.htm)
