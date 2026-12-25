---
type: method
interface: IThreadFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features, selections]
---

# IThreadFeatureData.ReleaseSelectionAccess

Releases the selections that created this thread feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IThreadFeatureData::AccessSelections puts the model in a rollback state to allow access to the selections that define the feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition if you did modify the feature.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0
