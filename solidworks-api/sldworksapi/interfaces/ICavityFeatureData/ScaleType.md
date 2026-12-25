---
type: property
interface: ICavityFeatureData
member: ScaleType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# ICavityFeatureData.ScaleType

Gets or sets the point about which scaling occurs in this cavity feature.

## Signature

```csharp
System.Int32 ScaleType {get; set;}
```

## Return Value

Scale type as defined in swCavityScaleType_e

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13

## Examples

- [Create and Modify Cavity Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Cavity_Feature_Example_CSharp.htm)
- [Create and Modify Cavity Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Cavity_Feature_Example_VBNET.htm)
- [Create and Modify Cavity Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Cavity_Feature_Example_VB.htm)

## See Also

- `ICavityFeatureData.GetScale`
- `ICavityFeatureData.SetScale`
- `ICavityFeatureData.UniformScale`
- `ICavityFeatureData.UseUniformScale`
