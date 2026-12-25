---
type: method
interface: IBeltChainFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features, selections]
---

# IBeltChainFeatureData.ReleaseSelectionAccess

Releases access to the selections used to define this belt/chain assembly feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IBeltChainFeatureData::AccessSelections puts the model into a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did.

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [IBeltChainFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IBeltChainFeatureData.html)
