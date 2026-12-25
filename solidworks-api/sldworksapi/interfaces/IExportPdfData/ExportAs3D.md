---
type: property
interface: IExportPdfData
member: ExportAs3D
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP1
categories: [documents, file-io]
readonly: false
---

# IExportPdfData.ExportAs3D

Gets or sets whether to export this part or drawing document to 3D PDF.

## Signature

```csharp
System.Boolean ExportAs3D {get; set;}
```

## Return Value

True to export this part or drawing document to 3D PDF, false to not

## Remarks

Call IModelDocExtension::SaveAs after setting this property.

## Availability

SOLIDWORKS 2008 SP1, Revision Number 16.1
