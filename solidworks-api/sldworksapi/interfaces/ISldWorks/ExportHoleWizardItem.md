---
type: method
interface: ISldWorks
member: ExportHoleWizardItem
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [core, documents, file-io, ui]
---

# ISldWorks.ExportHoleWizardItem

Exports data for the specified Hole Wizard standard.

## Signature

```csharp
System.Int32 ExportHoleWizardItem(System.String StdToExport, System.String DestinationFolderPath)
```

## Parameters

- `StdToExport` (System.String): Standard to export (see Remarks)
- `DestinationFolderPath` (System.String): Path where to export the data (see Remarks)

## Return Value

0 if successful, 1 if errors

## Remarks

Specify StdToImport with the path and file name as shown on the Hole Wizard tab of the Toolbox, e.g., "ansi inch\Counterbore Holes\Hex Bolt".

Specify DestinationFolderPath with the path where to create the Excel Workbook (*.xslx). The data is exported to a file whose name is formatted as follows:

standard_hole class_hole type.xslx

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

- [Example on the help page of ISldWorks.ExportHoleWizardItem](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISldWorks~ExportHoleWizardItem.html)

## See Also

- `ISldWorks.ImportHoleWizardItem`
