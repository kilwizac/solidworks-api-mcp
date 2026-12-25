---
type: method
interface: ISketchSpline
member: GetPoints2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [sketches]
---

# ISketchSpline.GetPoints2

Gets an array of sketch points for the spline.

## Signature

```csharp
System.Object GetPoints2()
```

## Return Value

Array of sketch points or NULL if the operation fails

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## Examples

- [Get All Elements of Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_All_Elements_of_Sketch_Example_VB.htm)
- [Simplify Spline (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Simplify_Spline_Example_VB.htm)
- [Get Spline's Parameters (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_CSharp.htm)
- [Get Spline's Parameters (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_VBNET.htm)
- [Get Spline's Parameters (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_VB.htm)

## See Also

- `ISketchSpline.DeletePoint`
- `ISketchSpline.GetPointCount`
- `ISketchSpline.IEnumPoints`
- `ISketchSpline.InsertPoint`
- `ISplineHandle.SplinePointNumber`
- `ISketchSpline.ShowInflectionPoints`
