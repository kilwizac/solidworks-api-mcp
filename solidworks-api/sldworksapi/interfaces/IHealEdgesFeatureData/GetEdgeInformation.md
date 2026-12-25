---
type: method
interface: IHealEdgesFeatureData
member: GetEdgeInformation
returns: void
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features, geometry]
---

# IHealEdgesFeatureData.GetEdgeInformation

Gets the number of edges before healing and the number of edges after healing.

## Signature

```csharp
void GetEdgeInformation(out System.Int32 EdgeCountBefore, out System.Int32 EdgeCountAfter)
```

## Parameters

- `EdgeCountBefore` (System.Int32): Number of edges before healing
- `EdgeCountAfter` (System.Int32): Number of edges after healing

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Modify Heal Edges Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Modify_Heal_Edges_Feature_Example_VB.htm)
- [Get Heal Edges Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Heal_Edges_Feature_Data_Example_CSharp.htm)
- [Get Heal Edges Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Heal_Edges_Feature_Data_Example_VBNET.htm)
- [Get Heal Edges Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Heal_Edges_Feature_Data_Example_VB.htm)
