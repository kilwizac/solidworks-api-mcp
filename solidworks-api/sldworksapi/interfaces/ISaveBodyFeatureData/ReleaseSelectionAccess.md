---
type: method
interface: ISaveBodyFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [features, file-io, geometry, selections]
---

# ISaveBodyFeatureData.ReleaseSelectionAccess

Releases access to the selections that define this Save Bodies feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

ISaveBodiesFeatureData::AccessSelections puts the model in a rollback state to allow access to the selections that define the feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did modify the feature.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Get Number of Bodies in Save Bodies Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Number_of_Bodies_in_Save_Bodies_Feature_Example_VB.htm)
