---
type: method
interface: IDrawingDoc
member: GetLineFontName2
returns: System.String
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, drawings, ui]
---

# IDrawingDoc.GetLineFontName2

Gets the name of the specified line font.

## Signature

```csharp
System.String GetLineFontName2(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Index position of the line font which is within the index range returned by IDrawingDoc::GetLineFontCount2

## Return Value

Line font name

## Remarks

This method can return a font name Hidden, Visible, etc.

## See Also

- `IDrawingDoc.GetLineFontId`
- `IDrawingDoc.GetLineFontInfo2`
- `IDrawingDoc.SetLineColor`
- `IDrawingDoc.SetLineStyle`
- `IDrawingDoc.SetLineWidth`
- `IDrawingDoc.GetLineFontCount2`
