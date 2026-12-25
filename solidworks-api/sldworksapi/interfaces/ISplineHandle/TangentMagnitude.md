---
type: property
interface: ISplineHandle
member: TangentMagnitude
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
readonly: false
---

# ISplineHandle.TangentMagnitude

Gets or sets the weight for the tangency magnitude in the specified direction for this spline handle.

## Signature

```csharp
System.Double TangentMagnitude(System.Int32 WhichDirection) {get; set;}
```

## Parameters

- `WhichDirection` (System.Int32): Direction as defined in swTangentMagnitudeDirection_e

## Return Value

Weight for the tangency magnitude in the specified direction

## Availability

SOLIDWORKS 2007 SP0 and later

## Examples

- [ISplineHandle](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISplineHandle.html)

## See Also

- `ISplineHandle.TangentDriving`
- `ISplineHandle.TangentPolarDirection`
- `ISplineHandle.TangentRadialDirection`
