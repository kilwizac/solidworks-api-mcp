---
type: method
interface: IDrawingDoc
member: AddLineStyle
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.AddLineStyle

Adds a line style to the current drawing.

## Signature

```csharp
System.Boolean AddLineStyle(System.String StyleName, System.String StyleDefinition)
```

## Parameters

- `StyleName` (System.String): Name of line style
- `StyleDefinition` (System.String): Comma-delimited string of line lengths and spacing values for the line style

## Return Value

True if successful, false if not

## Remarks

Read about line style options in SOLIDWORKS Help.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Manage Drawing Document Line Styles (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Manage_Drawing_Document_Line_Styles_Example_CSharp.htm)
- [Manage Drawing Document Line Styles (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Manage_Drawing_Document_Line_Styles_Example_VBNET.htm)
- [Manage Drawing Document Line Styles (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Manage_Drawing_Document_Line_Styles_Example_VB.htm)

## See Also

- `IDrawingDoc.DeleteLineStyle`
- `IDrawingDoc.LoadLineStyles`
- `IDrawingDoc.GetLineStyles`
- `IDrawingDoc.SaveLineStyles`
- `ISldWorks.GetLineStyles`
