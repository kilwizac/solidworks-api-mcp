---
type: property
interface: IBSurfParamData
member: ControlPointDimension
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [dimensions, documents]
readonly: true
---

# IBSurfParamData.ControlPointDimension

Gets the dimension of the control points.

## Signature

```csharp
System.Int32 ControlPointDimension {get;}
```

## Return Value

3 - non-rational surfaces

4 - rational surfaces

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Get B-Spline Surface Parameterization Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_B-Spline_Surface_Parameterization_Data_Example_CSharp.htm)
- [Get B-Spline Surface Parameterization Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_B-Spline_Surface_Parameterization_Data_Example_VBNET.htm)
- [Get B-Spline Surface Parameterization Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_B-Spline_Surface_Parameterization_Data_Example_VB.htm)

## See Also

- `IBSurfParamData.GetControlPoints`
- `IBSurfParamData.IGetControlPoints`
