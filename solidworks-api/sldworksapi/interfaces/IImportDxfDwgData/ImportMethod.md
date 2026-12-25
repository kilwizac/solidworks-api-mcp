---
type: property
interface: IImportDxfDwgData
member: ImportMethod
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [documents, file-io]
readonly: false
---

# IImportDxfDwgData.ImportMethod

Gets or sets whether to import this sheet (layout).

## Signature

```csharp
System.Int32 ImportMethod(System.String Sheet) {get; set;}
```

## Parameters

- `Sheet` (System.String): Sheet (layout) name of the input file or an empty string for all sheets (see Remarks)

## Return Value

Import method as defined in swImportDxfDwg_ImportMethod_e

## Remarks

By default, all sheets are imported into a new drawing.

| If you want to import... | Then set... |
|---|---|
| All sheets except for a specific one into a new drawing | ImportDxfDwgData.ImportMethod("<sheet to exclude>") = swImportDxfDwg_DoNotImportSheet |
| Only a single sheet into a sketch in a new part | ImportDxfDwgData.ImportMethod("") = swImportDxfDwg_DoNotImportSheet; to make the default not to import sheets. Then set: ImportDxfDwgData.ImportMethod("<sheet to import>") = swImportDxfDwg_ImportToPartSketch; to import only this sheet. |

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Import DXF File into Part Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Import_DXF_File_into_Part_Sketch_Example_VB.htm)
- [Insert DXF/DWG File and Add Dimensions (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_DXF_File_and_Add_Dimension_Example_VB.htm)
- [Insert DXF/DWG File and Add Dimensions (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_DXF_File_and_Add_Dimensions_Example_VBNET.htm)
- [Insert DXF/DWG File and Add Dimensions (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_DXF_File_and_Add_Dimensions_Example_CSharp.htm)
- [Insert and Position DXF/DWG File in Drawing (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Position_DXF_File_in_Drawing_Example_VB.htm)
- [Insert and Position DXF/DWG File in Drawing (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Position_DXF_File_in_Drawing_Example_VBNET.htm)
- [Insert and Position DXF/DWG File in Drawing (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Position_DXF_File_in_Drawing_Example_CSharp.htm)

## See Also

- `IImportDxfDwgData.GetImportLayerVisibility`
- `IImportDxfDwgData.SetImportLayerToSheetFormat`
- `IImportDxfDwgData.SetImportLayerVisibility`
