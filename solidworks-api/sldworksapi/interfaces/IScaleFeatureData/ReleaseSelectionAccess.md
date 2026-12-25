---
type: method
interface: IScaleFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, selections]
---

# IScaleFeatureData.ReleaseSelectionAccess

Releases access to the selections used to define the scale feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IScaleFeatureData::AccessSelections and IScaleFeatureData::IAccessSelections put the model in a rollback state to allow access to the selections that define the feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did modify the feature.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get Faces Affected By Scale Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Faces_Affected_by_Scale_Feature_Example_VB.htm)
