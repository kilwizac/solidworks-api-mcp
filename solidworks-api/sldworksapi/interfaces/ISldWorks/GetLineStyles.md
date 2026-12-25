---
type: method
interface: ISldWorks
member: GetLineStyles
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [core, documents, ui]
---

# ISldWorks.GetLineStyles

Gets all of the line styles in the specified file.

## Signature

```csharp
System.Boolean GetLineStyles(System.String StyleFile, out System.Object StyleNameList, out System.Object StyleList)
```

## Parameters

- `StyleFile` (System.String): Full pathname of the file containing line styles to get
- `StyleNameList` (System.Object): Array of strings containing line style names
- `StyleList` (System.Object): Array of strings containing line style types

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
- `IDrawingDoc.SaveLineStyles`
