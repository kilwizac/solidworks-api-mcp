---
type: property
interface: IPMIGtolBoxData
member: TolerancePerUnitType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
readonly: false
---

# IPMIGtolBoxData.TolerancePerUnitType

Gets the tolerance per unit area type in this PMI Gtol frame box.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Int32 TolerancePerUnitType {get; set;}
```

## Return Value

Tolerance per unit area type as defined in swPMITolPerUnitAreaType_e

## Remarks

This property is valid only if IPMIFrameData::GeometricCharacteristic returns swGeometricCharacteristic_e:
- swGeometricCharacteristic_Flatness
- swGeometricCharacteristic_Straightness

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IAnnotation::GetPMIData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAnnotation~GetPMIData.html)

## See Also

- `IPMIGtolBoxData.TolerancePerUnitValue1`
- `IPMIGtolBoxData.TolerancePerUnitValue2`
- `IPMIGtolBoxData.TolValue`
