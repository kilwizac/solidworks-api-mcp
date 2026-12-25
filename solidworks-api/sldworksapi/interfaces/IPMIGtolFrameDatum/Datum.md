---
type: property
interface: IPMIGtolFrameDatum
member: Datum
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
readonly: false
---

# IPMIGtolFrameDatum.Datum

Gets the Gtol frame datum.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.String Datum {get; set;}
```

## Return Value

Gtol frame datum

## Remarks

In the Geometric Tolerance Properties dialog, you can specify up to two datums linked to the Primary, Secondary, and Tertiary datums. Click the drop-down selector next to each datum field to pop up a linked datum dialog where you can specify the linked datums and their material modifiers.

This property gets the primary, secondary, or tertiary datum. Use IPMIGtolFrameDatum::DatumLinked1 and IPMIGtolFrameDatum::DatumLinked2 to get the datums linked to this datum.

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IAnnotation::GetPMIData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAnnotation~GetPMIData.html)
