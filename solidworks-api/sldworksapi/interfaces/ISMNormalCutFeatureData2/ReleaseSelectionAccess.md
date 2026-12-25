---
type: method
interface: ISMNormalCutFeatureData2
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [features, selections]
---

# ISMNormalCutFeatureData2.ReleaseSelectionAccess

Releases access to the selections that define this sheet metal Normal Cut feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

ISMNormalCutFeatureData2::AccessSelections puts the model in a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition if you did modify the feature.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0
