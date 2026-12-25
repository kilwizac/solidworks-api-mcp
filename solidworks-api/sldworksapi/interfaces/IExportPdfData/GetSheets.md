---
type: method
interface: IExportPdfData
member: GetSheets
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2007 SP1
categories: [documents, file-io]
---

# IExportPdfData.GetSheets

Gets the drawing sheets to export.

## Signature

```csharp
System.Object GetSheets()
```

## Return Value

Array of the names of the sheets to export

## Remarks

Call IModelDocExtension::SaveAs after calling this method.

## Availability

SOLIDWORKS 2007 SP1, Revision Number 15

## See Also

- `IExportPdfData.GetWhichSheets`
- `IExportPdfData.SetSheets`
