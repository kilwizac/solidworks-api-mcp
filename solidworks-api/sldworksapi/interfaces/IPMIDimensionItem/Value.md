---
type: property
interface: IPMIDimensionItem
member: Value
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
readonly: false
---

# IPMIDimensionItem.Value

Gets the primary value of this PMI dimension item.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Double Value {get; set;}
```

## Return Value

Primary value of this PMI dimension item

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## Examples

See the IAnnotation::GetPMIData example.

## See Also

- `IPMIDimensionItem.ValuePrecision`
- `IPMIDimensionItem.Unit`
