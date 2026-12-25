---
type: property
interface: IPMIDatumTarget
member: MovableStyle
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
readonly: false
---

# IPMIDatumTarget.MovableStyle

Gets the movable style of this PMI datum target.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Int32 MovableStyle {get; set;}
```

## Return Value

Movable style as defined in swPMIDatumTargetMovableStyle_e

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## Examples

See the IAnnotation::GetPMIData example.
