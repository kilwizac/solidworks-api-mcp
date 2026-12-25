---
type: method
interface: IDrawingDoc
member: GetDrawingPaletteViewNames
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2007 SP4
categories: [core, drawings, ui]
---

# IDrawingDoc.GetDrawingPaletteViewNames

Gets the names of drawing views in the View Palette for the active drawing sheet.

## Signature

```csharp
System.Object GetDrawingPaletteViewNames()
```

## Return Value

Array of the names of the drawing views in the View Palette for the active drawing sheet

## Remarks

| If... | Then this method... |
|---|---|
| a part or assembly was not pre-selected for the View Palette (i.e., the View Palette is empty) | returns an empty array. |
| an end-user moves a drawing view from the View Palette to the drawing sheet (either through the user-interface or via an API) | does not include that drawing name the next time this method is called. |

## Availability

SOLIDWORKS 2007 SP4, Revision Number 15.4

## Examples

- [Drop Drawing Views from View Palette (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Drop_Drawing_Views_from_View_Palette_Example_VB.htm)
- [Drop First Drawing View from View Palette (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Drop_Drawing_Views_from_View_Palette_Example_VB.htm)
- [Get Number of Lines in Flat-pattern Drawing View's Boundary-box Sketch (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Number_of_Lines_Flat-pattern_Drawing_View_Boundary-box_Sketch_Example_CSharp.htm)
- [Get Number of Lines in Flat-pattern Drawing View's Boundary-box Sketch (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Number_of_Lines_Flat-pattern_Drawing_View_Boundary-box_Sketch_Example_VBNET.htm)
- [Get Number of Lines in Flat-pattern Drawing View's Boundary-box Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Number_of_Lines_Flat-pattern_Drawing_View_Boundary-box_Sketch_Example_VB.htm)

## See Also

- `IDrawingDoc.DropDrawingViewFromPalette2`
- `IDrawingDoc.GenerateViewPaletteViews`
