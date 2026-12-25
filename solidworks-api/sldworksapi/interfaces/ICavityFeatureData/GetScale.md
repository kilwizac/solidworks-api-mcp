---
type: method
interface: ICavityFeatureData
member: GetScale
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# ICavityFeatureData.GetScale

Gets the values used to scale this cavity feature.

## Signature

```csharp
void GetScale(out System.Double Xscale, out System.Double YScale, out System.Double ZScale)
```

## Parameters

- `Xscale` (System.Double): Scaling value for the x direction
- `YScale` (System.Double): Scaling value for the y direction
- `ZScale` (System.Double): Scaling value for the z direction

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13

## Examples

- [Create and Modify Cavity Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Cavity_Feature_Example_CSharp.htm)
- [Create and Modify Cavity Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Cavity_Feature_Example_VBNET.htm)
- [Create and Modify Cavity Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Cavity_Feature_Example_VB.htm)

## See Also

- `ICavityFeatureData.SetScale`
- `ICavityFeatureData.ScaleType`
- `ICavityFeatureData.UniformScale`
- `ICavityFeatureData.UseUniformScale`
