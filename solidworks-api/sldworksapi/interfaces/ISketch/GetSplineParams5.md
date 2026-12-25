---
type: method
interface: ISketch
member: GetSplineParams5
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [sketches]
---

# ISketch.GetSplineParams5

Gets the parameterization data of the specified spline in this sketch.

## Signature

```csharp
System.Object GetSplineParams5(System.Boolean ForceNonPeriodic, System.Int32 Index)
```

## Parameters

- `ForceNonPeriodic` (System.Boolean): True to attempt to convert a non-periodic spline to a periodic one, false to not
- `Index` (System.Int32): 0-based index indicating the spline whose parameterization data to get

## Return Value

ISplineParamData

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Get Each Spline's Parameters (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Each_Splines_Parameters_Example_CSharp.htm)
- [Get Each Spline's Parameters (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Each_Splines_Parameters_Example_VBNET.htm)
- [Get Each Spline's Parameters (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Each_Splines_Parameters_Example_VB.htm)

## See Also

- `ISketch.GetSplineParamsCount`
- `ISketch.GetSplines`
- `ISketch.IGetSplines`
- `ISketch.GetSplinesInterpolate`
- `ISketch.GetSplineInterpolateCount`
- `ISketch.GetSplineCount`
- `ISketch.IGetSplinesInterpolate`
