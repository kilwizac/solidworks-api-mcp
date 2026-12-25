---
type: method
interface: ISketchSegment
member: Select4
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [selections, sketches]
---

# ISketchSegment.Select4

Selects this sketch segment and marks it.

## Signature

```csharp
System.Boolean Select4(System.Boolean Append, SelectData Data)
```

## Parameters

- `Append` (System.Boolean): True to append this selection to the selection list, false to replace the selection list with this selection
- `Data` (SelectData): ISelectData object

## Return Value

True if the sketch segment is selected, false if not

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Get All Sketch Segments in Drawing Template (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_All_Sketch_Segments_in_Drawing_Template_Example_VB.htm)
- [Get Axis of Revolve Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Axis_of_Revolve_Feature_Example_VB.htm)
- [Insert Coordinate System at Center of Mass (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Coordinate_System_at_Center_of_Mass_Example_VB.htm)
- [Create Sketch Path (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Sketch_Path_Example_CSharp.htm)
- [Create Sketch Path (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Sketch_Path_Example_VBNET.htm)
- [Create Sketch Path (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Sketch_Path_Example_VB.htm)
- [Rotate and Copy 3D Sketch About Coordinates (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_and_Copy_3D_Sketch_About_Coordinates_Example_CSharp.htm)
- [Rotate and Copy 3D Sketch About Coordinates (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_and_Copy_3D_Sketch_About_Coordinates_Example_VBNET.htm)
- [Rotate and Copy 3D Sketch About Coordinates (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_and_Copy_3D_Sketch_About_Coordinates_Example_VB.htm)
