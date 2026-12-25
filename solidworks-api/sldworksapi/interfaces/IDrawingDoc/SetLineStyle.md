---
type: method
interface: IDrawingDoc
member: SetLineStyle
returns: void
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, drawings, ui]
---

# IDrawingDoc.SetLineStyle

Sets the style or font for the line for a selected edge or sketch entity.

## Signature

```csharp
void SetLineStyle(System.String StyleName)
```

## Parameters

- `StyleName` (System.String): Style or font for the selected edge or sketch entity as defined in swLineStyles_e

## See Also

- `IDrawingDoc.GetLineFontCount2`
- `IDrawingDoc.GetLineFontId`
- `IDrawingDoc.GetLineFontInfo2`
- `IDrawingDoc.GetLineFontName2`
- `IDrawingDoc.SetLineColor`
- `IDrawingDoc.SetLineWidth`
- `IDrawingDoc.SetLineWidthCustom`
