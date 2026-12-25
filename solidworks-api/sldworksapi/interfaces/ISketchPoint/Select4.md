---
type: method
interface: ISketchPoint
member: Select4
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [selections, sketches]
---

# ISketchPoint.Select4

Selects the sketch point and marks it.

## Signature

```csharp
System.Boolean Select4(System.Boolean Append, SelectData Data)
```

## Parameters

- `Append` (System.Boolean):

  True to append this selection to the selection list, false to replace the selection
  list with this selection
- `Data` (SelectData): ISelectData object

## Return Value

True if the sketch point is selected, false if not

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Create Plane Thru 3 Points In-context (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Plane_Thru_3_Points_In-context_Example_VB.htm)
- [Get Reference Point Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Reference_Point_Data_Example_VB.htm)
- [Get Sketch Points in Wizard Hole (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Points_in_Wizard_Hole_Example_VB.htm)
- [Insert Coordinate System at Center of Mass (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Coordinate_System_at_Center_of_Mass_Example_VB.htm)
- [Insert DXF File and Add Dimension (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_DXF_File_and_Add_Dimension_Example_VB.htm)
- [Get Sketch Point's Selection Mark (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Points_Selection_Mark_Example_CSharp.htm)
- [Get Sketch Point's Selection Mark (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Points_Selection_Mark_Example_VBNET.htm)
- [Get Sketch Point's Selection Mark (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Points_Selection_Mark_Example_VB.htm)
- [Get Sketch Relations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Relations_Example_VB.htm)
- [Get Sketch Relations (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Relations_Example_VBNET.htm)
- [Get Sketch Relations (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Relations_Example_CSharp.htm)

## See Also

- `ISketchPoint.DeSelect`
