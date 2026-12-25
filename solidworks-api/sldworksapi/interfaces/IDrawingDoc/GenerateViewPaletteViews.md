---
type: method
interface: IDrawingDoc
member: GenerateViewPaletteViews
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP4
categories: [core, drawings, ui]
---

# IDrawingDoc.GenerateViewPaletteViews

Adds the specified document's predefined drawing views to the View Palette.

## Signature

```csharp
System.Boolean GenerateViewPaletteViews(System.String FileName)
```

## Parameters

- `FileName` (System.String): Path and file name of the document from which to add the predefined drawing views to the View Palette

## Return Value

True if the drawing views are added to the View Palette, false if not

## Availability

SOLIDWORKS 2007 SP4, Revision Number 15.4

## Examples

- [Get and Set Whether to Hide Cutting Line Shoulders (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Whether_to_Hide_Cutting_Line_Shoulders_Example_CSharp.htm)
- [Get and Set Whether to Hide Cutting Line Shoulders (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Whether_to_Hide_Cutting_Line_Shoulders_Example_VBNET.htm)
- [Get and Set Whether to Hide Cutting Line Shoulders (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Whether_to_Hide_Cutting_Line_Shoulders_Example_VB.htm)

## See Also

- `IDrawingDoc.DropDrawingViewFromPalette2`
- `IDrawingDoc.GetDrawingPaletteViewNames`
