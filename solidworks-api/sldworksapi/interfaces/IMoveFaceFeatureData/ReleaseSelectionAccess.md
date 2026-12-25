---
type: method
interface: IMoveFaceFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features, geometry, selections]
---

# IMoveFaceFeatureData.ReleaseSelectionAccess

Releases access to the selections that define this Move Face feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IMoveFaceFeatureData::AccessSelections puts the model in a rollback state to allow access to the selections that define the Move Face feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did modify the feature.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0
