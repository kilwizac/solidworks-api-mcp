---
type: property
interface: IPMIDimensionItem
member: Unit
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
readonly: false
---

# IPMIDimensionItem.Unit

Gets the units of this PMI dimension item.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Int32 Unit {get; set;}
```

## Return Value

Units of dimension as defined in swPMIUnit_e

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IAnnotation::GetPMIData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAnnotation~GetPMIData.html)

## See Also

- `IPMIDimensionItem.Value`
- `IPMIDimensionItem.MaxVariation`
- `IPMIDimensionItem.MinVariation`
- `IPMIDimensionItem.TolerancePrecision`
- `IPMIDimensionItem.ValuePrecision`
