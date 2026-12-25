---
type: method
interface: IHoleSeriesFeatureData2
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features, selections]
---

# IHoleSeriesFeatureData2.ReleaseSelectionAccess

Releases access to the selections that define this hole series feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IHoleSeriesFeatureData2::AccessSelections and IHoleSeriesFeatureData2::IAccessSelections put the model into a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature. Use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did.

## Availability

SOLIDWORKS 2014 SP0 and later

## Examples

- [IHoleSeriesFeatureData2](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IHoleSeriesFeatureData2.html)
