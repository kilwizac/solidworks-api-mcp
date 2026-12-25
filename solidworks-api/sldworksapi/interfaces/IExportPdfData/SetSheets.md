---
type: method
interface: IExportPdfData
member: SetSheets
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP1
categories: [documents, file-io]
---

# IExportPdfData.SetSheets

Sets the drawing sheets to export.

## Signature

```csharp
System.Boolean SetSheets(System.Int32 Which, System.Object Sheets)
```

## Parameters

- `Which` (System.Int32): Drawing sheets to export to PDF as defined in swExportDataSheetsToExport_e
- `Sheets` (System.Object): Array of the names of the drawing sheets to export

## Return Value

True if the drawings sheets are set to export to PDF, false if not

## Availability

SOLIDWORKS 2007 SP1, Revision Number 15

## Examples

- [Save File as PDF (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_File_as_PDF_Example_VB.htm)
- [Save File as PDF (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_File_as_PDF_Example_CSharp.htm)
- [Save File as PDF (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_File_as_PDF_Example_VBNET.htm)

## See Also

- `IExportPdfData.GetSheets`
- `IExportPdfData.GetWhichSheets`
