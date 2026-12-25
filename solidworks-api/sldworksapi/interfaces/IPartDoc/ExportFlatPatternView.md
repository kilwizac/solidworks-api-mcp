---
type: method
interface: IPartDoc
member: ExportFlatPatternView
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2008 SP0
categories: [core, file-io, parts, ui]
---

# IPartDoc.ExportFlatPatternView

Obsolete. Superseded by IPartDoc::ExportToDWG2.

## Signature

```csharp
System.Boolean ExportFlatPatternView(System.String FilePath, System.Int32 Options)
```

## Parameters

- `FilePath` (System.String): Path and filename to which to save the sheet metal part in its flattened state to a DXF/DWG file
- `Options` (System.Int32): Option as described in swExportFlatPatternViewOptions_e

## Return Value

True if the sheet metal part is enabled to be saved in its flattened state to a DXF/DWG file at the specified path and filename, false if not

## Remarks

Call this method before calling IModelDocExtension::SaveAs.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Example on the help page of IPartDoc.ExportFlatPatternView](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPartDoc~ExportFlatPatternView.html)

## See Also

- `IPartDoc.ExportToDWG2`
- `IPartDoc.IExportToDWG2`
