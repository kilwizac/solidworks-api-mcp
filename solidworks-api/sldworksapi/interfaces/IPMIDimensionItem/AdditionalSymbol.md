---
type: property
interface: IPMIDimensionItem
member: AdditionalSymbol
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
readonly: false
---

# IPMIDimensionItem.AdditionalSymbol

Gets the tolerance zone modifier for this PMI dimension item.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Int32 AdditionalSymbol {get; set;}
```

## Return Value

Tolerance zone modifier as defined in swToleranceZoneModifier_e

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## Examples

See the IAnnotation::GetPMIData example.
