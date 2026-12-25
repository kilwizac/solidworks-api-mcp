---
type: method
interface: IDimPatternFeatureData
member: ImportFromExcel
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [features, file-io]
---

# IDimPatternFeatureData.ImportFromExcel

Imports a table from the specified Microsoft Excel file for this variable pattern feature.

## Signature

```csharp
System.Int32 ImportFromExcel(System.String ExcelFile)
```

## Parameters

- `ExcelFile` (System.String): Path and Microsoft Excel file name from which to import a table; valid filename extensions are .xls, .xlsx, and .xlsm

## Return Value

Status of importing a table from a Microsoft Excel file as defined in swPatternFeatureImportExportError_e

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## See Also

- `IDimPatternFeatureData.ExportToExcel`
