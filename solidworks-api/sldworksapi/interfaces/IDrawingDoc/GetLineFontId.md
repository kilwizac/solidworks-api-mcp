---
type: method
interface: IDrawingDoc
member: GetLineFontId
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, drawings, ui]
---

# IDrawingDoc.GetLineFontId

Gets the associated line font ID.

## Signature

```csharp
System.Int32 GetLineFontId(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Index position of the line font which is within the index range returned by IDrawingDoc::GetLineFontCount2

## Return Value

Line font ID

## Remarks

SOLIDWORKS uses the line font ID to represent specific line fonts whose names are, for example, Visible, Hidden, Sketch, and so on.

## See Also

- `IDrawingDoc.GetLineFontName2`
- `IDrawingDoc.GetLineFontInfo2`
- `IDrawingDoc.SetLineColor`
- `IDrawingDoc.SetLineStyle`
- `IDrawingDoc.SetLineWidth`
- `IDrawingDoc.GetLineFontCount2`
