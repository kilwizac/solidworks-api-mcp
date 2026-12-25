---
type: method
interface: ILoftedBendsFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, selections]
---

# ILoftedBendsFeatureData.ReleaseSelectionAccess

Releases access to the selections for this lofted bends feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

ILoftedBendsFeatureData::AccessSelections and ILoftedBendsFeatureData::IAccessSelections put the model into a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition or IFeature::IModifyDefintion2 if you did.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0
