---
type: interface
interface: ISurfaceParameterizationData
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents]
---

# ISurfaceParameterizationData

Allows access to the parameterization data of a surface.

## Remarks

If a surface is periodic in one direction (cylinder, cone, torus, sphere), then U is the periodic direction.

The -10000 to 10000 parameter range is the modeling limit for the modeler. This means that the values are effectively infinite in size. To get the parameter range from a given face, use IFace2::GetBox or IFace2::IGetBox, ISurface::GetClosestPointOn or ISurface::IGetClosestPointOn, and ISurface::ReverseEvaluate or ISurface::IReverseEvaluate. These methods provide a true parameter range that the face is using on the surface.

## Examples

- [Get B-Spline Surface Parameterization Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_B-Spline_Surface_Parameterization_Data_Example_CSharp.htm)
- [Get B-Spline Surface Parameterization Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_B-Spline_Surface_Parameterization_Data_Example_VBNET.htm)
- [Get B-Spline Surface Parameterization Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_B-Spline_Surface_Parameterization_Data_Example_VB.htm)

## See Also

- `IBSurfParamData`
- `ISurface.GetBSurfParams3`

## Accessors

- `ISurface.Parameterization2`
