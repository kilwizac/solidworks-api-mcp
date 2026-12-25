---
type: property
interface: ICurveParamData
member: UMaxValue
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [documents]
readonly: true
---

# ICurveParamData.UMaxValue

Gets the maximum U parameter value.

## Signature

```csharp
System.Double UMaxValue {get;}
```

## Return Value

Maximum U parameter value

## Remarks

The minimum U parameter must always be smaller than the maximum U parameter.

If the curve and edge are in opposite directions (ICurveParamData::Sense returns false) and the minimum U parameter is larger than the maximum U parameter, then the parameters are in negative parameter space. For example, if ICurveParamData::Sense is false, minimum U parameter is 10, and maximum U parameter is 5, then ICurveParamData::UMinValue = -10 and ICurveParamData::UMaxValue = -5. To normalize the values in positive parameter space, swap the two U parameter values and then negate them, so that the values of the minimum U parameter is 5 and the maximum U parameter is 10.

If the curve is closed and the curve starts and ends at the same point, then ICurveParamData::UMinValue and ICurveParamData::UMaxValue are a period apart.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Get Edge Curve Parameterization (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Edge_Curve_Parameterization_Example_CSharp.htm)
- [Get Edge Curve Parameterization (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Edge_Curve_Parameterization_Example_VBNET.htm)
- [Get Edge Curve Parameterization (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Edge_Curve_Parameterization_Example_VB.htm)
