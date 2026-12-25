---
type: method
interface: ICornerTreatmentFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [features, selections]
---

# ICornerTreatmentFeatureData.ReleaseSelectionAccess

Releases access to the selections that define this corner treatment feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

ICornerTreatmentFeatureData::AccessSelections puts the model into a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition if you did.

## Availability

SOLIDWORKS 2023 FCS, Revision Number 31

## Examples

See the ICornerManagementFolder examples.
