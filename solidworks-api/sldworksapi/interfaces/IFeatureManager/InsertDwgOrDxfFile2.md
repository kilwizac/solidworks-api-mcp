---
type: method
interface: IFeatureManager
member: InsertDwgOrDxfFile2
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [features, file-io]
---

# IFeatureManager.InsertDwgOrDxfFile2

Inserts a DXF/DWG image feature.

## Signature

```csharp
Feature InsertDwgOrDxfFile2(System.String FileName, System.Object DxfDwgImportData)
```

## Parameters

- `FileName` (System.String): Name of the DXF/DWG image file
- `DxfDwgImportData` (System.Object): IImportDxfDwgData

## Return Value

IFeature

## Remarks

Before calling this method, select a plane or planar surface on which to place the image.

This method:
- returns Nothing or null if the file contains solid bodies data.
- is not supported for use in assembly documents.

When importing DXF/DWG data, you can:
- Let SOLIDWORKS determine the default values:
  - Paper size and sheet scale are computed to fit the input data.
  - Length unit is determined from the header of the input DXF/DWG file.
  - Sheet name is the same as the layout name in the input DXF/DWG file.

- or -

- Set your own values:
  1. Call ISldWorks::GetImportFileData to obtain the IImportDxfDwgData interface.
  2. Use the following methods with a Sheet argument of "" (an empty string), to set up your defaults:
     - IImportDxfDwgData::GetPaperSize
     - IImportDxfDwgData::GetPosition
     - IImportDxfDwgData::GetSheetScale
     - IImportDxfDwgData::ImportMethod
     - IImportDxfDwgData::LengthUnit
     - IImportDxfDwgData::SetPaperSize
     - IImportDxfDwgData::SetPosition
     - IImportDxfDwgData::SetSheetScale
     - IImportDxfDwgData::SheetName

NOTES:
- Getting the IImportDxfDwgData interface does not get default values from the input file. Any values not set by you are set to the values computed by SOLIDWORKS.
- If the DWG/DXF file has multiple sheets, use these methods with a valid layout name in the Sheet argument to set up sheet specific settings, which override the default settings. If any of the individual items are not specified for a given layout name, then the value used is from the defaults (layout name ""). If the default value is not specified, then SOLIDWORKS computes and uses a meaningful value for that item.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Insert and Position DXF/DWG File in Drawing (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Position_DXF_File_in_Drawing_Example_VB.htm)
- [Insert and Position DXF/DWG File in Drawing (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Position_DXF_File_in_Drawing_Example_VBNET.htm)
- [Insert and Position DXF/DWG File in Drawing (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Position_DXF_File_in_Drawing_Example_CSharp.htm)
- [Insert DXF/DWG File and Add Dimensions (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_DXF_File_and_Add_Dimension_Example_VB.htm)
- [Insert DXF/DWG File and Add Dimensions (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_DXF_File_and_Add_Dimensions_Example_VBNET.htm)
- [Insert DXF/DWG File and Add Dimensions (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_DXF_File_and_Add_Dimensions_Example_CSharp.htm)

## See Also

- `ISldWorks.LoadFile4`
