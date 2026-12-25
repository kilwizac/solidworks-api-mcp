---
type: method
interface: ISheet
member: SaveFormat
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [drawings, file-io]
---

# ISheet.SaveFormat

Saves the sheet format in the specified file.

## Signature

```csharp
System.Boolean SaveFormat(System.String FileName)
```

## Parameters

- `FileName` (System.String): Path and file name to which to save the sheet format (see Remarks)

## Return Value

True if the sheet format is saved to the specified file, false if not

## Remarks

You must specify the path, file name, and filename extension to which to save the sheet format. Use .slddrt for the filename extension.

Before calling this method, use IDrawingDoc::ActivateSheet to make the sheet active.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Modify and Reload Sheet Format Template (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Modify_and_Reload_Sheet_Format_Template_Example_CSharp.htm)
- [Modify and Reload Sheet Format Template (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Modify_and_Reload_Sheet_Format_Template_Example_VBNET.htm)
- [Modify and Reload Sheet Format Template (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Modify_and_Reload_Sheet_Format_Template_Example_VB.htm)

## See Also

- `IDrawingDoc.EditTemplate`
- `ISheet.ReloadTemplate`
