---
type: method
interface: IDesignTable
member: SaveAsExcelFile
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP4
categories: [documents, file-io]
---

# IDesignTable.SaveAsExcelFile

Saves the design table to a Microsoft Excel file.

## Signature

```csharp
System.Boolean SaveAsExcelFile(System.String Value)
```

## Parameters

- `Value` (System.String): Path and filename for the Microsoft Excel file

## Return Value

True if the design table is saved to a Microsoft Excel file, false if not

## Availability

SOLIDWORKS 2004 SP4, Revision Number 12.4

## Examples

- [Save Design Table as Microsoft Excel File (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_Design_Table_as_Microsoft_Excel_File_Example_VB.htm)

## See Also

- `IDesignTable.FileName`
- `IDesignTable.SourceType`
