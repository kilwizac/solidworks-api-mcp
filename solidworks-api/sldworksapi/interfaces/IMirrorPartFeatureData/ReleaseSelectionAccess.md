---
type: method
interface: IMirrorPartFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features, parts, selections]
---

# IMirrorPartFeatureData.ReleaseSelectionAccess

Releases access to the selections used to define the mirror part feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IMirrorPartFeatureData::AccessSelections puts the model in a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did.

## Availability

SOLIDWORKS 2014 SP0 and later

## Examples

- [IMirrorPartFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IMirrorPartFeatureData.html)
