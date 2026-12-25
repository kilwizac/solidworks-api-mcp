---
type: method
interface: ISurfaceRadiateFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP2
categories: [features, selections]
---

# ISurfaceRadiateFeatureData.ReleaseSelectionAccess

Releases access to the selections that define this surface radiate feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

ISurfaceRadiateFeatureData::AccessSelections and ISurfaceRadiateFeatureData::IAccessSelections put the model in a rollback state to allow access to the selections that define the feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did modify the feature.

## Availability

SOLIDWORKS 2001Plus SP2 and later

## Examples

- [ISurfaceRadiateFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISurfaceRadiateFeatureData.html)
