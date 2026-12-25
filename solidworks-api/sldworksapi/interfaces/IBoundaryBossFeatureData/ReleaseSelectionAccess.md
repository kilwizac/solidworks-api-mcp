---
type: method
interface: IBoundaryBossFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features, selections]
---

# IBoundaryBossFeatureData.ReleaseSelectionAccess

Releases access to the selections for this boundary feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IBoundaryBossFeatureData::AccessSelections puts the model into a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition if you did.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0
