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

SOLIDWORKS 2019 SP0 and later

## Examples

- [IAnnotation::GetPMIData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAnnotation~GetPMIData.html)
