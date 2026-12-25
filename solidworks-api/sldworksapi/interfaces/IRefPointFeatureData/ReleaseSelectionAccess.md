---
type: method
interface: IRefPointFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features, selections]
---

# IRefPointFeatureData.ReleaseSelectionAccess

Releases access to the selections that created this reference point feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IRefPointFeatureData::AccessSelections and IRefPointFeatureData::IAccessSelections put the model in a rollback state to allow access to the selections that define the feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did modify the feature.

## Availability

SOLIDWORKS 2004 SP0 and later

## Examples

- [IRefPointFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IRefPointFeatureData.html)
