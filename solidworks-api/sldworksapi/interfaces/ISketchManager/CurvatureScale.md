---
type: property
interface: ISketchManager
member: CurvatureScale
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
readonly: false
---

# ISketchManager.CurvatureScale

Gets or sets the scaling factor by which to adjust the size of the curvature combs for this spline.

## Signature

```csharp
System.Double CurvatureScale {get; set;}
```

## Return Value

Curvature density of the curvature combs for this spline; valid values from 0 - 100

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ISketchSpline.ShowCurvatureCombs`
- `ISketchManager.CurvatureDensity`
