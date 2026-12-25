---
type: property
interface: ISplineHandle
member: Curvature
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
readonly: false
---

# ISplineHandle.Curvature

Gets or sets the degree of curvature at any point where curvature control was added.

## Signature

```csharp
System.Double Curvature {get; set;}
```

## Return Value

Degree of curvature

## Remarks

Curvature control must be enabled for this property to have an effect. Use ISplineHandle::CurvatureControlled to see if curvature control is enabled or to set curvature control for this spline handle.

## Availability

SOLIDWORKS 2007 SP0 and later

## Examples

- [ISplineHandle](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISplineHandle.html)

## See Also

- `ISplineHandle.RadiusOfCurvature`
