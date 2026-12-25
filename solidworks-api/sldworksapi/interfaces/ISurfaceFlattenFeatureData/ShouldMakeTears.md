---
type: property
interface: ISurfaceFlattenFeatureData
member: ShouldMakeTears
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features]
readonly: false
---

# ISurfaceFlattenFeatureData.ShouldMakeTears

Gets or sets whether to enable relief cuts for this surface-flatten feature.

## Signature

```csharp
System.Boolean ShouldMakeTears {get; set;}
```

## Return Value

True to enable relief cuts, false to not

## Remarks

Tear edges identify where to make the relief cuts before flattening the face or surface.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Get Data for Surface-flatten Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Data_for_Surface_Flatten_Feature_Example_CSharp.htm)
- [Get Data for Surface-flatten Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Data_for_Surface_Flatten_Feature_Example_VBNET.htm)
- [Get Data for Surface-flatten Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Data_for_Surface_Flatten_Feature_Example_VB.htm)
