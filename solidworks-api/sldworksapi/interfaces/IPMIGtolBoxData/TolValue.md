---
type: property
interface: IPMIGtolBoxData
member: TolValue
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
readonly: false
---

# IPMIGtolBoxData.TolValue

Gets the tolerance value in this PMI Gtol frame box.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Double TolValue {get; set;}
```

## Return Value

Tolerance value

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IAnnotation::GetPMIData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAnnotation~GetPMIData.html)

## See Also

- `IPMIGtolBoxData.Unit`
- `IPMIGtolBoxData.TolerancePerUnitType`
- `IPMIGtolBoxData.TolerancePerUnitValue1`
- `IPMIGtolBoxData.TolerancePerUnitValue2`
