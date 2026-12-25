---
type: method
interface: ISldWorks
member: GetExportFileData
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2007 SP1
categories: [core, documents, file-io, ui]
---

# ISldWorks.GetExportFileData

Gets the data interface for the specified file type to which to export one or more drawing sheets.

## Signature

```csharp
System.Object GetExportFileData(System.Int32 FileType)
```

## Parameters

- `FileType` (System.Int32): File type as defined in swExportDataFileType_e

## Return Value

Data interface for the specified file type to which to export one or more drawing sheets

## Availability

SOLIDWORKS 2007 SP1, Revision Number 15.1

## Examples

- [Save File As PDF (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_File_as_PDF_Example_VB.htm)
- [Save File as PDF (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_File_as_PDF_Example_CSharp.htm)
- [Save File as PDF (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_File_as_PDF_Example_VBNET.htm)
