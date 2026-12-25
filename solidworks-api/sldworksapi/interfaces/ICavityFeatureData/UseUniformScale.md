---
type: property
interface: ICavityFeatureData
member: UseUniformScale
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# ICavityFeatureData.UseUniformScale

Gets or sets whether to uniformly scale this cavity feature.

## Signature

```csharp
System.Boolean UseUniformScale {get; set;}
```

## Return Value

True to use a uniform scaling value, false to not

## Remarks

Use ICavityFeatureData::UniformScale to set the uniform scaling value for this cavity feature.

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
