---
type: method
interface: ISurfacePlanarFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features, selections]
---

# ISurfacePlanarFeatureData.ReleaseSelectionAccess

Releases access to the selections for this planar surface feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

ISurfacePlanarFeatureData::AccessSelections and ISurfacePlanarFeatureData::IAccessSelections put the model in a rollback state to allow access to the selections that define the feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did modify the feature.

## Availability

SOLIDWORKS 2001Plus SP1 and later

## Examples

- [ISurfacePlanarFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISurfacePlanarFeatureData.html)
