---
type: method
interface: ISldWorks
member: ImportToolboxItem
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [core, documents, file-io, ui]
---

# ISldWorks.ImportToolboxItem

Imports data for the specified Toolbox standard.

## Signature

```csharp
System.Int32 ImportToolboxItem(System.String StdToImport, System.String DestinationFilePath)
```

## Parameters

- `StdToImport` (System.String): Standard to import (see Remarks)
- `DestinationFilePath` (System.String): Path and name of file to import (see Remarks)

## Return Value

0 if the Toolbox standard imported successfully, 1 if not

## Remarks

Specify StdToImport with the path and file name beneath C:\SOLIDWORKS Data\browser, e.g., "ansi inch\bolts and screws\hex head\heavy hex bolt_ai.sldprt".

Specify DestinationFilePath with the path and file name of the Excel Workbook (*.xslx) you want to import. The Excel file name is formatted as follows:

standard_hole class_hole type.xslx

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

- [Example on the help page of ISldWorks.ImportToolboxItem](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISldWorks~ImportToolboxItem.html)

## See Also

- `ISldWorks.ExportToolboxItem`
