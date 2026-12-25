---
type: method
interface: IEdge
member: GetCurveParams3
returns: CurveParamData
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [documents, geometry]
---

# IEdge.GetCurveParams3

Gets a data object containing the curve parameters for this edge.

## Signature

```csharp
CurveParamData GetCurveParams3()
```

## Return Value

An ICurveParamData object

## Remarks

Before calling this method, you must call IEdge::GetCurve to generate the underlying curve information.

You can use the data returned by this method to determine if a circular edge is a complete circle or an arc.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Get Edge Curve Parameterization (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Edge_Curve_Parameterization_Example_CSharp.htm)
- [Get Edge Curve Parameterization (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Edge_Curve_Parameterization_Example_VBNET.htm)
- [Get Edge Curve Parameterization (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Edge_Curve_Parameterization_Example_VB.htm)

## See Also

- `ICoEdge.GetCurveParams`
- `IEdge.IsParamReversed`
- `ICurve.GetBCurveParams5`
- `ICurve.GetPCurveParams2`
