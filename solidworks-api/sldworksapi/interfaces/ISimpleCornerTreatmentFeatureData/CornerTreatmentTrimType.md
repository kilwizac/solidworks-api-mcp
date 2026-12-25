---
type: property
interface: ISimpleCornerTreatmentFeatureData
member: CornerTreatmentTrimType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [features]
readonly: false
---

# ISimpleCornerTreatmentFeatureData.CornerTreatmentTrimType

Gets and sets the corner treatment trim type for this simple corner treatment feature.

## Signature

```csharp
System.Int32 CornerTreatmentTrimType {get; set;}
```

## Return Value

Corner treatment trim type as defined by swCornerTreatmentTrimType_e

## Remarks

This property is valid only for swCornerTreatmentTrimType_e.:
- swCornerTreatmentTrim_BodyTrim
- swCornerTreatmentTrim_PlanarTrim

## Availability

SOLIDWORKS 2023 SP0 and later

## Examples

- [ICornerManagementFolder](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ICornerManagementFolder.html)
