---
type: method
interface: ISketch
member: GetSplineParamsCount3
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [sketches]
---

# ISketch.GetSplineParamsCount3

Gets the number of splines in the sketch and the size of array required to hold the data for them.

## Signature

```csharp
System.Int32 GetSplineParamsCount3(System.Boolean ForceNonPeriodic, out System.Int32 Size)
```

## Parameters

- `ForceNonPeriodic` (System.Boolean): True to attempt to convert all non-periodic splines to periodic, false to not
- `Size` (System.Int32): Size of array required for a call to ISketch::IGetSplineParams3

## Return Value

Number of splines

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get Spline's Parameters (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_CSharp.htm)
- [Get Spline's Parameters (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_VBNET.htm)
- [Get Spline's Parameters (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_VB.htm)

## See Also

- `ISketch.GetSplines`
- `ISketch.GetSplinesInterpolate`
- `ISketch.IGetSplines`
- `ISketch.IGetSplinesInterpolate`
- `ISketch.GetSplineCount`
- `ISketch.GetSplineInterpolateCount`
- `ISketch.GetSplineParams3`
