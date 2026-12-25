---
type: method
interface: IPartingLineFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, selections]
---

# IPartingLineFeatureData.ReleaseSelectionAccess

Releases access to the selections that define this parting line feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IPartingLineFeatureData::AccessSelections puts the model in a rollback state to allow access to the selections that define the parting line feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did modify the feature.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0
