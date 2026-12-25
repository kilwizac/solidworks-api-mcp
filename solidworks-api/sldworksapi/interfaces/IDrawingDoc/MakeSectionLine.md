---
type: method
interface: IDrawingDoc
member: MakeSectionLine
returns: void
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, drawings, ui]
---

# IDrawingDoc.MakeSectionLine

Makes a section line from a set of connected sketch lines.

## Signature

```csharp
void MakeSectionLine()
```

## Remarks

You must create the sketch lines in the drawing view, not on the drawing sheet.

## See Also

- `IDrawingDoc.CreateSectionView`
- `IDrawingDoc.CreateSectionViewAt4`
- `IDrawingDoc.FlipSectionLine`
- `IDrawingDoc.ICreateSectionViewAt4`
