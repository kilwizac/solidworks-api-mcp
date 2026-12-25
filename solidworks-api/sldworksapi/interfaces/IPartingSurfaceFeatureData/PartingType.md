---
type: property
interface: IPartingSurfaceFeatureData
member: PartingType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# IPartingSurfaceFeatureData.PartingType

Gets or sets the type of parting surface.

## Signature

```csharp
System.Int32 PartingType {get; set;}
```

## Return Value

Type of parting surface as defined in swPartingSurfaceMoldParmType_e (see Remarks)

## Remarks

swPartingSurfaceMoldParmType_e.swPartingSurfaceMoldParmTangent is not available for some geometry.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Get and Set Parting Surface Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Parting_Surface_Feature_Data_Example_CSharp.htm)
- [Get and Set Parting Surface Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Parting_Surface_Feature_Data_Example_VBNET.htm)
- [Get and Set Parting Surface Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Parting_Surface_Feature_Data_Example_VB.htm)

## See Also

- `IPartingSurfaceFeatureData.ReverseAlignment`
- `IPartingSurfaceFeatureData.OffsetAngle`
