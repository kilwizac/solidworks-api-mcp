---
type: method
interface: ICosmeticWeldBeadFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [features, selections]
---

# ICosmeticWeldBeadFeatureData.ReleaseSelectionAccess

Releases access to the selections that define this cosmetic weld bead feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

ICosmeticWeldBeadFeatureData::AccessSelections puts the model into a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature. Use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did.

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0
