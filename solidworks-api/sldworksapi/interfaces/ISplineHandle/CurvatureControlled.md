---
type: property
interface: ISplineHandle
member: CurvatureControlled
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
readonly: false
---

# ISplineHandle.CurvatureControlled

Gets or sets whether the spline handle has curvature control.

## Signature

```csharp
System.Boolean CurvatureControlled {get; set;}
```

## Return Value

True if the spline handle has curvature control, false if not

## Remarks

If the spline handle has curvature control, you can use:
- ISplineHandle::Curvature
- ISplineHandle::RadiusOfCurvature

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0
