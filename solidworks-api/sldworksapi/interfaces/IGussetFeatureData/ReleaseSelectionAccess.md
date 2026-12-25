---
type: method
interface: IGussetFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, selections]
---

# IGussetFeatureData.ReleaseSelectionAccess

Releases access to the selections that define this gusset feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IGussetFeatureData::AccessSelections puts the model into a rollback state to allow access to the selections that define this gusset feature.

Use this method to restore the rollback state if you did not modify the gusset feature, or use IFeature::ModifyDefinition if you did modify the gusset feature.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Get Gusset Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Gusset_Feature_Data_Example_CSharp.htm)
- [Get Gusset Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Gusset_Feature_Data_Example_VBNET.htm)
- [Get Gusset Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Gusset_Feature_Data_Example_VB.htm)
