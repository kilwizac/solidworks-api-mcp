---
type: method
interface: ITabAndSlotFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [features, selections]
---

# ITabAndSlotFeatureData.ReleaseSelectionAccess

Releases access to the selections for this Tab and Slot feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

ITabAndSlotFeatureData::AccessSelections puts the model in a rollback state to allow access to the selections that define the feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did modify the feature.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0
