---
type: method
interface: ISldWorks
member: ExportToolboxItem
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [core, documents, file-io, ui]
---

# ISldWorks.ExportToolboxItem

Exports data for the specified Toolbox standard.

## Signature

```csharp
System.Int32 ExportToolboxItem(System.String StdToExport, System.String DestinationFolderPath)
```

## Parameters

- `StdToExport` (System.String): Standard to export (see Remarks)
- `DestinationFolderPath` (System.String): Path where to export the data (see Remarks)

## Return Value

0 if successful, 1 if errors

## Remarks

Specify StdToImport with the path and file name beneath C:\SOLIDWORKS Data\browser, e.g., "ansi inch\bolts and screws\hex head\heavy hex bolt_ai.sldprt".

Specify DestinationFolderPath with the path where to export the Excel Workbook (*.xslx). The data is exported to a file whose name is formatted as follows:

standard_hole class_hole type.xslx

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

- [Example on the help page of ISldWorks.ExportToolboxItem](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISldWorks~ExportToolboxItem.html)

## See Also

- `ISldWorks.ImportToolboxItem`
