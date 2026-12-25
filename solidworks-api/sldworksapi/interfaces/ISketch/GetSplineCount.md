---
type: method
interface: ISketch
member: GetSplineCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [sketches]
---

# ISketch.GetSplineCount

Gets the number of splines in this sketch.

## Signature

```csharp
System.Int32 GetSplineCount(ref System.Int32 PointCount)
```

## Parameters

- `PointCount` (System.Int32): Number of points in this sketch

## Return Value

Number of splines in the sketch

## Remarks

Call this method before calling ISketch::IGetSplines to get the size of the array for that method.

## Examples

- [Get Each Spline's Parameters (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Each_Splines_Parameters_Example_CSharp.htm)
- [Get Each Spline's Parameters (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Each_Splines_Parameters_Example_VBNET.htm)
- [Get Each Spline's Parameters (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Each_Splines_Parameters_Example_VB.htm)

## See Also

- `ISketch.GetSplines`
- `ISketch.GetSplineParamsCount2`
- `ISketch.GetSplinesInterpolate`
- `ISketch.GetSplineParams2`
- `ISketch.GetSplineInterpolateCount`
- `ISketch.IGetSplineParams2`
- `ISketch.IGetSplinesInterpolate`
