---
type: property
interface: ISplineParamData
member: Dimension
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [dimensions, documents]
readonly: false
---

# ISplineParamData.Dimension

Gets and sets the dimension of the spline.

## Signature

```csharp
System.Int32 Dimension {get; set;}
```

## Return Value

- 1, if one-dimensional
- 2, if two-dimensional
- 3, if three-dimensional (non-rational)
- 4, if four-dimensional (rational)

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

## See Also

- `ISplineParamData.GetControlPoints`
- `ISplineParamData.IGetControlPoints`
- `ISplineParamData.GetKnotPoints`
- `ISplineParamData.IGetKnotPoints`
