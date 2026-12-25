---
type: method
interface: ISketchManager
member: CreateSplinesByEqnParams2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [sketches]
---

# ISketchManager.CreateSplinesByEqnParams2

Creates one or more spline segments using the B-curve parameters provided.

## Signature

```csharp
System.Object CreateSplinesByEqnParams2(SplineParamData ParamData)
```

## Parameters

- `ParamData` (SplineParamData): ISplineParamData

## Return Value

Array of sketch segments of the newly created spline

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Get Spline's Parameters (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_CSharp.htm)
- [Get Spline's Parameters (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_VBNET.htm)
- [Get Spline's Parameters (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_VB.htm)

## See Also

- `ISketchManager.CreateSpline2`
- `ISketchManager.CreateSplineByEqnParams`
- `ISketchManager.ICreateSpline2`
- `ISketchManager.ICreateSplineByEqnParams`
- `ISketchManager.ICreateSplinesByEqnParams`
- `ISketchManager.CreateSplineParamData`
- `ISketch.GetSplineParams4`
