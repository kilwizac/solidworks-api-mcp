---
type: method
interface: ILinearPatternFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features, selections]
---

# ILinearPatternFeatureData.ReleaseSelectionAccess

Releases access to the selections that created this linear pattern.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

ILinearPatternFeatureData::AccessSelections and ILinearPatternFeatureData::IAccessSelections2 put the model into a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0
