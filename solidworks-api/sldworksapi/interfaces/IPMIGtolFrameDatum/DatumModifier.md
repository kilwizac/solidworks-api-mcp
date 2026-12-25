---
type: property
interface: IPMIGtolFrameDatum
member: DatumModifier
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
readonly: false
---

# IPMIGtolFrameDatum.DatumModifier

Gets the material modifier of this Gtol frame datum.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Int32 DatumModifier {get; set;}
```

## Return Value

Datum material modifier as defined in swMaterialModifier_e

## Remarks

Use IPMIGtolFrameDatum::DatumModifierValue to get this datum modifier's value, if one exists.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## Examples

See the IAnnotation::GetPMIData example.
