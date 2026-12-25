---
type: method
interface: IBomTableAnnotation
member: SaveAsExcel
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions, file-io]
---

# IBomTableAnnotation.SaveAsExcel

Saves this BOM table annotation as a Microsoft Excel document with the specified properties.

## Signature

```csharp
System.Boolean SaveAsExcel(System.String FileName, System.Boolean IncludeHidden, System.Boolean IncludeFileImages)
```

## Parameters

- `FileName` (System.String): Full path and file name of the Microsoft Excel file to save to (*.xls)
- `IncludeHidden` (System.Boolean): True to include text in hidden cells, false to not
- `IncludeFileImages` (System.Boolean): True to include file images, false to not

## Return Value

True if the table is saved as a Microsoft Excel file, false if not

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## Examples

- [Save Table to Microsoft Excel (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_Table_to_Microsoft_Excel_Example_VB.htm)
