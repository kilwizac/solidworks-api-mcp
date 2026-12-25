---
type: property
interface: IPMIGtolBoxData
member: ToleranceZoneModifier
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
readonly: false
---

# IPMIGtolBoxData.ToleranceZoneModifier

Gets the tolerance zone modifier in this PMI Gtol frame box.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Int32 ToleranceZoneModifier {get; set;}
```

## Return Value

Tolerance zone modifier as defined in swToleranceZoneModifier_e

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IAnnotation::GetPMIData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAnnotation~GetPMIData.html)
