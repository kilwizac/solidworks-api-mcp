---
type: method
interface: ITableAnnotation
member: SaveAsPDF
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2012 SP4
categories: [dimensions, file-io]
---

# ITableAnnotation.SaveAsPDF

Saves this table to a PDF file.

## Signature

```csharp
System.Boolean SaveAsPDF(System.String FileName)
```

## Parameters

- `FileName` (System.String): Full path and filename of the PDF File (see Remarks)

## Return Value

True if the table is saved to a PDF file, false if not

## Remarks

You must specify a filename. It should include the path, filename, and the PDF filename extension to which to save the table.

| If a file of the specified name in the specified path... | Then it is... |
|---|---|
| Exists | Overwritten |
| Does not exist | Created |

## Availability

SOLIDWORKS 2012 SP04, Revision Number 20.4

## Examples

- [Save Table to PDF (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_Table_Annotation_to_PDF_Example_CSharp.htm)
- [Save Table to PDF (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_Table_Annotation_to_PDF_Example_VBNET.htm)
- [Save Table to PDF (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_Table_Annotation_to_PDF_Example_VB.htm)

## See Also

- `ITableAnnotation.SaveAsTemplate`
- `ITableAnnotation.SaveAsText`
