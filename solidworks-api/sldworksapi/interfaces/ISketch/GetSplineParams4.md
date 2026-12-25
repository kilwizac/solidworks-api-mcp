---
type: method
interface: ISketch
member: GetSplineParams4
returns: SplineParamData
docset: sldworksapi
deprecated: true
since_version: 2011 SP0
categories: [sketches]
---

# ISketch.GetSplineParams4

Obsolete. Superseded by ISketch::GetSplineParams5.

## Signature

```csharp
SplineParamData GetSplineParams4(System.Boolean ForceNonPeriodic)
```

## Parameters

- `ForceNonPeriodic` (System.Boolean): True to attempt to convert a non-periodic spline to a periodic one, false to not

## Return Value

ISplineParamData

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Get Spline's Parameters (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_CSharp.htm)
- [Get Spline's Parameters (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_VBNET.htm)
- [Get Spline's Parameters (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_VB.htm)

## See Also

- `ISketch.GetSplineParamsCount3`
- `ISketch.GetSplines`
- `ISketch.IGetSplines`
- `ISketch.GetSplinesInterpolate`
- `ISketch.IGetSplinesInterpolate`
- `ISketch.GetSplineCount`
- `ISketch.GetSplineInterpolateCount`
