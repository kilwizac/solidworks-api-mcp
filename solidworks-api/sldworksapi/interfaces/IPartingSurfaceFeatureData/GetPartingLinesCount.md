---
type: method
interface: IPartingSurfaceFeatureData
member: GetPartingLinesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IPartingSurfaceFeatureData.GetPartingLinesCount

Gets the number of parting lines for this parting surface feature.

## Signature

```csharp
System.Int32 GetPartingLinesCount()
```

## Return Value

Number of parting lines

## Remarks

Call this method before calling IPartingSurfaceFeatureData::IGetPartingLines.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Get and Set Parting Surface Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Parting_Surface_Feature_Data_Example_CSharp.htm)
- [Get and Set Parting Surface Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Parting_Surface_Feature_Data_Example_VBNET.htm)
- [Get and Set Parting Surface Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Parting_Surface_Feature_Data_Example_VB.htm)

## See Also

- `IPartingSurfaceFeatureData.ISetPartingLines`
- `IPartingSurfaceFeatureData.PartingLines`
- `IPartingSurfaceFeatureData.GetPartingLinesType`
