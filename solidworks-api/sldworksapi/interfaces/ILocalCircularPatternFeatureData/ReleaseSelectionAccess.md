---
type: method
interface: ILocalCircularPatternFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features, selections]
---

# ILocalCircularPatternFeatureData.ReleaseSelectionAccess

Releases access to the selections for this circular component pattern feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

ILocalCircularPatternFeatureData::AccessSelections puts the model into a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition if you did.

## Availability

SOLIDWORKS 2001 SP2, Revision Number 9.2
