---
type: property
interface: IPartingSurfaceFeatureData
member: OffsetAngle
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# IPartingSurfaceFeatureData.OffsetAngle

Gets or sets the angle for this parting surface feature.

## Signature

```csharp
System.Double OffsetAngle {get; set;}
```

## Return Value

Angle

## Remarks

This property only applies if you set IPartingSurfaceFeatureData::PartingType to swPartingSurfaceMoldParmTangent or swPartingSurfceMoldParmNormal.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Get and Set Parting Surface Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Parting_Surface_Feature_Data_Example_CSharp.htm)
- [Get and Set Parting Surface Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Parting_Surface_Feature_Data_Example_VBNET.htm)
- [Get and Set Parting Surface Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Parting_Surface_Feature_Data_Example_VB.htm)
