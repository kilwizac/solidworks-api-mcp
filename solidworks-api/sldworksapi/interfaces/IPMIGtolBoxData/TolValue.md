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

SOLIDWORKS 2019 FCS, Revision Number 27.0

## Examples

See the IAnnotation::GetPMIData example.

## See Also

- `IPMIGtolBoxData.Unit`
- `IPMIGtolBoxData.TolerancePerUnitType`
- `IPMIGtolBoxData.TolerancePerUnitValue1`
- `IPMIGtolBoxData.TolerancePerUnitValue2`
