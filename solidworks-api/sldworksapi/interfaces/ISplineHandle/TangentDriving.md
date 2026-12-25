---
type: property
interface: ISplineHandle
member: TangentDriving
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
readonly: false
---

# ISplineHandle.TangentDriving

Enables or disables spline control using tangent magnitude, tangent radial direction, and tangent polar direction.

## Signature

```csharp
System.Boolean TangentDriving {get; set;}
```

## Return Value

True to enable spline control using tangent magnitude and tangent radial, false to not

## Availability

SOLIDWORKS 2007 SP0 and later

## Examples

- [ISplineHandle](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISplineHandle.html)

## See Also

- `ISplineHandle.TangentMagnitude`
- `ISplineHandle.TangentPolarDirection`
- `ISplineHandle.TangentRadialDirection`
