---
type: method
interface: ILocalSketchPatternFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features, selections, sketches]
---

# ILocalSketchPatternFeatureData.ReleaseSelectionAccess

Releases access to the selections for this sketch-driven component pattern feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

ILocalSketchPatternFeatureData::AccessSelections puts the model into a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition if you did.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0
