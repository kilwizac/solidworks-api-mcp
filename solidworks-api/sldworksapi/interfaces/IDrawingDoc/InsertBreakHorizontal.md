---
type: method
interface: IDrawingDoc
member: InsertBreakHorizontal
returns: void
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, drawings, ui]
---

# IDrawingDoc.InsertBreakHorizontal

Inserts a horizontal break in the drawing view.

## Signature

```csharp
void InsertBreakHorizontal()
```

## Remarks

To create the break view, use IDrawingDoc::BreakView.

You can:
- Customize the break by dragging and repositioning the break lines.
- Set the font of the break lines using IBreakLine::Style.

## See Also

- `IDrawingDoc.InsertBreakVertical`
- `IDrawingDoc.UnBreakView`
- `IDrawingDoc.BreakView`
