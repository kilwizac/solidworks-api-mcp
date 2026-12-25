---
type: method
interface: IDrawingDoc
member: SaveLineStyles
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [core, drawings, file-io, ui]
---

# IDrawingDoc.SaveLineStyles

Exports to a file the specified line styles in the current drawing.

## Signature

```csharp
System.Boolean SaveLineStyles(System.String StyleFiles, System.Object StyleNameList, System.Boolean ReplaceExisting)
```

## Parameters

- `StyleFiles` (System.String): Full pathname of file to save line styles to
- `StyleNameList` (System.Object): Array of strings containing line style names to save
- `ReplaceExisting` (System.Boolean): True to replace existing styles in the file, false to not

## Return Value

True if successful, false if not

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Manage Drawing Document Line Styles (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Manage_Drawing_Document_Line_Styles_Example_CSharp.htm)
- [Manage Drawing Document Line Styles (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Manage_Drawing_Document_Line_Styles_Example_VBNET.htm)
- [Manage Drawing Document Line Styles (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Manage_Drawing_Document_Line_Styles_Example_VB.htm)

## See Also

- `IDrawingDoc.AddLineStyle`
- `IDrawingDoc.DeleteLineStyle`
- `IDrawingDoc.GetLineStyles`
- `IDrawingDoc.LoadLineStyles`
- `ISldWorks.GetLineStyles`
