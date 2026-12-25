---
type: property
interface: IPMIDatumTarget
member: Diameter
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
readonly: false
---

# IPMIDatumTarget.Diameter

Gets the PMI datum target diameter.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Double Diameter {get; set;}
```

## Return Value

Datum target diameter

## Remarks

This property is valid only if IPMIDatumTarget::AreaStyle is set to swPMIDatumTargetAreaStyle_e.swPMIDatumTargetAreaStyle_X or swPMIDatumTargetAreaStyle_Circular.

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IAnnotation::GetPMIData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAnnotation~GetPMIData.html)

## See Also

- `IPMIDatumTarget.Unit`
