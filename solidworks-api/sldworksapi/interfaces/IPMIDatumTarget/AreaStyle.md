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

SOLIDWORKS 2019 FCS, Revision Number 27.0

## Examples

See the IAnnotation::GetPMIData example.

## See Also

- `IPMIDatumTarget.Diameter`
- `IPMIDatumTarget.Height`
- `IPMIDatumTarget.Width`
