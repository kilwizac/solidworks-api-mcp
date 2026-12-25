---
type: property
interface: IPMIDatumTarget
member: Width
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
readonly: false
---

# IPMIDatumTarget.Width

Gets the PMI datum target width.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Double Width {get; set;}
```

## Return Value

Datum target width

## Remarks

This property is valid only if IPMIDatumTarget::AreaStyle is set to swPMIDatumTargetAreaStyle_e.swPMIDatumTargetAreaStyle_Rectangular.

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IAnnotation::GetPMIData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAnnotation~GetPMIData.html)

## See Also

- `IPMIDatumTarget.Unit`
