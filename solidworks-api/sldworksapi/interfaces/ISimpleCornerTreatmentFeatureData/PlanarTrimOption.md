---
type: property
interface: ISimpleCornerTreatmentFeatureData
member: PlanarTrimOption
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [features]
readonly: false
---

# ISimpleCornerTreatmentFeatureData.PlanarTrimOption

Gets and sets the planar trim option for this simple corner treatment feature.

## Signature

```csharp
System.Int32 PlanarTrimOption {get; set;}
```

## Return Value

Planar trim option as defined by swCornerTreatmentPlanarTrimOptions_e

## Remarks

This property is valid only if:
- ISimpleCornerTreatmentFeatureData::CornerTreatmentTrimType is set to swCornerTreatmentTrimType_e.swCornerTreatmentTrim_PlanarTrim.

-and -

- ISimpleCornerTreatmentFeatureData::PlanarTrimToolType is set to swCornerTreatmentPlanarTrimToolType_e.swCornerTreatmentPlanarTrimTool_Automatic.

## Availability

SOLIDWORKS 2023 SP0 and later

## Examples

- [ICornerManagementFolder](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ICornerManagementFolder.html)
