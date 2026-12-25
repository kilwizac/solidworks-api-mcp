---
type: method
interface: ISMNormalCutFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: true
since_version: 2018 SP0
categories: [features, selections]
---

# ISMNormalCutFeatureData.ReleaseSelectionAccess

Obsolete. See ISMNormalCutFeatureData2.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

ISMNormalCutFeatureData::AccessSelections puts the model in a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition if you did modify the feature.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0
