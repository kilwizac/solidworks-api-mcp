---
type: method
interface: IShellFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, selections]
---

# IShellFeatureData.ReleaseSelectionAccess

Releases access to the selections used to define this shell feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IShellFeatureData::AccessSelections and IShellFeatureData::IAccessSelections put the model in a rollback state to allow access to the selections that define the feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did modify the feature.

## Availability

SOLIDWORKS 2001Plus SP0 and later

## Examples

- [IShellFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IShellFeatureData.html)
