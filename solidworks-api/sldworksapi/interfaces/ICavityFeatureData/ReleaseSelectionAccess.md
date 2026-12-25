---
type: method
interface: ICavityFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, selections]
---

# ICavityFeatureData.ReleaseSelectionAccess

Releases access to the selections that define this cavity feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

ICavityFeatureData::AccessSelections puts the model into a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13
