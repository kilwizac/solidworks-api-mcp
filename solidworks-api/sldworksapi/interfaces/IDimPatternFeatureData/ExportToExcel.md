---
type: method
interface: IDimPatternFeatureData
member: ExportToExcel
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [features, file-io]
---

# IDimPatternFeatureData.ExportToExcel

Exports the pattern table to the specified Microsoft Excel file for this variable pattern feature.

## Signature

```csharp
System.Int32 ExportToExcel(System.String ExcelFile, System.Boolean Overwrite)
```

## Parameters

- `ExcelFile` (System.String): Path and Microsoft Excel file name to which to export the pattern table; valid filename extensions are .xls, .xlsx, and .xlsm
- `Overwrite` (System.Boolean): True to overwrite a file in the specified path with the same file name, false to not

## Return Value

Status of exporting the pattern table to a Microsoft Excel file as defined in swPatternFeatureImportExportError_e

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Insert Variable Pattern Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Advanced_Variable_Pattern_Feature_Example_CSharp.htm)
- [Insert Variable Pattern Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Advanced_Variable_Pattern_Feature_Example_VBNET.htm)
- [Insert Variable Pattern Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Advanced_Variable_Pattern_Feature_Example_VB.htm)

## See Also

- `IDimPatternFeatureData.ImportFromExcel`
