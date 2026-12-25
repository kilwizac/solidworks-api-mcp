---
type: method
interface: IProjectionCurveFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features, selections]
---

# IProjectionCurveFeatureData.ReleaseSelectionAccess

Releases access to the selections that created this projected curve.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IProjectionCurveFeatureData::AccessSelections and IProjectionCurveFeatureData::IAccessSelections2 put the model in a rollback state to allow access to the selections that define the feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did modify the feature.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0
