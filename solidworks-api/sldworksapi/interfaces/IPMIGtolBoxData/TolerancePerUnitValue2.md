---
type: property
interface: IPMIGtolBoxData
member: TolerancePerUnitValue2
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
readonly: false
---

# IPMIGtolBoxData.TolerancePerUnitValue2

Gets the tolerance 2 per unit area in this PMI Gtol frame box.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Double TolerancePerUnitValue2 {get; set;}
```

## Return Value

Tolerance 2 per unit area

## Remarks

This property is valid only if:
- IPMIFrameData::GeometricCharacteristic returns swGeometricCharacteristic_e
  - swGeometricCharacteristic_Flatness
  - swGeometricCharacteristic_Straightness
- IPMIGtolBoxData::TolerancePerUnitType returns swPMITolPerUnitAreaType_e.swPMITolPerUnitType_Rectangular.

If IPMIGtolBoxData::TolerancePerUnitType returns swPMITolPerUnitAreaType_e.swPMITolPerUnitType_Rectangular, use this property and IPMIGtolBoxData::TolerancePerUnitValue1 to calculate the unit area value. Then divide IPMIGtolBoxData::TolValue by the unit area value to get the tolerance per unit area value.

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IAnnotation::GetPMIData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAnnotation~GetPMIData.html)

## See Also

- `IPMIGtolBoxData.Unit`
