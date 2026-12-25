---
type: method
interface: IBendsFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001 SP1
categories: [features, selections]
---

# IBendsFeatureData.ReleaseSelectionAccess

Releases access to the selections that describe this Flatten-Bends/Process-Bends feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IBendsFeatureData::AccessSelections and IBendsFeatureData::IAccessSelections2 puts the model into a rollback state to allow access to the selections that define the Bends feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did.

## Availability

SOLIDWORKS 2001 SP1, Revision Number 9.1
