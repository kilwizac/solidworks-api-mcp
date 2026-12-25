---
type: property
interface: IPMIGtolFrameDatum
member: DatumLinkedModifier1
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
readonly: false
---

# IPMIGtolFrameDatum.DatumLinkedModifier1

Gets the modifier of the first linked datum of this Gtol frame datum.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Int32 DatumLinkedModifier1 {get; set;}
```

## Return Value

First linked datum material modifier as defined in swMaterialModifier_e

## Remarks

Use IPMIGtolFrameDatum::DatumLinkedModifierValue1 to get this linked datum's modifier value, if one exists.

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IAnnotation::GetPMIData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAnnotation~GetPMIData.html)
