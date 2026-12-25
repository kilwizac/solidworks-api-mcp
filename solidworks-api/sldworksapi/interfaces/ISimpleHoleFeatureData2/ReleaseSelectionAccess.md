---
type: method
interface: ISimpleHoleFeatureData2
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, selections]
---

# ISimpleHoleFeatureData2.ReleaseSelectionAccess

Releases access to the selections that define the simple hole feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

ISimpleHoleFeatureData2::AccessSelections and ISimpleHoleFeatureData2::IAccessSelections put the model in a rollback state to allow access to the selections that define the feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did modify the feature.

## Availability

SOLIDWORKS 2001Plus SP0 and later

## Examples

- [ISimpleHoleFeatureData2](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.ISimpleHoleFeatureData2.html)
