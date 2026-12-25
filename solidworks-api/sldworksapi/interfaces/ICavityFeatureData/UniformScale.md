---
type: property
interface: ICavityFeatureData
member: UniformScale
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# ICavityFeatureData.UniformScale

Gets or sets the value by which to scale this cavity feature in all directions.

## Signature

```csharp
System.Double UniformScale {get; set;}
```

## Return Value

Scaling value for all directions

## Remarks

Use ICavityFeatureData::UseUniformScale to enable uniform scaling of this cavity feature.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13

## Examples

- [Create and Modify Cavity Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Cavity_Feature_Example_CSharp.htm)
- [Create and Modify Cavity Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Cavity_Feature_Example_VBNET.htm)
- [Create and Modify Cavity Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Cavity_Feature_Example_VB.htm)

## See Also

- `ICavityFeatureData.GetScale`
- `ICavityFeatureData.SetScale`
- `ICavityFeatureData.ScaleType`
