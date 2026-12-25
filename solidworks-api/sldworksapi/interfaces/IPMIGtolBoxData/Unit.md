---
type: property
interface: IPMIGtolBoxData
member: Unit
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
readonly: false
---

# IPMIGtolBoxData.Unit

Gets the units of tolerance for this PMI Gtol frame box.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Int32 Unit {get; set;}
```

## Return Value

Units of tolerance as defined in swPMIUnit_e

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## Examples

See the IAnnotation::GetPMIData example.

## See Also

- `IPMIGtolBoxData.TolerancePerUnitValue1`
- `IPMIGtolBoxData.TolerancePerUnitValue2`
- `IPMIGtolBoxData.TolValue`
- `IPMIGtolBoxData.GetTolTypeValues`
