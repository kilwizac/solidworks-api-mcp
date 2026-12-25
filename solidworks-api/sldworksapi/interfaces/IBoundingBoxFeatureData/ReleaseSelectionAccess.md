---
type: method
interface: IBoundingBoxFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [features, selections]
---

# IBoundingBoxFeatureData.ReleaseSelectionAccess

Releases access to the selections for this bounding box feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IBoundingBoxFeatureData::AccessSelections puts the model into a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition if you did.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0
