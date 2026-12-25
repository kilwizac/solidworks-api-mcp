---
type: method
interface: IDeleteFaceFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [features, geometry, selections]
---

# IDeleteFaceFeatureData.ReleaseSelectionAccess

Releases access to selections that describe the DeleteFace feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IDeleteFaceFeatureData::AccessSelections and IDeleteFaceFeatureData::IAccessSelections put the model into a rollback state to allow access to the selections that define the DeleteFace feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0
