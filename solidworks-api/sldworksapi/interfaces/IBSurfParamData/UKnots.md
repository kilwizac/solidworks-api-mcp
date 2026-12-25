---
type: property
interface: IBSurfParamData
member: UKnots
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [documents]
readonly: true
---

# IBSurfParamData.UKnots

Gets the knot vector in the U direction.

## Signature

```csharp
System.Object UKnots {get;}
```

## Return Value

Array of knot doubles

## Remarks

Returned array contains (control-point column count + U order) knot values. If the surface is periodic in the U direction, then data is converted and returned in a non-periodic form with additional knots added to the surface ends.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Get B-Spline Surface Parameterization Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_B-Spline_Surface_Parameterization_Data_Example_CSharp.htm)
- [Get B-Spline Surface Parameterization Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_B-Spline_Surface_Parameterization_Data_Example_VBNET.htm)
- [Get B-Spline Surface Parameterization Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_B-Spline_Surface_Parameterization_Data_Example_VB.htm)

## See Also

- `IBSurfParamData.VKnots`
