---
type: method
interface: IDrawingDoc
member: InsertBreakVertical
returns: void
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, drawings, ui]
---

# IDrawingDoc.InsertBreakVertical

Inserts a vertical break in this drawing.

## Signature

```csharp
void InsertBreakVertical()
```

## Remarks

To create the break view, use IDrawingDoc::BreakView.

You can:
- Customize the break by dragging and repositioning the break lines.
- Set the font of the break lines using IBreakLine::Style.

## See Also

- `IDrawingDoc.UnBreakView`
- `IDrawingDoc.InsertBreakHorizontal`
- `IDrawingDoc.BreakView`
