---
type: method
interface: ISketch
member: GetSketchSegments
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [sketches]
---

# ISketch.GetSketchSegments

Gets the sketch segments in this sketch, which include line, arc, spline, parabola, and ellipse entities.

## Signature

```csharp
System.Object GetSketchSegments()
```

## Return Value

Array of sketch segments, which include line, arc, spline, parabola, and ellipse entities, in this sketch (see Remarks)

## Remarks

If the sketch has errors, this method does not return all of the sketch segments.

## Availability

SOLIDWORKS 99, datecode 1999207

## Examples

- [Delete All Constraints in Selected Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_All_Constraints_in_Selected_Sketch_Example_VB.htm)
- [Find Total Length of Sketch Segments in Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Find_Total_Length_of_Sketch_Segments_in_Sketch_Example_VB.htm)
- [Get All Elements of Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_All_Elements_of_Sketch_Example_VB.htm)
- [Get All Sketch Segments in Drawing Template (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_All_Sketch_Segments_in_Drawing_Template_Example_VB.htm)
- [Get Sketch Constraints (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Constraints_Example_VB.htm)
- [Insert DXF File and Add Dimension (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_DXF_File_and_Add_Dimension_Example_VB.htm)
- [Get Spline's Parameters (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_CSharp.htm)
- [Get Spline's Parameters (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_VBNET.htm)
- [Get Spline's Parameters (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_VB.htm)
- [Rotate and Copy 3D Sketch About Coordinates (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_and_Copy_3D_Sketch_About_Coordinates_Example_CSharp.htm)
- [Rotate and Copy 3D Sketch About Coordinates (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_and_Copy_3D_Sketch_About_Coordinates_Example_VBNET.htm)
- [Rotate and Copy 3D Sketch About Coordinates (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_and_Copy_3D_Sketch_About_Coordinates_Example_VB.htm)

## See Also

- `ISketch.IEnumSketchSegments`
- `ISketch.GetSketchTextSegments`
- `ISketch.IEnumSketchTextSegments`
