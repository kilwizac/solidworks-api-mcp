---
type: method
interface: ISldWorks
member: ImportHoleWizardItem
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [core, documents, file-io, ui]
---

# ISldWorks.ImportHoleWizardItem

Imports data for the specified Hole Wizard standard.

## Signature

```csharp
System.Int32 ImportHoleWizardItem(System.String StdToImport, System.String DestinationFilePath, System.Boolean ReplaceData, System.Boolean ErrorFile)
```

## Parameters

- `StdToImport` (System.String): Standard to import (see Remarks)
- `DestinationFilePath` (System.String): Path and name of file to import (see Remarks)
- `ReplaceData` (System.Boolean): True to replace data, false to not
- `ErrorFile` (System.Boolean): True to create an error file, false to not

## Return Value

0 if the Hole Wizard standard imported successfully, 1 if not

## Remarks

Specify StdToImport with the path and file name as shown on the Hole Wizard tab of the Toolbox, e.g., "ansi inch\Counterbore Holes\Hex Bolt".

Specify DestinationFilePath with the path and file name of the Excel Workbook (*.xslx) you want to import. The Excel file name is formatted as follows:

standard_hole class_hole type.xslx

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

- [Example on the help page of ISldWorks.ImportHoleWizardItem](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISldWorks~ImportHoleWizardItem.html)

## See Also

- `ISldWorks.ExportHoleWizardItem`
