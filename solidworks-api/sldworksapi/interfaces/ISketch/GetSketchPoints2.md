---
type: method
interface: ISketch
member: GetSketchPoints2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2006 SP2
categories: [sketches]
---

# ISketch.GetSketchPoints2

Gets the sketch points in this sketch.

## Signature

```csharp
System.Object GetSketchPoints2()
```

## Return Value

Array of sketch points in this sketch

## Remarks

The difference between this method and the now obsolete method ISketch::GetSketchPoints is that this method does not return sketch points intended for internal SOLIDWORKS use only.

## Availability

SOLIDWORKS 2006 SP2, Revision Number 14.2

## Examples

- [Delete All Constraints in Selected Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_All_Constraints_in_Selected_Sketch_Example_VB.htm)
- [Get Sketch Points and Their Persistent IDs (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Points_and_Their_Persistent_IDs_Example_VB.htm)
- [Get Sketch Points (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Points_Example_VB.htm)
- [Get x,y,z Locations of Points in Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_x,y,z_Locations_of_Points_in_Sketch_Example_VB.htm)
- [Insert DXF File and Add Dimension (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_DXF_File_and_Add_Dimension_Example_VB.htm)
- [Transform Sketch to Model (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Transform_Sketch_to_Model_Example_VB.htm)
- [Autodimension All Sketches (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Autodimension_All_Sketches_Example_CSharp.htm)
- [Autodimension All Sketches (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Autodimension_All_Sketches_Example_VBNET.htm)
- [Autodimension All Sketches (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Autodimension_All_Sketches_Example_VB.htm)

## See Also

- `ISketch.IGetSketchPoints2`
- `ISketch.IEnumSketchPoints`
- `ISketch.GetUserPointsCount`
- `ISketch.GetUserPoints2`
- `ISketch.IGetUserPoints2`
- `ISketchPoint`
- `ISketch.MergePoints`
