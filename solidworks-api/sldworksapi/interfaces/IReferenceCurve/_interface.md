---
type: interface
interface: IReferenceCurve
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [features]
---

# IReferenceCurve

Allows access to reference curves.

## Remarks

This includes the following types of curve features:
- 3D spline curves
- Curves from file
- Helix curves
- Imported curves

IReferenceCurve does not expose reference curve features (for example, projected curves).

## Examples

- [Get Curve Segments (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Curve_Segments_Example_VB.htm)
- [Get Reference Curve Information (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Reference_Curve_Information_Example_VB.htm)
- [Create Reference Curve (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Reference_Curve_Example_CSharp.htm)
- [Create Reference Curve (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Reference_Curve_Example_VBNET.htm)
- [Create Reference Curve (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Reference_Curve_Example_VB.htm)

## Accessors

- `IFeature.GetSpecificFeature2`
- `IModelDoc2.FeatureReferenceCurve`
