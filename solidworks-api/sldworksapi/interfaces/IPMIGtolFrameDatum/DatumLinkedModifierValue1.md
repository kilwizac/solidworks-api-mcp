---
type: property
interface: IPMIGtolFrameDatum
member: DatumLinkedModifierValue1
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
readonly: false
---

# IPMIGtolFrameDatum.DatumLinkedModifierValue1

Gets the value of the modifier of the first linked datum of this Gtol frame datum.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Double DatumLinkedModifierValue1 {get; set;}
```

## Return Value

Value of the first linked datum modifier

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## Examples

See the IAnnotation::GetPMIData example.
