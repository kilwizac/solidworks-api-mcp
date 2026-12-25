---
type: interface
interface: IImportIgesData
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents, file-io]
---

# IImportIgesData

Allows you to specify levels and values when importing IGES data.

## Remarks

| If user preference swIGESImportShowLevel is... | Then the IGES translator... |
|---|---|
| True | Displays the IGES-In Surfaces, Curves, and Levels dialog to the user where the user can specify levels and values. |
| false and you retrieved IImportIgesData | Does not display the IGES-In Surfaces, Curves, and Levels dialog to the user and allows you to specify the levels and values. |
| false and you did not retrieve IImportIgesData | Does not display the IGES-In Surfaces, Curves, and Levels dialog to the user and uses the default values. |

To specify levels and values when importing IGES data:

1. Set the user preference swIGESImportShowLevel to false.

2. Use ISldWorks::GetImportFileData to get IImportIgesData.

3. Use the IImportIgesData functions to specify the levels and values.

4. Use ISldworks::LoadFile4 to load the file.

## Examples

- [Specify IGES Levels and Values, Then Import IGES File (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Specify_IGES_Levels_and_Values_Then_Import_IGES_File_Example_CSharp.htm)
- [Specify IGES Levels and Values, Then Import IGES File (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Specify_IGES_Levels_and_Values_Then_Import_IGES_File_Example_VBNET.htm)
- [Specify IGES Levels and Values, Then Import IGES File (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Specify_IGES_Levels_and_Values,_Then_Import_IGES_File_Example_VB.htm)

## See Also

- `IImportDxfDwgData`

## Accessors

- `ISldWorks.GetImportFileData`
