---
type: method
interface: IModelDoc2
member: EditSketch
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, sketches, ui]
---

# IModelDoc2.EditSketch

Allows the currently selected sketch to be edited.

## Signature

```csharp
void EditSketch()
```

## Remarks

This method corresponds to SOLIDWORKS menu > Edit > Sketch. If the selection is a feature, its underlying sketch is placed in edit mode.

After a sketch is in edit mode, you can add or delete geometry from the sketch and perform other standard sketch operations.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Autodimension All Sketches (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Autodimension_All_Sketches_Example_VB.htm)
- [Delete All Constraints in Selected Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_All_Constraints_in_Selected_Sketch_Example_VB.htm)
- [Get Sketch Constraints (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Constraints_Example_VB.htm)
- [Insert DXF File and Add Dimension (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_DXF_File_and_Add_Dimension_Example_VB.htm)
- [Replace Sketch Text (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Replace_Sketch_Text_Example_VB.htm)
- [Create and Edit Circular Sketch Pattern (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Edit_Circular_Sketch_Pattern_Example_VBNET.htm)
- [Create and Edit Circular Sketch Pattern (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Edit_Circular_Sketch_Pattern_Example_CSharp.htm)
- [Create and Edit Circular Sketch Pattern (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Edit_Circular_Sketch_Pattern_Example_VB.htm)

## See Also

- `IModelDoc2.EditSketchOrSingleSketchFeature`
