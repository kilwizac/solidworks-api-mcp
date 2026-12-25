---
type: method
interface: ISurfaceTrimFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP2
categories: [features, selections]
---

# ISurfaceTrimFeatureData.ReleaseSelectionAccess

Releases access to the selections that created this surface trim feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

ISurfaceTrimFeatureData::AccessSelections and ISurfaceTrimFeatureData::IAccessSelections put the model in a rollback state to allow access to the selections that define the feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did modify the feature.

## Availability

SOLIDWORKS 2001Plus SP2 and later

## Examples

- [ISurfaceTrimFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISurfaceTrimFeatureData.html)
