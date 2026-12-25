---
type: method
interface: IDrawingDoc
member: SetLineWidth
returns: void
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, drawings, ui]
---

# IDrawingDoc.SetLineWidth

Sets the line thickness for a selected edge or sketch entity to a SOLIDWORKS-supplied weight (width).

## Signature

```csharp
void SetLineWidth(System.Int32 Width)
```

## Parameters

- `Width` (System.Int32): Weight for the line as defined in swLineWeights_e

## See Also

- `IDrawingDoc.SetLineColor`
- `IDrawingDoc.SetLineStyle`
- `IDrawingDoc.GetLineFontCount2`
- `IDrawingDoc.GetLineFontId`
- `IDrawingDoc.GetLineFontInfo2`
- `IDrawingDoc.GetLineFontName2`
- `IDrawingDoc.SetLineWidthCustom`
