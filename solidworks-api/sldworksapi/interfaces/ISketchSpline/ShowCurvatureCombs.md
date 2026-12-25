---
type: property
interface: ISketchSpline
member: ShowCurvatureCombs
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
readonly: false
---

# ISketchSpline.ShowCurvatureCombs

Gets or sets whether to show curvature combs.

## Signature

```csharp
System.Boolean ShowCurvatureCombs {get; set;}
```

## Return Value

True to show curvature combs, false to not

## Remarks

Use ISketchManager::CurvatureScale to adjust the size of all of the curvature combs of this spline.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ISketchManager.CurvatureDensity`
- `ISketchSpline.AddCurvatureControl`
- `ISplineHandle.CurvatureControlled`
- `ISplineHandle.RadiusOfCurvature`
