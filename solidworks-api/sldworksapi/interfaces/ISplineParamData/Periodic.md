---
type: property
interface: ISplineParamData
member: Periodic
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [documents]
readonly: false
---

# ISplineParamData.Periodic

Gets and sets the periodicity of the spline.

## Signature

```csharp
System.Int32 Periodic {get; set;}
```

## Return Value

0 if an open spline, 1 if a closed spline

## Remarks

The number of knots in the spline depends on the periodicity of the spline:

| If this method returns... | Then the number of knots is... |
|---|---|
| 1 | ControlPointsCount + 1 |
| 0 | ControlPointsCount + Order |

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Get BCurve Spline Points (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_BCurve_Spline_Points_Example_CSharp.htm)
- [Get BCurve Spline Points (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_BCurve_Spline_Points_Example_VBNET.htm)
- [Get BCurve Spline Points (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_BCurve_Spline_Points_Example_VB.htm)
- [Get P-Spline Parameterization Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_P-Spline_Parameterization_Data_Example_CSharp.htm)
- [Get P-Spline Parameterization Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_P-Spline_Parameterization_Data_Example_VBNET.htm)
- [Get P-Spline Parameterization Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_P-Spline_Parameterization_Data_Example_VB.htm)
- [Get Spline's Parameters (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_CSharp.htm)
- [Get Spline's Parameters (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_VBNET.htm)
- [Get Spline's Parameters (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_VB.htm)
