---
type: method
interface: IShutOffSurfaceFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, selections]
---

# IShutOffSurfaceFeatureData.ReleaseSelectionAccess

Releases access to the selections that define this shut-off surface feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IShutOffSurfaceFeatureData::AccessSelections puts the model in a rollback state to allow access to the selections that define the feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did modify the feature.

## Availability

SOLIDWORKS 2005 SP0 and later

## Examples

- [IShutOffSurfaceFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IShutOffSurfaceFeatureData.html)
