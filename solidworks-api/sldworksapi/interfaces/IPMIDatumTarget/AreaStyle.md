---
type: property
interface: IPMIDatumTarget
member: AreaStyle
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
readonly: false
---

# IPMIDatumTarget.AreaStyle

Gets the area style of this PMI datum target.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Int32 AreaStyle {get; set;}
```

## Return Value

Target area as defined in swPMIDatumTargetAreaStyle_e

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IAnnotation::GetPMIData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAnnotation~GetPMIData.html)

## See Also

- `IPMIDatumTarget.Diameter`
- `IPMIDatumTarget.Height`
- `IPMIDatumTarget.Width`
