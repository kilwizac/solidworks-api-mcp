---
type: method
interface: ISketchSegment
member: GetType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [sketches]
---

# ISketchSegment.GetType

Gets the type of sketch segment.

## Signature

```csharp
System.Int32 GetType()
```

## Return Value

Type of sketch segment as defined in swSketchSegments_e

## Remarks

You can use this method to determine the segment type and the appropriate function calls allowed for the specific type. For example, if you determine that this sketch segment is a spline, then it is appropriate to call ISketchSpline::GetPoints2. VC++ COM implementations can also use QueryInterface to determine the underlying interface supported by this ISketchSegment object.

## Availability

SOLIDWORKS 99, datecode 1999207

## Examples

- [Find Total Length of Sketch Segments in Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Find_Total_Length_of_Sketch_Segments_in_Sketch_Example_VB.htm)
- [Get All Elements of Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_All_Elements_of_Sketch_Example_VB.htm)
- [Get All Sketch Segments in Drawing Template (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_All_Sketch_Segments_in_Drawing_Template_Example_VB.htm)
- [Get Sketch Segment and Curve Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Segment_and_Curve_Data_Example_VB.htm)
- [Get Whether Sketch Segment Is Trimmed (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Whether_Sketch_Segment_is_Trimmed_or_Not_Example_VB.htm)
- [Insert DXF File and Add Dimension (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_DXF_File_and_Add_Dimension_Example_VB.htm)
- [Get Spline's Parameters (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_CSharp.htm)
- [Get Spline's Parameters (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_VBNET.htm)
- [Get Spline's Parameters (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline's_Parameters_Example_VB.htm)
