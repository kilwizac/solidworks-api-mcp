---
type: method
interface: IDrawingDoc
member: DeleteLineStyle
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.DeleteLineStyle

Deletes the specified line style from the current drawing.

## Signature

```csharp
System.Boolean DeleteLineStyle(System.String StyleName, System.String ReplaceName)
```

## Parameters

- `StyleName` (System.String): Name of line style to delete
- `ReplaceName` (System.String): Name of line style to replace deleted StyleName

## Return Value

True if successful, false if not

## Remarks

The following line styles cannot be deleted:
- Solid
- Dashed
- Phantom
- Chain
- Center
- Stitch
- Thin/Thick Chain

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Manage Drawing Document Line Styles (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Manage_Drawing_Document_Line_Styles_Example_CSharp.htm)
- [Manage Drawing Document Line Styles (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Manage_Drawing_Document_Line_Styles_Example_VBNET.htm)
- [Manage Drawing Document Line Styles (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Manage_Drawing_Document_Line_Styles_Example_VB.htm)

## See Also

- `IDrawingDoc.AddLineStyle`
- `IDrawingDoc.GetLineStyles`
- `IDrawingDoc.LoadLineStyles`
- `IDrawingDoc.SaveLineStyles`
- `ISldWorks.GetLineStyles`
