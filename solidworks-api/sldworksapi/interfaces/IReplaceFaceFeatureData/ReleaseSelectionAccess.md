---
type: method
interface: IReplaceFaceFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, geometry, selections]
---

# IReplaceFaceFeatureData.ReleaseSelectionAccess

Releases access to the selections in this feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IReplaceFaceFeatureData::AccessSelections and IRepalceFaceFeatureData::IAccessSelections put the model in a rollback state to allow access to the selections that define the feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did modify the feature.

## Availability

SOLIDWORKS 2001Plus SP0 and later

## Examples

- [IReplaceFaceFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IReplaceFaceFeatureData.html)
