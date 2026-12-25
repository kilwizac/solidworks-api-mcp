---
type: property
interface: IPMIDatumFeature
member: Shape
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions, features]
readonly: false
---

# IPMIDatumFeature.Shape

Gets the PMI datum shape.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Int32 Shape {get; set;}
```

## Return Value

PMI datum shape as defined in swPMIDatumShape_e

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IAnnotation::GetPMIData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAnnotation~GetPMIData.html)
