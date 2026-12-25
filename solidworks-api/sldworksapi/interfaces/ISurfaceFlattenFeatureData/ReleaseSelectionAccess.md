---
type: method
interface: ISurfaceFlattenFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features, selections]
---

# ISurfaceFlattenFeatureData.ReleaseSelectionAccess

Releases access to the selections for this surface-flatten feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

ISurfaceFlattenFeatureData::AccessSelections puts the model in a rollback state to allow access to the selections that define the feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition if you did modify the feature.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Get Data for Surface-flatten Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Data_for_Surface_Flatten_Feature_Example_CSharp.htm)
- [Get Data for Surface-flatten Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Data_for_Surface_Flatten_Feature_Example_VBNET.htm)
- [Get Data for Surface-flatten Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Data_for_Surface_Flatten_Feature_Example_VB.htm)
