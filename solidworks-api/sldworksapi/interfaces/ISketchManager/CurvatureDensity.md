---
type: property
interface: ISketchManager
member: CurvatureDensity
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
readonly: false
---

# ISketchManager.CurvatureDensity

Gets or sets the scaling factor by which to adjust the density of the curvature combs for this spline.

## Signature

```csharp
System.Int32 CurvatureDensity {get; set;}
```

## Return Value

Curvature density of the curvature combs for this spline; valid values from 0 - 100

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ISketchManager.CurvatureScale`
- `ISketchSpline.ShowCurvatureCombs`
