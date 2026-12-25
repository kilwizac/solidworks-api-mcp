---
type: method
interface: IHealEdgesFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features, geometry, selections]
---

# IHealEdgesFeatureData.ReleaseSelectionAccess

Releases access to the selections that describe this heal edges feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IHealEdgesFeatureData::AccessSelections puts the model into a rollback state to allow access to the selections that define the heal edges feature.

Use this method to restore the rollback state if you did not modify the fill-surface feature, or use IFeature::ModifyDefinition if you did modify the heal edges feature.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Get Heal Edges Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Heal_Edges_Feature_Data_Example_CSharp.htm)
- [Get Heal Edges Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Heal_Edges_Feature_Data_Example_VBNET.htm)
- [Get Heal Edges Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Heal_Edges_Feature_Data_Example_VB.htm)
