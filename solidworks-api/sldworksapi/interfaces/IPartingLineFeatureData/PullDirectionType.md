---
type: property
interface: IPartingLineFeatureData
member: PullDirectionType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: true
---

# IPartingLineFeatureData.PullDirectionType

Gets the type of entity indicating the direction of pull.

## Signature

```csharp
System.Int32 PullDirectionType {get;}
```

## Return Value

Type of entity indicating the direction of pull as defined in swSelectType_e:
- swSelEDGES
- swSelFACES
- swSelDATUMAXES
- swSelDATUMPLANES

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Get and Set Parting Line Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Parting_Line_Feature_Data_Example_CSharp.htm)
- [Get and Set Parting Line Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Parting_Line_Feature_Data_Example_VBNET.htm)
- [Get and Set Parting Line Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Parting_Line_Feature_Data_Example_VB.htm)

## See Also

- `IPartingLineFeatureData.DraftAnalysis`
- `IPartingLineFeatureData.PullDirection`
- `IPartingLineFeatureData.PullDirectionBase`
