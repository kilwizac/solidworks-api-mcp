---
type: method
interface: IHoleSeriesFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: true
since_version: 2008 SP0
categories: [features, selections]
---

# IHoleSeriesFeatureData.ReleaseSelectionAccess

Obsolete. Superseded by IHoleSeriesFeatureData2::ReleaseSelectionAccess.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IHoleSeriesFeatureData::AccessSelections and IHoleSeriesFeatureData::IAccessSelections put the model into a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition or IFeature::IModifyDefintion2 if you did.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
