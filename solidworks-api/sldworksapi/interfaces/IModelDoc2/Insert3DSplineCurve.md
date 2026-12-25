---
type: method
interface: IModelDoc2
member: Insert3DSplineCurve
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.Insert3DSplineCurve

Inserts a 3D-spline curve through the selected reference points.

## Signature

```csharp
void Insert3DSplineCurve(System.Boolean CurveClosed)
```

## Parameters

- `CurveClosed` (System.Boolean): True if you want the curve to be closed, false if not

## Remarks

Before calling this method, select the reference points by calling IModelDocExtension::SelectbyID2 with Marks of 1.

To create 2D splines on a sketch, use IModelDoc2::SketchSpline or IModelDoc2::CreateSpline or IModelDoc2::ICreateSpline.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Insert a 3D-Spline Curve (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_3D_Spline_Curve_Example_VB.htm)
- [Create Curve Through Reference Points (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Curve_Through_Reference_Points_Example_VB.htm)
- [Create Curve Through Reference Points (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Curve_Through_Reference_Points_Example_VBNET.htm)
- [Create Curve Through Reference Points (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Curve_Through_Reference_Points_Example_CSharp.htm)
