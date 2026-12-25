---
type: method
interface: IDomeFeatureData2
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [features, selections]
---

# IDomeFeatureData2.ReleaseSelectionAccess

Releases access to the selections used to define this dome feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IDomeFeatureData2::AccessSelections and IDomeFeatureData2::IAccessSelections put the model into a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did.
