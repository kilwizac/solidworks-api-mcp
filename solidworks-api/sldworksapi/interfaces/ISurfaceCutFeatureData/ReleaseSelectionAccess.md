---
type: method
interface: ISurfaceCutFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, selections]
---

# ISurfaceCutFeatureData.ReleaseSelectionAccess

Releases access to the selections that created this surface-cut feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

To access this interface, you must declare it as SurfCutFeatureData or ISurfCutFeatureData.

ISurfaceCutFeatureData::AccessSelections and ISurfaceCutFeatureData::IAccessSelections put the model in a rollback state to allow access to the selections that define the feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did modify the feature.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
