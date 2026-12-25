---
type: property
interface: ISplineParamData
member: SegmentCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [documents]
readonly: true
---

# ISplineParamData.SegmentCount

Gets the number of segments in the spline.

## Signature

```csharp
System.Int32 SegmentCount {get;}
```

## Return Value

Number of segments if a P-spline, -1 if not

## Remarks

This method works only with P-spline parameter data. Before calling this method, call ICurve::GetPCurveParams2 to generate P-spline parameterization data object for the curve.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Get P-Spline Parameterization Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_P-Spline_Parameterization_Data_Example_CSharp.htm)
- [Get P-Spline Parameterization Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_P-Spline_Parameterization_Data_Example_VBNET.htm)
- [Get P-Spline Parameterization Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_P-Spline_Parameterization_Data_Example_VB.htm)

## See Also

- `ISplineParamData.GetSegments`
- `ISplineParamData.IGetSegments`
