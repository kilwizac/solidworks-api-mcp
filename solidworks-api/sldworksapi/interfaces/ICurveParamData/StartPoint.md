---
type: property
interface: ICurveParamData
member: StartPoint
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [documents]
readonly: true
---

# ICurveParamData.StartPoint

Gets the x, y, and z coordinates for the start point of the curve.

## Signature

```csharp
System.Object StartPoint {get;}
```

## Return Value

Array of three doubles

## Remarks

If ICurveParamData::Sense returns false, then the curve and edge are in opposite directions. In that case, start point corresponds to the end of the edge, and ICurveParamData::EndPoint corresponds to the start of the edge.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Get Edge Curve Parameterization (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Edge_Curve_Parameterization_Example_CSharp.htm)
- [Get Edge Curve Parameterization (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Edge_Curve_Parameterization_Example_VBNET.htm)
- [Get Edge Curve Parameterization (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Edge_Curve_Parameterization_Example_VB.htm)
