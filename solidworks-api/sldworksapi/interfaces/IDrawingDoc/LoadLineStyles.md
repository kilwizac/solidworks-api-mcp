---
type: method
interface: IDrawingDoc
member: LoadLineStyles
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.LoadLineStyles

Loads the specified line styles into the current drawing.

## Signature

```csharp
System.Boolean LoadLineStyles(System.String StyleFiles, System.Object StyleNameList, System.Boolean ReplaceExisting)
```

## Parameters

- `StyleFiles` (System.String): Full pathname of file containing line styles to import
- `StyleNameList` (System.Object): Array of strings containing style names
- `ReplaceExisting` (System.Boolean): True to replace existing styles, false to not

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
- `IDrawingDoc.SaveLineStyles`
- `ISldWorks.GetLineStyles`
