---
type: method
interface: IFillSurfaceFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, selections]
---

# IFillSurfaceFeatureData.ReleaseSelectionAccess

Releases access to selections that define this fill-surface feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IFillSurfaceFeatureData::AccessSelections and IFillSurfaceFeatureData::IAccessSelections put the model into a rollback state to allow access to the selections that define the fill-surface feature.

Use this method to restore the rollback state if you did not modify the fill-surface feature, or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did modify the fill-surface feature.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0
