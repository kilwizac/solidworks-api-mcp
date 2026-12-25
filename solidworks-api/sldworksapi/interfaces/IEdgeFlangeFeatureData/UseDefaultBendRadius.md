---
type: property
interface: IEdgeFlangeFeatureData
member: UseDefaultBendRadius
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features, geometry]
readonly: false
---

# IEdgeFlangeFeatureData.UseDefaultBendRadius

Gets or sets whether to use the default sheet metal bend radius for this edge flange.

## Signature

```csharp
System.Boolean UseDefaultBendRadius {get; set;}
```

## Return Value

True uses the default sheet metal bend radius of the edge flange (default), false uses a custom bend radius

## Availability

SOLIDWORKS 2001 SP2 and later

## Examples

- [IEdgeFlangeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IEdgeFlangeFeatureData.html)
- [Get All Sheet Metal Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_All_Sheet_Metal_Feature_Data_Example_VB.htm)
- [Get All Sheet Metal Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_All_Sheet_Metal_Feature_Data_Example_VBNET.htm)
- [Get All Sheet Metal Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_All_Sheet_Metal_Feature_Data_Example_CSharp.htm)

## See Also

- `IEdgeFlangeFeatureData.BendRadius`
