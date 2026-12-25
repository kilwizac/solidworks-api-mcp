---
type: method
interface: ILocalLinearPatternFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features, selections]
---

# ILocalLinearPatternFeatureData.ReleaseSelectionAccess

Releases access to the selections that created this linear component pattern feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

ILocalLinearPatternFeatureData::AccessSelections and ILocalLinearPatternFeatureData::IAccessSelections2 put the model into a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition or IFeature::IModifyDefintion2 if you did.

## Availability

SOLIDWORKS 2001 SP2, Revision Number 9.2
