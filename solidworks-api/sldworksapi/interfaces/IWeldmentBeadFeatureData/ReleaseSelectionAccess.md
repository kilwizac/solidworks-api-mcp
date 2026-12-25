---
type: method
interface: IWeldmentBeadFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features, selections]
---

# IWeldmentBeadFeatureData.ReleaseSelectionAccess

Releases access to the selections that define this weld bead.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IWeldmentBeadFeatureData::AccessSelections puts the model in a rollback state to allow access to the selections that define the feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did modify the feature.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0
