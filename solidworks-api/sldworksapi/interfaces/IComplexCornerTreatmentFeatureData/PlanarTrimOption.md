---
type: property
interface: IComplexCornerTreatmentFeatureData
member: PlanarTrimOption
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [features]
readonly: false
---

# IComplexCornerTreatmentFeatureData.PlanarTrimOption

Gets and sets the planar trim option for this complex corner treatment feature.

## Signature

```csharp
System.Int32 PlanarTrimOption {get; set;}
```

## Return Value

Planar trim option as defined by swCornerTreatmentPlanarTrimOptions_e

## Remarks

This property is valid only if IComplexCornerTreatmentFeatureData::PlanarTrimToolType is set to swCornerTreatmentPlanarTrimToolType_e.swAutomatic.

## Availability

SOLIDWORKS 2023 SP0 and later

## Examples

- [ICornerManagementFolder](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ICornerManagementFolder.html)
