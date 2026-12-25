---
type: method
interface: ISketch
member: GetSplineInterpolateCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [sketches]
---

# ISketch.GetSplineInterpolateCount

Gets the number of points in the spline and number of splines in the sketch.

## Signature

```csharp
System.Int32 GetSplineInterpolateCount(ref System.Int32 PointCount)
```

## Parameters

- `PointCount` (System.Int32): Number of points in this sketch

## Return Value

Number of splines in this sketch

## Remarks

Call this method before calling ISketch::IGetSplinesInterpolate to get the size of the array for that method.

## See Also

- `ISketch.GetSplinesInterpolate`
- `ISketch.GetSplineCount`
- `ISketch.GetSplines`
- `ISketch.GetSplineParamsCount2`
- `ISketch.GetSplineParams2`
- `ISketch.IGetSplineParams2`
- `ISketch.IGetSplines`
