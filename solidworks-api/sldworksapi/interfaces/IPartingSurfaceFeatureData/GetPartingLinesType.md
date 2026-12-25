---
type: method
interface: IPartingSurfaceFeatureData
member: GetPartingLinesType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IPartingSurfaceFeatureData.GetPartingLinesType

Gets the type of entity to use for parting lines for this parting surface feature.

## Signature

```csharp
System.Int32 GetPartingLinesType()
```

## Return Value

- 0 = Parting-line feature
- 1 = Edge

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Get and Set Parting Surface Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Parting_Surface_Feature_Data_Example_CSharp.htm)
- [Get and Set Parting Surface Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Parting_Surface_Feature_Data_Example_VBNET.htm)
- [Get and Set Parting Surface Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Parting_Surface_Feature_Data_Example_VB.htm)

## See Also

- `IPartingSurfaceFeatureData.GetPartingLinesCount`
- `IPartingSurfaceFeatureData.IGetPartingLines`
- `IPartingSurfaceFeatureData.ISetPartingLines`
- `IPartingSurfaceFeatureData.PartingLines`
