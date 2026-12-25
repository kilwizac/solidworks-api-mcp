---
type: method
interface: ICurve
member: GetEndParams
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# ICurve.GetEndParams

Gets the end conditions of this curve.

## Signature

```csharp
System.Boolean GetEndParams(out System.Double Start, out System.Double End, out System.Boolean IsClosed, out System.Boolean IsPeriodic)
```

## Parameters

- `Start` (System.Double): Start parameter value
- `End` (System.Double): End parameter value
- `IsClosed` (System.Boolean): True for closed curves, false for other types
- `IsPeriodic` (System.Boolean): True for periodic curves, false for other types

## Return Value

True if the operation was successful, false if not

## Remarks

The parametric range is the valid range for the curve. If the curve is infinite (such as a line), then the parametric maximum is the largest permissible value in the parametric space.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

- [Create Space Parameter Curve on Surface (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Space_Parameter_Curve_on_Surface_Example_VB.htm)
- [Evaluate Curves Defined in Sketch Space (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Evaluate_Curves_Defined_in_Sketch_Space_Example_VB.htm)
- [Find Outside Edges of Face (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Find_Outside_Edges_of_Face_Example_VB.htm)
- [Get Intersecting Faces (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Intersecting_Faces_Example_VB.htm)
- [Get Sketch Segment and Curve Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Segment_and_Curve_Data_Example_VB.htm)
- [Get Start and End Points of Spline (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Start_and_End_Points_of_Spline_Example_VB.htm)
- [Create Trimmed Curve (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Return_Untrimmed_Curve_Example_VB.htm)
- [Create Trimmed Curve (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Return_Untrimmed_Curve_Example_VBNET.htm)
- [Create Trimmed Curve (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Return_Untrimmed_Curve_Example_CSharp.htm)
