---
type: interface
interface: ISketchBlockInstance
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [sketches]
---

# ISketchBlockInstance

Allows access to block instances.

## Remarks

Using this interface, you can:
- get the block instance's block definition
- get the sketch in which the block instance is present
- Get or set the block instance's:
  - Angle
  - Attributes (notes that have tag names and that are not read-only)
  - Layer
  - Leader styles
  - Name
  - Position
  - Scale
  - Text display state
- Get block instances on a drawing sheet format and edit the sheet format using IDrawingDoc::EditTempate and IModelDoc2::GetActiveSketch2 or IModelDoc2::IGetActiveSketch2, which gains access to the sketch that contains the block instances.

See Block Definitions and Block Instances for details.

## Examples

- [Get and Set Blocks Data in Any Document (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Blocks_Data_in_Any_Document_Example_VB.htm)
- [Get Block Instance in Part or Assembly (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Block_Instance_in_Part_or_Assembly_Example_VB.htm)
- [Get Blocks in Drawing (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Blocks_in_Drawing_Example_VB.htm)
- [Create Block Definition and Insert Block Instance (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Block_Definition_and_Insert_Block_Instance_Example_CSharp.htm)
- [Create Block Definition and Insert Block Instance (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Block_Definition_and_Insert_Block_Instance_Example_VB.htm)
- [Create Block Definition and Insert Block Instance (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Block_Definition_and_Insert_Block_Instance_Example_VBNET.htm)

## See Also

- `ISketchBlockDefinition`
- `ISketchManager`

## Accessors

- `ILayer.GetItems`
- `ISketch.GetSketchBlockInstances`
- `ISketch.IGetSketchBlockInstances`
- `ISketchBlockDefinition.GetInstances`
- `ISketchBlockDefinition.IGetInstances`
- `ISketchManager.ExplodeSketchBlockInstance`
- `ISketchManager.InsertSketchBlockInstance`
