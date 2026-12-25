---
type: method
interface: IPartingLineFeatureData
member: GetEntitiesToSplitCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IPartingLineFeatureData.GetEntitiesToSplitCount

Gets the number of entities to use to split a face and add edges to the parting line feature.

## Signature

```csharp
System.Int32 GetEntitiesToSplitCount()
```

## Return Value

Number of entities

## Remarks

Call this method before calling IPartingLineFeatureData::IGetEntitiesToSplit.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Get and Set Parting Line Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Parting_Line_Feature_Data_Example_CSharp.htm)
- [Get and Set Parting Line Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Parting_Line_Feature_Data_Example_VBNET.htm)
- [Get and Set Parting Line Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Parting_Line_Feature_Data_Example_VB.htm)

## See Also

- `IPartingLineFeatureData.GetEntitiesToSplit`
- `IPartingLineFeatureData.ISetEntitiesToSplit`
- `IPartingLineFeatureData.SetEntitiesToSplit`
- `IPartingLineFeatureData.SplitFaces`
- `IPartingLineFeatureData.SplitFacesOption`
