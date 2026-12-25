---
type: property
interface: IBSurfParamData
member: UPeriodicity
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [documents]
readonly: true
---

# IBSurfParamData.UPeriodicity

Gets whether the surface is periodic in the U direction.

## Signature

```csharp
System.Boolean UPeriodicity {get;}
```

## Return Value

True if surface is periodic in U direction, false if not

## Remarks

If a surface is periodic in one direction (that is, cylinder, cone, torus (apple and lemon shapes), spheres), then U is the periodic direction.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Get B-Spline Surface Parameterization Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_B-Spline_Surface_Parameterization_Data_Example_CSharp.htm)
- [Get B-Spline Surface Parameterization Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_B-Spline_Surface_Parameterization_Data_Example_VBNET.htm)
- [Get B-Spline Surface Parameterization Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_B-Spline_Surface_Parameterization_Data_Example_VB.htm)

## See Also

- `IBSurfParamData.VPeriodicity`
