---
type: method
interface: IMirrorComponentFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [assemblies, features, selections]
---

# IMirrorComponentFeatureData.ReleaseSelectionAccess

Releases access to the selections used to define this mirror component feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IMirrorComponentFeatureData::AccessSelections puts the model in a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0
