---
type: property
interface: IPMIDimensionItem
member: TolType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
readonly: false
---

# IPMIDimensionItem.TolType

Gets the tolerance type of this PMI dimension item.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Int32 TolType {get; set;}
```

## Return Value

Tolerance type as defined in swTolType_e

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## Examples

See the IAnnotation::GetPMIData example.

## See Also

- `IPMIDimensionItem.MaxVariation`
- `IPMIDimensionItem.MinVariation`
- `IPMIDimensionItem.TolerancePrecision`
