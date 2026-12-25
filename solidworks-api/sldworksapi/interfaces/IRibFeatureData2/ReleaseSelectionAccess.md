---
type: method
interface: IRibFeatureData2
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features, selections]
---

# IRibFeatureData2.ReleaseSelectionAccess

Releases access to the selections that define this rib feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IRibFeatureData2::AccessSelections and IRibFeatureData2::IAccessSelections put the model in a rollback state to allow access to the selections that define the feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did modify the feature.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0
