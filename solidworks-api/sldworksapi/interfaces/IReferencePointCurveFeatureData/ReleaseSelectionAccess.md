---
type: method
interface: IReferencePointCurveFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, selections]
---

# IReferencePointCurveFeatureData.ReleaseSelectionAccess

Releases access to the selections that define this reference-point curve feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IReferencePointCurveFeatureData::AccessSelections puts the model in a rollback state to allow access to the selections that define the feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did modify the feature.

## Availability

SOLIDWORKS 2003 SP0 and later

## Examples

- [IReferencePointCurveFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IReferencePointCurveFeatureData.html)
