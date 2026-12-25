---
type: method
interface: IConvertSolidFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2025 SP2
categories: [features, selections]
---

# IConvertSolidFeatureData.ReleaseSelectionAccess

Releases access to selections that describe this convert solid feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IConvertSolidFeatureData::AccessSelections puts the model into a rollback state to allow access to the selections that define the convert solid feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition if you did.

## Availability

SOLIDWORKS 2025 SP02, Revision Number 33.2
