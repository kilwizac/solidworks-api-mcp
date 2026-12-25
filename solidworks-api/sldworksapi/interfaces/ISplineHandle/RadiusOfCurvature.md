---
type: property
interface: ISplineHandle
member: RadiusOfCurvature
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
readonly: false
---

# ISplineHandle.RadiusOfCurvature

Gets or sets the radius of curvature at any spline point.

## Signature

```csharp
System.Double RadiusOfCurvature {get; set;}
```

## Return Value

Radius of curvature

## Remarks

Curvature control must be enabled for this property to have an effect. Use ISplineHandle::CurvatureControlled to see if curvature control is enabled or to set curvature control for this spline handle.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

See the ISplineHandle examples.

## See Also

- `ISplineHandle.Curvature`
