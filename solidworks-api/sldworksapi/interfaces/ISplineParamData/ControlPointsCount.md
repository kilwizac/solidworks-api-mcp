---
type: property
interface: ISplineParamData
member: ControlPointsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [documents]
readonly: false
---

# ISplineParamData.ControlPointsCount

Gets and sets the number of control points in the spline.

## Signature

```csharp
System.Int32 ControlPointsCount {get; set;}
```

## Return Value

Number of control points

## Remarks

The number of control points must be greater than or equal to the order of the spline.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Get BCurve Spline Points (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_BCurve_Spline_Points_Example_CSharp.htm)
- [Get BCurve Spline Points (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_BCurve_Spline_Points_Example_VBNET.htm)
- [Get BCurve Spline Points (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_BCurve_Spline_Points_Example_VB.htm)
- [Get Spline's Parameters (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_CSharp.htm)
- [Get Spline's Parameters (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_VBNET.htm)
- [Get Spline's Parameters (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_VB.htm)

## See Also

- `ISplineParamData.GetControlPoints`
- `ISplineParamData.IGetControlPoints`
