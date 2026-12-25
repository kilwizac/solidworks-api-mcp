---
type: interface
interface: ISketchBlockDefinition
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [sketches]
---

# ISketchBlockDefinition

Allows access to information about a block definition.

## Remarks

Using this interface, you can:
- Get and set:
  - Name of the block
  - Whether the block links to a file, and get or set the name of that file
- Get:
  - All instances of the block
  - Sketch of this block definition
  - All notes and dimensions and the number of all notes and dimensions

See Block Definitions and Block Instances for details.

## Examples

- [Get and Set Blocks Data in Any Document (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Blocks_Data_in_Any_Document_Example_VB.htm)
- [Get Block Instance in Part or Assembly (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Block_Instance_in_Part_or_Assembly_Example_VB.htm)
- [Get Blocks in Drawing (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Blocks_in_Drawing_Example_VB.htm)
- [Create Block Definition and Insert Block Instance (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Block_Definition_and_Insert_Block_Instance_Example_CSharp.htm)
- [Create Block Definition and Insert Block Instance (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Block_Definition_and_Insert_Block_Instance_Example_VB.htm)
- [Create Block Definition and Insert Block Instance (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Block_Definition_and_Insert_Block_Instance_Example_VBNET.htm)

## See Also

- `ISketchManager`
- `ISketchBlockInstance`

## Accessors

- `IFeature.GetSpecificFeature2`
- `ISketchBlockInstance.Definition`
- `ISketchManager.GetSketchBlockDefinitions`
- `ISketchManager.IGetSketchBlockDefinitions`
- `ISketchManager.MakeSketchBlockFromFile`
- `ISketchManager.MakeSketchBlockFromSelected`
- `ISketchManager.MakeSketchBlockFromSketch`
