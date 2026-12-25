---
type: property
interface: ICurveParamData
member: EndPoint
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [documents]
readonly: true
---

# ICurveParamData.EndPoint

Gets the x, y, and z coordinates for the end point of this curve.

## Signature

```csharp
System.Object EndPoint {get;}
```

## Return Value

Array of three doubles

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

If ICurveParamData::Sense returns false, then the curve and edge are in opposite directions. In that case, ICurveParamData::StartPoint corresponds to the end of the edge, and end point corresponds to the start of the edge.

- [Get Edge Curve Parameterization (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Edge_Curve_Parameterization_Example_CSharp.htm)
- [Get Edge Curve Parameterization (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Edge_Curve_Parameterization_Example_VBNET.htm)
- [Get Edge Curve Parameterization (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Edge_Curve_Parameterization_Example_VB.htm)
