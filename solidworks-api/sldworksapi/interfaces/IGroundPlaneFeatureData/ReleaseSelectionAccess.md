---
type: method
interface: IGroundPlaneFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies, features, selections]
---

# IGroundPlaneFeatureData.ReleaseSelectionAccess

Releases access to the selections that define this ground plane feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IGroundPlaneFeatureData::AccessSelections puts the model into a rollback state to allow access to the selections that define this ground plane feature.

Use this method to restore the rollback state if you did not modify the ground plane feature, or use IFeature::ModifyDefinition if you did modify the ground plane feature.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0
